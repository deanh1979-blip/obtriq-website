// Explicitly isolated Stripe test-mode qualification. Never starts the research API.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';
import Stripe from 'file:///C:/Obtriq/obtriq-production/node_modules/stripe/esm/stripe.esm.node.js';
import express from 'file:///C:/Obtriq/obtriq-production/node_modules/express/index.js';

const root=path.resolve('.');
const apiRoot='C:/Obtriq/obtriq-production/apps/api/src';
const env=Object.fromEntries(fs.readFileSync('C:/Obtriq/obtriq-production/apps/api/.env','utf8').split(/\r?\n/).flatMap(line=>{const m=line.match(/^([A-Z][A-Z0-9_]*)=(.*)$/);return m?[[m[1],m[2].trim().replace(/^['"]|['"]$/g,'')]]:[]}));
if(!env.STRIPE_SECRET_KEY?.startsWith('sk_test_'))throw Error('Refusing non-test Stripe key');
const stripe=new Stripe(env.STRIPE_SECRET_KEY,{maxNetworkRetries:0,timeout:15000});
const runId=`website-premium-20261128-${Date.now()}`;
const metadata={qualification:runId};
const report={runId,startedAt:new Date().toISOString(),scope:'Real Stripe test API + original billing service and original webhook route; Supabase persistence is strictly in-memory. No real charges, live settings, research service or genuine Supabase writes.',cases:[],cleanup:[]};
const fixtures={runId,clocks:[],customers:[],sessions:[]};
const privateState=path.join(root,'tests/premium-billing/.env.fixture-state.json');
const output=path.join(root,'evidence/premium/stripe-lifecycle.json');
fs.mkdirSync(path.dirname(output),{recursive:true});
function save(){fs.writeFileSync(output,JSON.stringify(report,null,2));fs.writeFileSync(privateState,JSON.stringify(fixtures,null,2));}
function record(name,pass,details={}){report.cases.push({name,result:pass?'PASS':'FAIL',...details});save();console.log(`${pass?'PASS':'FAIL'} ${name}`);}
function safeError(error){return {type:error.type||error.name,code:error.code||null,statusCode:error.statusCode||null};}
function moduleUrl(source){return 'data:text/javascript;base64,'+Buffer.from(source).toString('base64');}
const store={subscriptions:new Map(),entitlements:new Map(),events:new Set(),syncs:0};
globalThis.__obtriqWebsiteBillingQualification={store,stripe};
const adminStub=`
const fixture=globalThis.__obtriqWebsiteBillingQualification;
async function findSubscriptionByUserId(id){return fixture.store.subscriptions.get(id)||null;}
async function findSubscriptionByStripeCustomerId(id){return [...fixture.store.subscriptions.values()].find(x=>x.provider_customer_id===id)||null;}
async function upsertSubscription(row){fixture.store.syncs++;fixture.store.subscriptions.set(row.user_id,{...fixture.store.subscriptions.get(row.user_id),...row});return row;}
async function upsertEntitlement(row){fixture.store.entitlements.set(row.user_id,row);return row;}
`;
let billingSource=fs.readFileSync(path.join(apiRoot,'services/stripeBillingService.js'),'utf8');
report.originalServiceSha256=crypto.createHash('sha256').update(billingSource).digest('hex');
billingSource=billingSource.replace('import Stripe from "stripe";',`import Stripe from ${JSON.stringify(pathToFileURL('C:/Obtriq/obtriq-production/node_modules/stripe/esm/stripe.esm.node.js').href)};`);
billingSource=billingSource.replace(/import\s*\{[\s\S]*?\}\s*from\s*"\.\/supabaseAdmin\.js";/,adminStub);
for(const name of ['STRIPE_SECRET_KEY','STRIPE_PRICE_ID','STRIPE_PLAN_CODE'])process.env[name]=env[name];
process.env.OBTRIQ_WEBSITE_URL='http://127.0.0.1:4318';
process.env.STRIPE_WEBHOOK_SECRET='whsec_website_premium_isolated_fixture_not_a_real_secret';
const billingUrl=moduleUrl(billingSource);
const billing=await import(billingUrl);
let server;
try{
 const endpoints=await stripe.webhookEndpoints.list({limit:100});
 assert.equal(endpoints.data.filter(x=>x.status==='enabled').length,0,'Enabled test webhook endpoints would escape isolation');
 record('test-mode key and no enabled automatic webhook destinations',true);
 const price=await stripe.prices.retrieve(env.STRIPE_PRICE_ID);assert.equal(price.livemode,false);assert.equal(price.active,true);assert.equal(price.recurring?.interval,'month');
 record('existing test price retrieved without modification',true,{currency:price.currency,unitAmount:price.unit_amount,interval:price.recurring.interval});
 const now=Math.floor(Date.now()/1000);
 const clock=await stripe.testHelpers.testClocks.create({frozen_time:now,name:runId});fixtures.clocks.push(clock.id);save();
 const userId=crypto.randomUUID();const user={id:userId,email:`${runId}@example.invalid`};
 const customer=await stripe.customers.create({test_clock:clock.id,email:user.email,metadata,payment_method:'pm_card_visa',invoice_settings:{default_payment_method:'pm_card_visa'}});fixtures.customers.push(customer.id);save();
 const checkout=await billing.createCheckoutSession({user});fixtures.sessions.push(checkout.id);save();
 const session=await stripe.checkout.sessions.retrieve(checkout.id);assert.equal(session.livemode,false);assert.equal(session.mode,'subscription');assert.equal(session.client_reference_id,userId);assert.equal(session.success_url,'http://127.0.0.1:4318/account?checkout=success');assert.equal(session.cancel_url,'http://127.0.0.1:4318/account?checkout=cancelled');assert.equal(new URL(checkout.url).hostname,'checkout.stripe.com');
 record('original service creates genuine hosted test Checkout with matching user and return destinations',true);
 let subscription=await stripe.subscriptions.create({customer:customer.id,items:[{price:price.id}],default_payment_method:customer.invoice_settings.default_payment_method,payment_behavior:'error_if_incomplete',metadata:{...metadata,supabase_user_id:userId}});
 assert.equal(subscription.livemode,false);assert.equal(subscription.status,'active');
 await billing.syncStripeSubscription(subscription);assert.equal(store.entitlements.get(userId).status,'active');assert.equal(store.entitlements.get(userId).desktop_access,true);assert.equal(store.entitlements.get(userId).research_access,true);
 record('genuine paid test subscription activates both original entitlement fields in isolated store',true);
 await assert.rejects(()=>billing.createCheckoutSession({user}),/already has an active subscription/);
 record('original service refuses duplicate active subscription',true);
 const portal=await billing.createPortalSession({user});assert.equal(new URL(portal.url).hostname,'billing.stripe.com');
 record('original service creates genuine hosted customer portal for test customer',true);
 const completed=await billing.handleCheckoutCompleted({id:'cs_fixture_only',client_reference_id:userId,customer:customer.id,subscription:subscription.id});assert.equal(completed.active,true);
 record('original checkout-completed handler retrieves genuine Stripe subscription before activation',true);
 const originalRoute=fs.readFileSync(path.join(apiRoot,'routes/stripeWebhookRoute.js'),'utf8');report.originalWebhookSha256=crypto.createHash('sha256').update(originalRoute).digest('hex');
 const eventStoreUrl=moduleUrl(`const store=globalThis.__obtriqWebsiteBillingQualification.store;export async function stripeEventExists(id){return store.events.has(id)};export async function recordStripeEvent(e){store.events.add(e.id)}`);
 const routeSource='const console={log(){},debug(){},error(){}};\n'+originalRoute.replace('from "express"',`from ${JSON.stringify(pathToFileURL('C:/Obtriq/obtriq-production/node_modules/express/index.js').href)}`).replace('from "../services/stripeBillingService.js"',`from ${JSON.stringify(billingUrl)}`).replace('from "../services/stripeEventStore.js"',`from ${JSON.stringify(eventStoreUrl)}`).replace('console.log("Stripe webhook processed:",','console.debug("Stripe webhook processed:",');
 const route=await import(moduleUrl(routeSource));const app=express();app.use('/webhook',route.default);server=app.listen(0,'127.0.0.1');await new Promise(resolve=>server.once('listening',resolve));const localUrl=`http://127.0.0.1:${server.address().port}/webhook`;
 let r=await fetch(localUrl,{method:'POST',headers:{'content-type':'application/json'},body:'{}'});assert.equal(r.status,400);record('original webhook rejects missing signature over actual local HTTP',true);
 const event={id:`evt_${runId}`,object:'event',created:now,livemode:false,type:'customer.subscription.updated',data:{object:subscription}};const body=JSON.stringify(event);const signature=stripe.webhooks.generateTestHeaderString({payload:body,secret:process.env.STRIPE_WEBHOOK_SECRET});
 r=await fetch(localUrl,{method:'POST',headers:{'content-type':'application/json','stripe-signature':signature},body});assert.equal(r.status,200);assert.equal((await r.json()).duplicate,false);const syncCount=store.syncs;
 r=await fetch(localUrl,{method:'POST',headers:{'content-type':'application/json','stripe-signature':signature},body});assert.equal(r.status,200);assert.equal((await r.json()).duplicate,true);assert.equal(store.syncs,syncCount);record('original signature verification and sequential duplicate suppression over actual local HTTP',true);
 const badSignature=stripe.webhooks.generateTestHeaderString({payload:body,secret:'whsec_wrong_fixture'});r=await fetch(localUrl,{method:'POST',headers:{'content-type':'application/json','stripe-signature':badSignature},body});assert.equal(r.status,400);record('original webhook rejects invalid signature over actual local HTTP',true);
 async function advance(time){await stripe.testHelpers.testClocks.advance(clock.id,{frozen_time:time});for(let i=0;i<25;i++){await new Promise(resolve=>setTimeout(resolve,800));const c=await stripe.testHelpers.testClocks.retrieve(clock.id);if(c.status==='ready')return;}throw Error('Test clock did not reach ready before bounded deadline');}
 const initialEnd=subscription.current_period_end||subscription.items.data[0].current_period_end;await advance(initialEnd+3600);subscription=await stripe.subscriptions.retrieve(subscription.id);assert.equal(subscription.status,'active');assert.ok((subscription.current_period_end||subscription.items.data[0].current_period_end)>initialEnd);await billing.syncStripeSubscription(subscription);assert.equal(store.entitlements.get(userId).status,'active');record('real test clock renewal extends period and preserves isolated access',true);
 subscription=await stripe.subscriptions.update(subscription.id,{cancel_at_period_end:true});await billing.syncStripeSubscription(subscription);assert.equal(store.subscriptions.get(userId).cancel_at_period_end,true);assert.equal(store.entitlements.get(userId).status,'active');record('scheduled cancellation retains access through paid test period',true);
 const cancelEnd=subscription.current_period_end||subscription.items.data[0].current_period_end;await advance(cancelEnd+3600);subscription=await stripe.subscriptions.retrieve(subscription.id);assert.equal(subscription.status,'canceled');await billing.processWebhookEvent({type:'customer.subscription.deleted',data:{object:subscription}});assert.equal(store.entitlements.get(userId).status,'expired');assert.equal(store.entitlements.get(userId).desktop_access,false);record('real test clock expiry disables original access fields in isolated store',true);
 const failedUser=crypto.randomUUID();const declined=await stripe.customers.create({test_clock:clock.id,email:`decline-${runId}@example.invalid`,metadata,payment_method:'pm_card_chargeCustomerFail',invoice_settings:{default_payment_method:'pm_card_chargeCustomerFail'}});fixtures.customers.push(declined.id);save();
 const failedSubscription=await stripe.subscriptions.create({customer:declined.id,items:[{price:price.id}],default_payment_method:declined.invoice_settings.default_payment_method,payment_behavior:'allow_incomplete',metadata:{...metadata,supabase_user_id:failedUser}});assert.equal(failedSubscription.status,'incomplete');await billing.syncStripeSubscription(failedSubscription);assert.equal(store.entitlements.get(failedUser).desktop_access,false);record('actual Stripe test decline creates incomplete subscription with no access',true);
 report.result='PASS';
}catch(error){report.result='FAIL_OR_BLOCKED';report.error=safeError(error);console.error(JSON.stringify(report.error));process.exitCode=1;}
finally{
 if(server)await new Promise(resolve=>server.close(resolve));
 for(const id of fixtures.sessions){try{const session=await stripe.checkout.sessions.retrieve(id);if(session.status==='open')await stripe.checkout.sessions.expire(id);report.cleanup.push({kind:'created-test-checkout',result:'expired-or-already-closed'});}catch(error){report.cleanup.push({kind:'created-test-checkout',result:'failed',error:safeError(error)});}}
 for(const id of fixtures.clocks){try{await stripe.testHelpers.testClocks.del(id);report.cleanup.push({kind:'created-test-clock-and-customers',result:'deleted'});}catch(error){report.cleanup.push({kind:'created-test-clock-and-customers',result:'failed',error:safeError(error)});}}
 report.finishedAt=new Date().toISOString();save();delete globalThis.__obtriqWebsiteBillingQualification;
 console.log(JSON.stringify({result:report.result,cases:report.cases.length,cleanup:report.cleanup},null,2));
}

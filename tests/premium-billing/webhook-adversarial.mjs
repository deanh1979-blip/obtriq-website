import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import express from 'file:///C:/Obtriq/obtriq-production/node_modules/express/index.js';
import Stripe from 'file:///C:/Obtriq/obtriq-production/node_modules/stripe/esm/stripe.esm.node.js';

// Tests actual original source with synthetic database delay and no external requests.
const root='C:/Obtriq/obtriq-production/apps/api/src';
const mod=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const state={events:new Set(),subscriptions:new Map(),entitlements:new Map(),processed:0};
globalThis.__obtriqAdversarial=state;
process.env.STRIPE_SECRET_KEY='sk_test_fixture_only_never_sent';
process.env.STRIPE_WEBHOOK_SECRET='whsec_adversarial_fixture';
const admin=`const s=globalThis.__obtriqAdversarial;
async function findSubscriptionByUserId(id){return s.subscriptions.get(id)||null}
async function findSubscriptionByStripeCustomerId(){return null}
async function upsertSubscription(r){await new Promise(r=>setTimeout(r,15));s.processed++;s.subscriptions.set(r.user_id,r);return r}
async function upsertEntitlement(r){s.entitlements.set(r.user_id,r);return r}`;
const original=fs.readFileSync(path.join(root,'services/stripeBillingService.js'),'utf8');
const serviceUrl=mod(original.replace('import Stripe from "stripe";','import Stripe from "file:///C:/Obtriq/obtriq-production/node_modules/stripe/esm/stripe.esm.node.js";').replace(/import\s*\{[\s\S]*?\}\s*from\s*"\.\/supabaseAdmin\.js";/,admin));
const service=await import(serviceUrl);
const eventStore=mod(`const s=globalThis.__obtriqAdversarial;export async function stripeEventExists(id){await new Promise(r=>setTimeout(r,20));return s.events.has(id)};export async function recordStripeEvent(e){s.events.add(e.id)}`);
const originalRoute=fs.readFileSync(path.join(root,'routes/stripeWebhookRoute.js'),'utf8');
const routeUrl=mod('const console={log(){},error(){}};\n'+originalRoute.replace('from "express"','from "file:///C:/Obtriq/obtriq-production/node_modules/express/index.js"').replace('from "../services/stripeBillingService.js"',`from ${JSON.stringify(serviceUrl)}`).replace('from "../services/stripeEventStore.js"',`from ${JSON.stringify(eventStore)}`));
const {default:route}=await import(routeUrl);const app=express();app.use('/webhook',route);const server=app.listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));
const user=crypto.randomUUID();const subscription={id:'sub_synthetic_adversarial',customer:'cus_synthetic_adversarial',status:'active',metadata:{supabase_user_id:user},current_period_end:Math.floor(Date.now()/1000)+86400};
const report={checkedAt:new Date().toISOString(),scope:'Adversarial original-source tests with synthetic in-memory stores and local HTTP only. No Stripe/Supabase/network outside loopback.',findings:[]};
try{
 const stripe=new Stripe(process.env.STRIPE_SECRET_KEY);
 const event={id:'evt_synthetic_concurrent',type:'customer.subscription.updated',created:100,livemode:false,data:{object:subscription}};const body=JSON.stringify(event);const signature=stripe.webhooks.generateTestHeaderString({payload:body,secret:process.env.STRIPE_WEBHOOK_SECRET});const url=`http://127.0.0.1:${server.address().port}/webhook`;
 const responses=await Promise.all([1,2].map(()=>fetch(url,{method:'POST',headers:{'Content-Type':'application/json','Stripe-Signature':signature},body}).then(async r=>({status:r.status,body:await r.json()}))));
 assert.equal(state.processed,2);assert.equal(responses.every(r=>r.status===200&&r.body.duplicate===false),true);
 report.findings.push({id:'BILLING-CONCURRENT-DUPLICATE',result:'REPRODUCED',details:'Two simultaneous deliveries of one signed event both run side effects. Existing check/process/record pattern is not an atomic claim; a unique event_id insert after processing does not prevent this.'});
 await service.processWebhookEvent({id:'evt_new_cancelled',created:200,type:'customer.subscription.deleted',data:{object:{...subscription,status:'canceled'}}});assert.equal(state.entitlements.get(user).desktop_access,false);
 await service.processWebhookEvent({id:'evt_old_active',created:100,type:'customer.subscription.updated',data:{object:subscription}});assert.equal(state.entitlements.get(user).desktop_access,true);
 report.findings.push({id:'BILLING-OUT-OF-ORDER',result:'REPRODUCED',details:'After a newer cancelled snapshot disables access, an older active snapshot re-enables access. Original handler ignores event ordering and does not retrieve current Stripe state for subscription update/deletion events.'});
 report.result='TWO_ORIGINAL_BACKEND_DEFECTS_REPRODUCED';
}finally{await new Promise(r=>server.close(r));delete globalThis.__obtriqAdversarial;fs.mkdirSync('evidence/premium',{recursive:true});fs.writeFileSync('evidence/premium/webhook-adversarial.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));}

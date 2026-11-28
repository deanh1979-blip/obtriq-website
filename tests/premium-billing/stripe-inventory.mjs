import fs from 'node:fs';
import path from 'node:path';
import Stripe from 'file:///C:/Obtriq/obtriq-production/node_modules/stripe/esm/stripe.esm.node.js';

const envPath='C:/Obtriq/obtriq-production/apps/api/.env';
const env=Object.fromEntries(fs.readFileSync(envPath,'utf8').split(/\r?\n/).flatMap(line=>{const m=line.match(/^([A-Z][A-Z0-9_]*)=(.*)$/);return m?[[m[1],m[2].trim().replace(/^['"]|['"]$/g,'')]]:[]}));
if(!env.STRIPE_SECRET_KEY?.startsWith('sk_test_'))throw Error('Test-mode key required; no request performed');
const stripe=new Stripe(env.STRIPE_SECRET_KEY,{maxNetworkRetries:0,timeout:15000});
const report={checkedAt:new Date().toISOString(),testModeKey:true};
try{
 const price=await stripe.prices.retrieve(env.STRIPE_PRICE_ID);
 if(price.livemode)throw Error('Live price refused');
 report.price={livemode:price.livemode,active:price.active,currency:price.currency,unitAmount:price.unit_amount,recurring:price.recurring?{interval:price.recurring.interval,intervalCount:price.recurring.interval_count}:null};
 const endpoints=await stripe.webhookEndpoints.list({limit:100});
 report.webhooks=endpoints.data.map(x=>({status:x.status,livemode:x.livemode,host:new URL(x.url).hostname,enabledEvents:x.enabled_events}));
 const portal=await stripe.billingPortal.configurations.list({limit:10});
 report.portal=portal.data.map(x=>({active:x.active,isDefault:x.is_default,livemode:x.livemode,features:{subscriptionCancel:x.features.subscription_cancel.enabled,paymentMethodUpdate:x.features.payment_method_update.enabled,invoiceHistory:x.features.invoice_history.enabled}}));
 report.safeToCreateIsolatedFixtures=report.webhooks.every(x=>x.status==='disabled');
 report.result='READ_ONLY_INVENTORY_PASS';
}catch(error){report.result='BLOCKED';report.error={type:error.type||error.name,code:error.code||null,statusCode:error.statusCode||null};}
const dir=path.resolve('evidence/premium');fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'stripe-readonly-inventory.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));

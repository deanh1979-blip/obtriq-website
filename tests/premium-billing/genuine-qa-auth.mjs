// Bounded own-account probe using the previously provisioned dedicated QA subject.
// No registration, password/settings/deletion, billing, research or administrator calls.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { loadPrivateQa } from 'file:///C:/Obtriq/obtriq-mobile/tools/phase6/qa-private.mjs';

const output=path.resolve('evidence/premium/genuine-qa-auth.json');
const cfg=JSON.parse(fs.readFileSync('C:/Obtriq/obtriq-mobile/.local-integration/phase6/public-config.json','utf8'));
assert.equal(new URL(cfg.apiUrl).origin,'https://obtriq-api.onrender.com');
assert.equal(new URL(cfg.authUrl).protocol,'https:');
const qa=loadPrivateQa();
const report={checkedAt:new Date().toISOString(),scope:'Existing dedicated QA subject only; genuine password/refresh/session and own account/entitlement reads. No credentials or user details retained.',cases:[],requests:0};
const expiry=Date.parse('2026-11-28T17:33:12Z');
let session;
function save(){fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,JSON.stringify(report,null,2));}
function record(name,pass,details={}){report.cases.push({name,result:pass?'PASS':'FAIL',...details});save();console.log(`${pass?'PASS':'FAIL'} ${name}`);}
async function call(url,options){if(++report.requests>9)throw Error('Request budget exceeded');const r=await fetch(url,{...options,signal:AbortSignal.timeout(15000),redirect:'error'});await new Promise(resolve=>setTimeout(resolve,800));return r;}
async function exchange(grant,payload){const r=await call(cfg.authUrl+'/auth/v1/token?grant_type='+grant,{method:'POST',headers:{apikey:cfg.publishableKey,'Content-Type':'application/json'},body:JSON.stringify(payload)});const body=await r.json();assert.equal(r.status,200);assert.equal(body.user?.id,qa.userId);assert.ok(body.access_token&&body.refresh_token);record(`genuine dedicated QA ${grant} grant`,true,{httpStatus:r.status,subjectMatches:true});return body;}
async function own(route){const r=await call(cfg.apiUrl+route,{method:'GET',headers:{Accept:'application/json',Authorization:'Bearer '+session.access_token}});const text=await r.text();assert.ok(Buffer.byteLength(text)<100000);return {status:r.status,body:JSON.parse(text)};}
try{
 if(Date.now()>=expiry)throw Error('Dedicated QA grant expired; no request sent');
 record('QA entitlement window checked before network use',true,{expiresAt:new Date(expiry).toISOString()});
 session=await exchange('password',{email:qa.email,password:qa.password});
 const account=await own('/api/account/me');assert.equal(account.status,200);assert.equal(account.body.user?.id,qa.userId);record('genuine own account API subject isolation',true,{httpStatus:account.status,subjectMatches:true});
 const entitlement=await own('/api/account/entitlement');assert.equal(entitlement.status,200);assert.equal(entitlement.body.active,true);record('genuine own current entitlement recognized',true,{httpStatus:entitlement.status,active:true});
 session=await exchange('refresh_token',{refresh_token:session.refresh_token});
 const after=await own('/api/account/entitlement');assert.equal(after.status,200);assert.equal(after.body.active,true);record('own entitlement persists after genuine session refresh',true,{httpStatus:after.status,active:true});
 report.result='PASS';
}catch(error){report.result='FAIL_OR_BLOCKED';report.error={type:error.name,code:error.code||null,message:'Bounded dedicated-QA probe did not complete; credential details withheld.'};console.error(report.error.message);process.exitCode=1;}
finally{
 if(session?.access_token){try{const r=await call(cfg.authUrl+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:cfg.publishableKey,Authorization:'Bearer '+session.access_token}});record('new probe session local-scope logout',r.status===204,{httpStatus:r.status});if(r.status!==204)report.result='FAIL_OR_BLOCKED';}catch{record('new probe session local-scope logout',false);report.result='FAIL_OR_BLOCKED';}}
 report.finishedAt=new Date().toISOString();save();console.log(JSON.stringify({result:report.result,cases:report.cases.length,requests:report.requests}));
}

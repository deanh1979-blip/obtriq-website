import {createHash} from 'node:crypto';
// One exact owner-approved edition. The background worker supplies this signed-in
// private manifest; no public request can choose content or recipients.
export function notebookIssue(payload){
 if(!payload||typeof payload.subject!=='string'||!payload.subject.startsWith('Obtriq Research Notebook')||typeof payload.body!=='string'||typeof payload.html!=='string'||JSON.stringify(payload).length>30000)throw Error('Approved Research Notebook edition required.');
 return {payload,hash:createHash('sha256').update(JSON.stringify(payload)).digest('hex')};
}
export function createResearchNotebook({url,serviceKey,service,transport,fetchImpl=fetch,now=Date.now}){
 const headers={apikey:serviceKey,...(serviceKey.startsWith('sb_secret_')?{}:{Authorization:'Bearer '+serviceKey}),'Content-Type':'application/json'};
 const rpc=async(name,body)=>{const r=await fetchImpl(url+'/rest/v1/rpc/'+name,{method:'POST',redirect:'error',signal:AbortSignal.timeout(10000),headers,body:JSON.stringify(body)});if(!r.ok)throw Error('Notebook delivery storage requires setup.');return r.json();};
 return {async tick(approvedIssue){if(!approvedIssue)return {active:false};const issue=notebookIssue(approvedIssue.payload);if(issue.hash!=='caaa34956158eef284e70cf86ffe58183c0ae28737a0a695a11c11af0ba7eb0d'||issue.hash!==approvedIssue.hash||approvedIssue.approvalReference!=='owner-20261211-notebook-01')throw Error('Exact edition approval required.');
 // The issue ID is stable across welcome and monthly distribution: never send it twice.
 const jobs=await rpc('obtriq_notebook_claim',{p_issue:issue.hash});const job=jobs?.[0];if(!job)return {active:true,sent:false,issue:issue.hash};
 let envelope;try{envelope=await service.updateEnvelope({id:job.contact_id,subject:issue.payload.subject,text:issue.payload.body,html:issue.payload.html,approved:true});}catch{await rpc('obtriq_notebook_finish',{p_key:job.event_key,p_provider_id:null,p_suppressed:true});return {active:true,suppressed:true};}
 try{const result=await transport.send({...envelope,queuedAt:job.attempted_at,idempotencyKey:job.event_key});await rpc('obtriq_notebook_finish',{p_key:job.event_key,p_provider_id:result.providerMessageId});return {active:true,sent:true,issue:issue.hash};}catch{try{await rpc('obtriq_notebook_finish',{p_key:job.event_key,p_provider_id:null});}catch{}return {active:true,sent:false,reviewRequired:true};}
 },now};
}

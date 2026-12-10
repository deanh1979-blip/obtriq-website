// Optional prepared transport; no account/provider selection or sending is implied.
// Explicitly injected into the disabled-by-default queue worker after sender approval.
export function createResendTransactionalTransport({enabled=false,apiKey,from,replyTo,approvedSender=false,environment,allowedRecipients=[],fetchImpl=fetch,now=Date.now}={}){
 const mailbox=value=>typeof value==='string'&&value.length<=254&&/^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(value);
 if(enabled!==true||approvedSender!==true)throw Error('Approved transactional sender and explicit enablement required');
 if(!['staging','production'].includes(environment)||!/^re_[A-Za-z0-9_-]+$/.test(apiKey||'')||!mailbox(from)||!mailbox(replyTo))throw Error('Complete approved sender configuration required');
 if(environment==='staging'&&(!allowedRecipients.length||allowedRecipients.some(x=>!mailbox(x))))throw Error('Explicit staging inbox allowlist required');
 const recipients=new Set(allowedRecipients);
 return {async send({to,subject,text,html,idempotencyKey,queuedAt,headers:messageHeaders}){
  if(!mailbox(to)||(environment==='staging'&&!recipients.has(to)))throw Error('Recipient is outside the approved staging inboxes');
  if(typeof subject!=='string'||/[\r\n]/.test(subject)||!subject||subject.length>200||typeof text!=='string'||typeof html!=='string'||!text||!html)throw Error('Rendered transactional content required');
  if(typeof idempotencyKey!=='string'||!idempotencyKey.length||idempotencyKey.length>200||/[\r\n]/.test(idempotencyKey))throw Error('Durable email event key required');
  // Provider deduplicates only24h. Never automatically resend old/ambiguous queue entries.
  // Queue creation predates first send; a conservative23h total window includes safety margin.
  const created=typeof queuedAt==='string'?Date.parse(queuedAt):NaN,age=now()-created;
  if(!Number.isFinite(created)||age<0||age>=23*3600000)throw Error('Email requires provider reconciliation before another send');
  if(messageHeaders){const keys=Object.keys(messageHeaders);if(keys.some(k=>!['List-Unsubscribe','List-Unsubscribe-Post'].includes(k))||messageHeaders['List-Unsubscribe-Post']!=='List-Unsubscribe=One-Click'||!/^<https:\/\/[^<>\s]+>$/.test(messageHeaders['List-Unsubscribe']||''))throw Error('Valid unsubscribe headers required');}
  let response;
  try{response=await fetchImpl('https://api.resend.com/emails',{method:'POST',redirect:'error',signal:AbortSignal.timeout(15000),headers:{Authorization:'Bearer '+apiKey,'Content-Type':'application/json','Idempotency-Key':idempotencyKey},body:JSON.stringify({from,reply_to:replyTo,to:[to],subject,text,html,...(messageHeaders?{headers:messageHeaders}:{})})});}catch{throw Error('Transactional provider request failed; reconcile ambiguous delivery');}
  // Error bodies may contain private content. Never attach them to exceptions or logs.
  if(!response.ok)throw Error('Transactional provider did not acknowledge delivery');
  let result;try{result=await response.json();}catch{throw Error('Transactional provider acknowledgement requires reconciliation');}
  if(typeof result.id!=='string'||!result.id)throw Error('Transactional provider acknowledgement requires reconciliation');
  return {provider:'resend',providerMessageId:result.id};
 }};
}

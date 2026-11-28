import { NextResponse } from "next/server";
import { createClient } from "../../../../lib/supabase/server";
import { sameOrigin } from "../../../../lib/security";
import { agreementConfiguration, readAgreementState,validAgreementDocument,validAgreementAcceptance } from "../../../../lib/agreements";
const json = (body: object,status=200) => NextResponse.json(body,{status,headers:{"Cache-Control":"no-store"}});
async function identity() {
  const client=await createClient();
  const {data:{user},error}=await client.auth.getUser();
  return {client,user:error?null:user};
}
export async function GET(request:Request) {
  try {
    const {client,user}=await identity();
    if(!user)return json({error:"Sign in required"},401);
    const receipt=new URL(request.url).searchParams.get("receipt");
    if(receipt){
      if(!/^[0-9a-f-]{36}$/i.test(receipt))return json({error:"Invalid receipt"},400);
      const {data,error}=await client.rpc("obtriq_agreement_receipt",{p_acceptance_id:receipt});
      if(error||!validAgreementDocument(data?.document)||!validAgreementAcceptance(data?.acceptance,data.document,user.id)||data.acceptance.id!==receipt)return json({error:"Agreement receipt unavailable"},404);
      const {document:d,acceptance:a}=data;
      const text=[d.synthetic?"SYNTHETIC NON-BINDING DEMONSTRATION":"OBTRIQ — CUSTOMER AGREEMENT COPY",d.title,
        `Document version: ${d.version}`,`Content SHA-256: ${d.content_sha256}`,`Acceptance reference: ${a.id}`,
        `Recorded by database at: ${a.accepted_at}`,`Account subject: ${user.id}`,
        `Immediate supply requested: ${a.supply_requested?"Yes":"No"}`,
        `Supply acknowledgement: ${a.supply_acknowledged?"Yes":"No"}`,"",d.content_text,
        d.requires_immediate_supply?`\nSupply request wording: ${d.supply_request_text}\nSupply acknowledgement wording: ${d.supply_acknowledgement_text}`:"",
        "\nThis copy records agreement acceptance. It is not a payment receipt or proof of software entitlement."].join("\n");
      return new Response(text,{headers:{"Content-Type":"text/plain; charset=utf-8","Content-Disposition":`attachment; filename="obtriq-agreement-${d.version}.txt"`,"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
    }
    return json(await readAgreementState(client,user.id));
  }catch{return json({error:"Customer agreements are temporarily unavailable. Existing billing and access are unchanged."},503);}
}
export async function POST(request:Request) {
  if(!sameOrigin(request))return json({error:"Invalid origin"},403);
  try{
    const {client,user}=await identity();
    if(!user)return json({error:"Sign in required"},401);
    const config=agreementConfiguration();
    const state=await readAgreementState(client,user.id);
    if(!config||!state.available||!state.document)return json({error:"No approved purchase agreement is available."},503);
    const input=await request.json();
    if(input.version!==config.version||input.sha256!==config.sha256||input.agree!==true)
      return json({error:"Review and explicitly accept the current agreement."},400);
    if(config.synthetic&&input.syntheticAcknowledgement!==true)return json({error:"Acknowledge this non-binding synthetic demonstration."},400);
    if(!config.synthetic&&input.syntheticAcknowledgement===true)return json({error:"A synthetic acknowledgement cannot accept a customer contract."},400);
    const {data,error}=await client.rpc("obtriq_accept_purchase_agreement",{
      p_version:config.version,p_sha256:config.sha256,p_agree:true,
      p_supply_request:input.supplyRequest===true,p_supply_acknowledgement:input.supplyAcknowledgement===true,
      p_synthetic_acknowledgement:config.synthetic,
    });
    if(error||!validAgreementAcceptance(data,state.document,user.id))return json({error:"The current agreement could not be recorded. Review required choices and try again."},409);
    return json({ok:true,acceptance:data,receipt:`/api/account/agreements?receipt=${encodeURIComponent(data.id)}`});
  }catch{return json({error:"Agreement acceptance could not be recorded. Please try again."},503);}
}

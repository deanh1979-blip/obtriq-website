import { createHash } from "node:crypto";
import demoAgreement from "./agreement-demo.json";

export const SYNTHETIC_AGREEMENT = demoAgreement;
export type AgreementDocument = {
  version: string; title: string; content_text: string; content_sha256: string;
  published_at: string; synthetic: boolean; requires_immediate_supply: boolean;
  supply_request_text?: string | null; supply_acknowledgement_text?: string | null;
};
export type AgreementAcceptance = {
  user_id: string;
  id: string; document_version: string; content_sha256: string; accepted_at: string;
  supply_requested: boolean; supply_acknowledged: boolean; synthetic_acknowledged: boolean;
};
export type AgreementState = {
  available: boolean; accepted: boolean; document?: AgreementDocument;
  acceptance?: AgreementAcceptance | null; history?: AgreementAcceptance[];
};
export function validAgreementDocument(value: unknown): value is AgreementDocument {
  if(!value||typeof value!=="object")return false;
  const d=value as AgreementDocument;
  return typeof d.version==="string"&&/^[A-Za-z0-9][A-Za-z0-9._-]{0,79}$/.test(d.version)&&
    typeof d.title==="string"&&!!d.title.trim()&&d.title.length<=200&&
    typeof d.content_text==="string"&&!!d.content_text.trim()&&d.content_text.length<=100000&&
    typeof d.content_sha256==="string"&&/^[a-f0-9]{64}$/.test(d.content_sha256)&&
    typeof d.synthetic==="boolean"&&typeof d.requires_immediate_supply==="boolean"&&
    typeof d.published_at==="string"&&Number.isFinite(Date.parse(d.published_at))&&
    (!d.requires_immediate_supply||(typeof d.supply_request_text==="string"&&!!d.supply_request_text.trim()&&typeof d.supply_acknowledgement_text==="string"&&!!d.supply_acknowledgement_text.trim()))&&
    createHash("sha256").update(d.content_text).digest("hex")===d.content_sha256;
}
export function validAgreementAcceptance(value: unknown,doc:AgreementDocument,userId:string):value is AgreementAcceptance {
  if(!value||typeof value!=="object")return false;
  const a=value as AgreementAcceptance;
  return typeof a.id==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(a.id)&&
    a.user_id===userId&&a.document_version===doc.version&&a.content_sha256===doc.content_sha256&&
    typeof a.accepted_at==="string"&&Number.isFinite(Date.parse(a.accepted_at))&&
    typeof a.supply_requested==="boolean"&&typeof a.supply_acknowledged==="boolean"&&
    a.synthetic_acknowledged===doc.synthetic&&(!doc.requires_immediate_supply||(a.supply_requested&&a.supply_acknowledged));
}
export function agreementConfiguration() {
  const synthetic = process.env.NEXT_PUBLIC_PREVIEW_MODE === "synthetic" &&
    process.env.OBTRIQ_RELEASE_ENV !== "production" &&
    /^http:\/\/(127\.0\.0\.1|localhost):4319\/?$/.test(process.env.NEXT_PUBLIC_SUPABASE_URL || "");
  if (synthetic) return {
    version: SYNTHETIC_AGREEMENT.version,
    sha256: createHash("sha256").update(SYNTHETIC_AGREEMENT.content_text).digest("hex"),
    synthetic: true,
  };
  const version = process.env.OBTRIQ_AGREEMENT_VERSION || "";
  const sha256 = process.env.OBTRIQ_AGREEMENT_SHA256 || "";
  if (process.env.OBTRIQ_LEGAL_APPROVED !== "true" ||
    !/^[A-Za-z0-9][A-Za-z0-9._-]{0,79}$/.test(version) || !/^[a-f0-9]{64}$/.test(sha256)) return null;
  return { version, sha256, synthetic: false };
}
export async function readAgreementState(client: { rpc: (name: string, args: Record<string, unknown>) => PromiseLike<{ data: unknown; error: unknown }> },expectedUserId:string): Promise<AgreementState> {
  const config = agreementConfiguration();
  // An absent config still permits the DB to return this user's historical receipts.
  const { data, error } = await client.rpc("obtriq_agreement_state", {
    p_version: config?.version || "", p_sha256: config?.sha256 || "",
    p_allow_synthetic: config?.synthetic === true,
  });
  if (error || !data || typeof data !== "object") throw Error("Agreement service unavailable");
  const state = data as AgreementState;
  if (typeof state.available !== "boolean" || typeof state.accepted !== "boolean" || (state.accepted&&!state.available))
    throw Error("Invalid agreement state");
  if (!config || !state.available) return { available: false, accepted: false, history: state.history || [] };
  const doc = state.document;
  if (!validAgreementDocument(doc) || doc.version !== config.version || doc.content_sha256 !== config.sha256 ||
    doc.synthetic !== config.synthetic)
    throw Error("Published agreement does not match release configuration");
  if (state.accepted && !validAgreementAcceptance(state.acceptance,doc,expectedUserId))
    throw Error("Agreement acceptance does not match the published document");
  return state;
}

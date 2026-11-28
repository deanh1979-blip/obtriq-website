import { billingRequest } from "../../../../lib/billing";
export async function GET(request: Request) {
  return billingRequest(request, "catalog");
}

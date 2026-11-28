import { billingRequest } from "../../../../lib/billing";
export async function POST(request: Request) {
  return billingRequest(request, "checkout");
}

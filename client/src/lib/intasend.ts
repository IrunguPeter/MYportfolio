/**
 * IntaSend Checkout Link API — used from the admin console to invoice
 * clients with a shareable payment link. Uses only the PUBLISHABLE
 * key, which is safe for client-side use.
 *
 * Env (see .env.example at repo root):
 *   VITE_INTASEND_PUBLISHABLE_KEY   e.g. IYPK... (from IntaSend dashboard)
 *   VITE_INTASEND_CHECKOUT_URL      optional; defaults to live endpoint
 */

export const INTASEND_PUBLISHABLE_KEY =
  (import.meta.env.VITE_INTASEND_PUBLISHABLE_KEY as string | undefined) ?? "";
export const INTASEND_CHECKOUT_URL =
  (import.meta.env.VITE_INTASEND_CHECKOUT_URL as string | undefined) ||
  "https://payment.intasend.com/api/v1/checkout/"; // sandbox: https://sandbox.intasend.com/api/v1/checkout/

export function isIntaSendConfigured(): boolean {
  return Boolean(INTASEND_PUBLISHABLE_KEY && !INTASEND_PUBLISHABLE_KEY.includes("YOUR_INTASEND"));
}

export interface IntaSendLinkPayload {
  invoiceNo: string;
  amount: number;
  currency: string;
  description: string;
  email?: string;
  phone?: string;
  firstName: string;
  lastName: string;
}

export async function createCheckoutLink(
  payload: IntaSendLinkPayload
): Promise<{ url: string; ref: string }> {
  const body: Record<string, unknown> = {
    public_key: INTASEND_PUBLISHABLE_KEY,
    amount: payload.amount,
    currency: payload.currency,
    api_ref: payload.invoiceNo,
    comment: payload.description,
    first_name: payload.firstName,
    last_name: payload.lastName,
  };
  if (payload.email) body.email = payload.email;
  if (payload.phone) body.phone_number = payload.phone;

  const res = await fetch(INTASEND_CHECKOUT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  let data: { url?: string; id?: string; message?: string; detail?: string; status?: string } | null = null;
  try {
    data = await res.json();
  } catch {
    /* non-JSON body */
  }

  const errorMsg =
    data?.message ?? data?.detail ?? data?.status ?? "IntaSend create-link failed";
  if (!res.ok || !data?.url) throw new Error(errorMsg);

  return { url: data.url, ref: data.id ?? payload.invoiceNo };
}
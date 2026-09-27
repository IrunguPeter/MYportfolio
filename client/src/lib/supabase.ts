/**
 * Minimal Supabase REST client (fetch-based, no SDK dependency).
 *
 * Env (see .env.example at repo root):
 *   VITE_SUPABASE_URL          e.g. https://your-project.supabase.co
 *   VITE_SUPABASE_ANON_KEY     anon public key (safe for browsers)
 *
 * Backend schema + RPC functions are defined in:
 *   admin/supabase-setup.sql        (enquiries table + get_enquiries)
 *   admin/supabase-financials.sql   (transactions/invoices/marketing RPCs)
 */

export const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined) ?? "";
export const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ?? "";

export function isSupabaseConfigured(): boolean {
  return Boolean(
    SUPABASE_URL && SUPABASE_ANON_KEY &&
    !SUPABASE_URL.includes("YOUR_SUPABASE_URL") &&
    !SUPABASE_ANON_KEY.includes("YOUR_SUPABASE_ANON_KEY")
  );
}

export class UnauthorizedError extends Error {
  constructor() {
    super("Unauthorized");
    this.name = "Unauthorized";
  }
}

const JSON_HEADERS = {
  "Content-Type": "application/json",
  Accept: "application/json",
};

async function parseError(res: Response): Promise<Error> {
  let data: { message?: string; error?: string } | null = null;
  try {
    data = await res.json();
  } catch {
    /* non-JSON error body */
  }
  const msg = data?.message ?? data?.error ?? `Request failed (${res.status})`;
  return new Error(String(msg));
}

async function supabaseFetch(path: string, body: unknown): Promise<unknown> {
  const res = await fetch(`${SUPABASE_URL}${path}`, {
    method: "POST",
    headers: {
      ...JSON_HEADERS,
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await parseError(res);
    if (err.message.includes("Unauthorized")) throw new UnauthorizedError();
    throw err;
  }

  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

/** Call a key-guarded SQL function (admin only). */
export function rpc<T = unknown>(fn: string, body: Record<string, unknown>): Promise<T> {
  return supabaseFetch(`/rest/v1/rpc/${fn}`, body) as Promise<T>;
}

/** Insert a contact-form row. Public (insert-only) path. */
export async function insertEnquiry(payload: {
  name: string;
  email: string;
  project_type: string;
  budget: string;
  message: string;
}): Promise<void> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/enquiries`, {
    method: "POST",
    headers: {
      ...JSON_HEADERS,
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      Prefer: "return=minimal",
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await parseError(res);
    throw err;
  }
}
/**
 * Local API client — talks to the Express + SQLite server on the same origin.
 * No external dependencies, no Supabase, no email wiring.
 *
 * In dev, Vite proxies /api to http://localhost:3001.
 * In production, the Express server serves both the API and the static frontend.
 */

export interface Enquiry {
  id: string;
  created_at: string;
  name: string;
  email: string;
  project_type: string;
  budget: string;
  message: string;
}

export interface Transaction {
  id: string;
  created_at: string;
  kind: "income" | "expense";
  category: string;
  description: string;
  amount: number;
  currency: string;
  tx_date: string;
}

export interface Invoice {
  id: string;
  created_at: string;
  invoice_no: string;
  client_name: string;
  client_email: string | null;
  client_phone: string | null;
  description: string;
  amount: number;
  currency: string;
  due_date: string | null;
  status: "pending" | "paid";
  payment_url: string;
  intasend_ref: string | null;
}

export interface MarketingPlan {
  id: string;
  created_at: string;
  channel: "youtube" | "tiktok" | "instagram";
  title: string;
  description: string;
  cost: number;
  status: "planned" | "running" | "done";
  start_date: string | null;
}

async function apiFetch(path: string, options: RequestInit = {}): Promise<unknown> {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `Request failed (${res.status})`);
  }
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

/* ---- Enquiries ---- */

export async function submitEnquiry(payload: {
  name: string;
  email: string;
  project_type: string;
  budget?: string;
  message: string;
}): Promise<void> {
  await apiFetch("/api/enquiries", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getEnquiries(): Promise<Enquiry[]> {
  return (await apiFetch("/api/enquiries")) as Enquiry[];
}

/* ---- Transactions ---- */

export async function getTransactions(): Promise<Transaction[]> {
  return (await apiFetch("/api/transactions")) as Transaction[];
}

export async function addTransaction(payload: {
  kind: "income" | "expense";
  category: string;
  description: string;
  amount: number;
  currency: string;
  tx_date: string;
}): Promise<void> {
  await apiFetch("/api/transactions", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function deleteTransaction(id: string): Promise<void> {
  await apiFetch(`/api/transactions/${id}`, { method: "DELETE" });
}

/* ---- Invoices ---- */

export async function getInvoices(): Promise<Invoice[]> {
  return (await apiFetch("/api/invoices")) as Invoice[];
}

export async function storeInvoice(payload: {
  invoice_no: string;
  client_name: string;
  client_email?: string | null;
  client_phone?: string | null;
  description: string;
  amount: number;
  currency: string;
  due_date?: string | null;
  payment_url: string;
  intasend_ref?: string | null;
}): Promise<void> {
  await apiFetch("/api/invoices", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateInvoiceStatus(id: string, status: "pending" | "paid"): Promise<void> {
  await apiFetch(`/api/invoices/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export async function deleteInvoice(id: string): Promise<void> {
  await apiFetch(`/api/invoices/${id}`, { method: "DELETE" });
}

/* ---- Marketing ---- */

export async function getMarketingPlans(): Promise<MarketingPlan[]> {
  return (await apiFetch("/api/marketing")) as MarketingPlan[];
}

export async function addMarketingPlan(payload: {
  channel: "youtube" | "tiktok" | "instagram";
  title: string;
  description: string;
  cost: number;
  start_date?: string | null;
}): Promise<void> {
  await apiFetch("/api/marketing", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateMarketingStatus(
  id: string,
  status: "planned" | "running" | "done"
): Promise<void> {
  await apiFetch(`/api/marketing/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export async function deleteMarketingPlan(id: string): Promise<void> {
  await apiFetch(`/api/marketing/${id}`, { method: "DELETE" });
}

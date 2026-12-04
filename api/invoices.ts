/**
 * Vercel serverless function: /api/invoices
 * GET      — list all invoices
 * POST     — create an invoice
 * PATCH    — update invoice status (body: { id, status })
 * DELETE   — delete an invoice (query: ?id=...)
 */

import { getDb, saveDb, allRows, uuid, nowIso } from "./db.js";

export default async function handler(req: any, res: any) {
  const db = await getDb();

  if (req.method === "GET") {
    try {
      const rows = allRows<{
        id: string; created_at: string; invoice_no: string; client_name: string;
        client_email: string | null; client_phone: string | null; description: string;
        amount: number; currency: string; due_date: string | null; status: string;
        payment_url: string; intasend_ref: string | null;
      }>(db.prepare("SELECT * FROM invoices ORDER BY created_at DESC"));
      return res.status(200).json(rows);
    } catch {
      return res.status(500).json({ error: "Failed to fetch invoices" });
    }
  }

  if (req.method === "POST") {
    try {
      const {
        invoice_no, client_name, client_email, client_phone, description,
        amount, currency, due_date, payment_url, intasend_ref,
      } = req.body || {};
      if (!invoice_no || !client_name || !description || !amount || !payment_url) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      db.prepare(
        `INSERT INTO invoices (id, created_at, invoice_no, client_name, client_email, client_phone,
           description, amount, currency, due_date, status, payment_url, intasend_ref)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).run([
        uuid(), nowIso(), invoice_no, client_name, client_email || null,
        client_phone || null, description, Number(amount), currency || "KES",
        due_date || null, "pending", payment_url || "", intasend_ref || null,
      ]);
      saveDb();
      return res.status(201).json({ success: true });
    } catch {
      return res.status(500).json({ error: "Failed to store invoice" });
    }
  }

  if (req.method === "PATCH") {
    try {
      const { id, status } = req.body || {};
      if (!id || !status) {
        return res.status(400).json({ error: "Missing id or status" });
      }
      db.prepare("UPDATE invoices SET status = ? WHERE id = ?").run([status, id]);
      saveDb();
      return res.status(200).json({ success: true });
    } catch {
      return res.status(500).json({ error: "Failed to update invoice status" });
    }
  }

  if (req.method === "DELETE") {
    try {
      const id = req.query?.id;
      if (!id) {
        return res.status(400).json({ error: "Missing id" });
      }
      db.prepare("DELETE FROM invoices WHERE id = ?").run([id]);
      saveDb();
      return res.status(200).json({ success: true });
    } catch {
      return res.status(500).json({ error: "Failed to delete invoice" });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}

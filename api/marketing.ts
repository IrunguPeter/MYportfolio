/**
 * Vercel serverless function: /api/marketing
 * GET      — list all marketing plans
 * POST     — add a plan
 * PATCH    — update plan status (body: { id, status })
 * DELETE   — delete a plan (query: ?id=...)
 */

import { getDb, saveDb, allRows, uuid, nowIso } from "./db.js";

export default async function handler(req: any, res: any) {
  const db = await getDb();

  if (req.method === "GET") {
    try {
      const rows = allRows<{
        id: string; created_at: string; channel: string; title: string;
        description: string; cost: number; status: string; start_date: string | null;
      }>(db.prepare("SELECT * FROM marketing_plans ORDER BY channel, start_date, created_at"));
      return res.status(200).json(rows);
    } catch {
      return res.status(500).json({ error: "Failed to fetch marketing plans" });
    }
  }

  if (req.method === "POST") {
    try {
      const { channel, title, description, cost, start_date } = req.body || {};
      if (!channel || !title) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      db.prepare(
        `INSERT INTO marketing_plans (id, created_at, channel, title, description, cost, status, start_date)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      ).run([
        uuid(), nowIso(), channel, title, description || "",
        Number(cost || 0), "planned", start_date || null,
      ]);
      saveDb();
      return res.status(201).json({ success: true });
    } catch {
      return res.status(500).json({ error: "Failed to add marketing plan" });
    }
  }

  if (req.method === "PATCH") {
    try {
      const { id, status } = req.body || {};
      if (!id || !status) {
        return res.status(400).json({ error: "Missing id or status" });
      }
      db.prepare("UPDATE marketing_plans SET status = ? WHERE id = ?").run([status, id]);
      saveDb();
      return res.status(200).json({ success: true });
    } catch {
      return res.status(500).json({ error: "Failed to update marketing status" });
    }
  }

  if (req.method === "DELETE") {
    try {
      const id = req.query?.id;
      if (!id) {
        return res.status(400).json({ error: "Missing id" });
      }
      db.prepare("DELETE FROM marketing_plans WHERE id = ?").run([id]);
      saveDb();
      return res.status(200).json({ success: true });
    } catch {
      return res.status(500).json({ error: "Failed to delete marketing plan" });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}

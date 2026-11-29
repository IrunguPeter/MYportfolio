/**
 * Vercel serverless function: /api/enquiries
 * GET    — list all enquiries
 * POST   — submit a new enquiry (contact form)
 */

import { getDb, saveDb, allRows, uuid, nowIso } from "./db";

export default async function handler(req: any, res: any) {
  const db = await getDb();

  if (req.method === "GET") {
    try {
      const rows = allRows<{
        id: string; created_at: string; name: string; email: string;
        project_type: string; budget: string; message: string;
      }>(db.prepare("SELECT * FROM enquiries ORDER BY created_at DESC"));
      return res.status(200).json(rows);
    } catch {
      return res.status(500).json({ error: "Failed to fetch enquiries" });
    }
  }

  if (req.method === "POST") {
    try {
      const { name, email, project_type, budget, message } = req.body || {};
      if (!name || !email || !project_type || !budget) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      db.prepare(
        "INSERT INTO enquiries (id, created_at, name, email, project_type, budget, message) VALUES (?, ?, ?, ?, ?, ?, ?)"
      ).run([
        uuid(), nowIso(), name, email, project_type, budget,
        message || "No extra details provided.",
      ]);
      saveDb();
      return res.status(201).json({ success: true });
    } catch {
      return res.status(500).json({ error: "Failed to save enquiry" });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}

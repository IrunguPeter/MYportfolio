/**
 * Vercel serverless function: /api/enquiries
 * GET    — list all enquiries
 * POST   — submit a new enquiry (contact form)
 */

import { getDb, saveDb, allRows, uuid, nowIso } from "./db.js";
import { Resend } from "resend";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function sendEnquiryEmail(payload: {
  name: string;
  email: string;
  project_type: string;
  budget: string;
  message: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not configured");

  const resend = new Resend(apiKey);
  return resend.emails.send({
    from: process.env.RESEND_FROM || "ClientForge <onboarding@resend.dev>",
    to: process.env.CONTACT_RECIPIENT || "irungupeter204@gmail.com",
    replyTo: payload.email,
    subject: `New project enquiry from ${payload.name}`,
    html: `
      <h2>New contact-form submission</h2>
      <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
      <p><strong>Project:</strong><br>${escapeHtml(payload.project_type).replace(/\n/g, "<br>")}</p>
      <p><strong>Additional details:</strong><br>${escapeHtml(payload.message).replace(/\n/g, "<br>")}</p>
    `,
  });
}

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
      if (!name || !email || !project_type) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      const enquiryBudget = budget || "Not specified";
      db.prepare(
        "INSERT INTO enquiries (id, created_at, name, email, project_type, budget, message) VALUES (?, ?, ?, ?, ?, ?, ?)"
      ).run([
        uuid(), nowIso(), name, email, project_type, enquiryBudget,
        message || "No extra details provided.",
      ]);
      saveDb();
      try {
        await sendEnquiryEmail({
          name,
          email,
          project_type,
          budget: enquiryBudget,
          message: message || "No extra details provided.",
        });
      } catch (error) {
        const message = error instanceof Error ? error.message : "Failed to send email";
        return res.status(502).json({ error: `Enquiry saved, but email delivery failed: ${message}` });
      }
      return res.status(201).json({ success: true });
    } catch {
      return res.status(500).json({ error: "Failed to save enquiry" });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}

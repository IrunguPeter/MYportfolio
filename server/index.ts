import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import initSqlJs, { Database as SqlDatabase } from "sql.js";
import { Resend } from "resend";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* ---------------------------------- SQLite (sql.js) ---------------------------------- */

const dbPath = path.resolve(__dirname, "database.sqlite");

let sqlDb: SqlDatabase;

function loadOrCreateDb(SQL: any): SqlDatabase {
  let buffer: Uint8Array | null = null;
  if (fs.existsSync(dbPath)) {
    buffer = fs.readFileSync(dbPath);
  }
  return new SQL.Database(buffer ?? undefined);
}

function saveDb(db: SqlDatabase): void {
  const data = db.export();
  fs.writeFileSync(dbPath, Buffer.from(data));
}

function allRows<T>(stmt: any): T[] {
  const rows: T[] = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject() as T);
  }
  return rows;
}

const WASM_PATH = path.resolve(
  __dirname,
  "..",
  "node_modules",
  "sql.js",
  "dist",
  "sql-wasm.wasm",
);

/* ---------------------------------- Server ---------------------------------- */

async function startServer() {
  const SQL = await initSqlJs({
    locateFile: (file: string) => {
      if (file === "sql-wasm.wasm") return WASM_PATH;
      return file;
    },
  });

  sqlDb = loadOrCreateDb(SQL);

  sqlDb.run(`
    CREATE TABLE IF NOT EXISTS enquiries (
      id           TEXT PRIMARY KEY,
      created_at   TEXT NOT NULL,
      name         TEXT NOT NULL,
      email        TEXT NOT NULL,
      project_type TEXT NOT NULL,
      budget       TEXT NOT NULL,
      message      TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS transactions (
      id          TEXT PRIMARY KEY,
      created_at  TEXT NOT NULL,
      kind        TEXT NOT NULL,
      category    TEXT NOT NULL,
      description TEXT NOT NULL,
      amount      REAL NOT NULL,
      currency    TEXT NOT NULL,
      tx_date     TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS invoices (
      id           TEXT PRIMARY KEY,
      created_at   TEXT NOT NULL,
      invoice_no   TEXT NOT NULL,
      client_name  TEXT NOT NULL,
      client_email TEXT,
      client_phone TEXT,
      description  TEXT NOT NULL,
      amount       REAL NOT NULL,
      currency     TEXT NOT NULL,
      due_date     TEXT,
      status       TEXT NOT NULL,
      payment_url  TEXT NOT NULL,
      intasend_ref TEXT
    );

    CREATE TABLE IF NOT EXISTS marketing_plans (
      id          TEXT PRIMARY KEY,
      created_at  TEXT NOT NULL,
      channel     TEXT NOT NULL,
      title       TEXT NOT NULL,
      description TEXT NOT NULL,
      cost        REAL NOT NULL,
      status      TEXT NOT NULL,
      start_date  TEXT
    );
  `);

  const insertEnquiry = sqlDb.prepare(
    "INSERT INTO enquiries (id, created_at, name, email, project_type, budget, message) VALUES (?, ?, ?, ?, ?, ?, ?)"
  );
  const getEnquiries = sqlDb.prepare(
    "SELECT * FROM enquiries ORDER BY created_at DESC"
  );

  const addTransaction = sqlDb.prepare(
    `INSERT INTO transactions (id, created_at, kind, category, description, amount, currency, tx_date)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const getTransactions = sqlDb.prepare(
    "SELECT * FROM transactions ORDER BY tx_date DESC, created_at DESC"
  );
  const deleteTransaction = sqlDb.prepare("DELETE FROM transactions WHERE id = ?");

  const storeInvoice = sqlDb.prepare(
    `INSERT INTO invoices (id, created_at, invoice_no, client_name, client_email, client_phone,
       description, amount, currency, due_date, status, payment_url, intasend_ref)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const getInvoices = sqlDb.prepare(
    "SELECT * FROM invoices ORDER BY created_at DESC"
  );
  const updateInvoiceStatus = sqlDb.prepare("UPDATE invoices SET status = ? WHERE id = ?");
  const deleteInvoice = sqlDb.prepare("DELETE FROM invoices WHERE id = ?");

  const addMarketingPlan = sqlDb.prepare(
    `INSERT INTO marketing_plans (id, created_at, channel, title, description, cost, status, start_date)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const getMarketingPlans = sqlDb.prepare(
    "SELECT * FROM marketing_plans ORDER BY channel, start_date, created_at"
  );
  const updateMarketingStatus = sqlDb.prepare("UPDATE marketing_plans SET status = ? WHERE id = ?");
  const deleteMarketingPlan = sqlDb.prepare("DELETE FROM marketing_plans WHERE id = ?");

  function uuid(): string {
    return crypto.randomUUID();
  }

  function nowIso(): string {
    return new Date().toISOString();
  }

    function escapeHtml(value: string): string {
      return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

  /* ---------------------------------- Express ---------------------------------- */

  const app = express();
  const server = createServer(app);

  app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Content-Type");
    next();
  });
  app.use(express.json());

  /* ---- Enquiries (contact form) ---- */
  app.get("/api/enquiries", (_req, res) => {
    try {
      const rows = allRows<{
        id: string; created_at: string; name: string; email: string;
        project_type: string; budget: string; message: string;
      }>(getEnquiries);
      res.json(rows);
    } catch {
      res.status(500).json({ error: "Failed to fetch enquiries" });
    }
  });

  app.post("/api/enquiries", async (req, res) => {
    try {
      const { name, email, project_type, budget, message } = req.body;
      if (!name || !email || !project_type) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      const enquiryBudget = budget || "Not specified";
      insertEnquiry.run([
        uuid(), nowIso(), name, email, project_type, enquiryBudget,
        message || "No extra details provided.",
      ]);
      saveDb(sqlDb);

      const apiKey = process.env.RESEND_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "RESEND_API_KEY is not configured" });
      }
      try {
        const resend = new Resend(apiKey);
        await resend.emails.send({
          from: process.env.RESEND_FROM || "ClientForge <onboarding@resend.dev>",
          to: process.env.CONTACT_RECIPIENT || "irungupeter204@gmail.com",
          replyTo: email,
          subject: `New project enquiry from ${escapeHtml(name)}`,
          html: `
            <h2>New contact-form submission</h2>
            <p><strong>Name:</strong> ${escapeHtml(String(name))}</p>
            <p><strong>Email:</strong> ${escapeHtml(String(email))}</p>
            <p><strong>Project:</strong><br>${escapeHtml(String(project_type)).replace(/\n/g, "<br>")}</p>
            <p><strong>Additional details:</strong><br>${escapeHtml(String(message || "No extra details provided.")).replace(/\n/g, "<br>")}</p>
          `,
        });
      } catch (error) {
        const detail = error instanceof Error ? error.message : "Failed to send email";
        return res.status(502).json({ error: `Enquiry saved, but email delivery failed: ${detail}` });
      }
      res.status(201).json({ success: true });
    } catch {
      res.status(500).json({ error: "Failed to save enquiry" });
    }
  });

  /* ---- Transactions (finances) ---- */
  app.get("/api/transactions", (_req, res) => {
    try {
      const rows = allRows<{
        id: string; created_at: string; kind: string; category: string;
        description: string; amount: number; currency: string; tx_date: string;
      }>(getTransactions);
      res.json(rows);
    } catch {
      res.status(500).json({ error: "Failed to fetch transactions" });
    }
  });

  app.post("/api/transactions", (req, res) => {
    try {
      const { kind, category, description, amount, currency, tx_date } = req.body;
      if (!kind || !description || !amount) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      addTransaction.run([
        uuid(), nowIso(), kind, category || "General", description,
        Number(amount), currency || "KES", tx_date || new Date().toISOString().slice(0, 10),
      ]);
      saveDb(sqlDb);
      res.status(201).json({ success: true });
    } catch {
      res.status(500).json({ error: "Failed to add transaction" });
    }
  });

  app.delete("/api/transactions/:id", (req, res) => {
    try {
      deleteTransaction.run([req.params.id]);
      saveDb(sqlDb);
      res.json({ success: true });
    } catch {
      res.status(500).json({ error: "Failed to delete transaction" });
    }
  });

  /* ---- Invoices ---- */
  app.get("/api/invoices", (_req, res) => {
    try {
      const rows = allRows<{
        id: string; created_at: string; invoice_no: string; client_name: string;
        client_email: string | null; client_phone: string | null; description: string;
        amount: number; currency: string; due_date: string | null; status: string;
        payment_url: string; intasend_ref: string | null;
      }>(getInvoices);
      res.json(rows);
    } catch {
      res.status(500).json({ error: "Failed to fetch invoices" });
    }
  });

  app.post("/api/invoices", (req, res) => {
    try {
      const {
        invoice_no, client_name, client_email, client_phone, description,
        amount, currency, due_date, payment_url, intasend_ref,
      } = req.body;
      if (!invoice_no || !client_name || !description || !amount || !payment_url) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      storeInvoice.run([
        uuid(), nowIso(), invoice_no, client_name, client_email || null,
        client_phone || null, description, Number(amount), currency || "KES",
        due_date || null, "pending", payment_url || "", intasend_ref || null,
      ]);
      saveDb(sqlDb);
      res.status(201).json({ success: true });
    } catch {
      res.status(500).json({ error: "Failed to store invoice" });
    }
  });

  app.patch("/api/invoices/:id/status", (req, res) => {
    try {
      const { status } = req.body;
      updateInvoiceStatus.run([status, req.params.id]);
      saveDb(sqlDb);
      res.json({ success: true });
    } catch {
      res.status(500).json({ error: "Failed to update invoice status" });
    }
  });

  app.delete("/api/invoices/:id", (req, res) => {
    try {
      deleteInvoice.run([req.params.id]);
      saveDb(sqlDb);
      res.json({ success: true });
    } catch {
      res.status(500).json({ error: "Failed to delete invoice" });
    }
  });

  /* ---- Marketing plans ---- */
  app.get("/api/marketing", (_req, res) => {
    try {
      const rows = allRows<{
        id: string; created_at: string; channel: string; title: string;
        description: string; cost: number; status: string; start_date: string | null;
      }>(getMarketingPlans);
      res.json(rows);
    } catch {
      res.status(500).json({ error: "Failed to fetch marketing plans" });
    }
  });

  app.post("/api/marketing", (req, res) => {
    try {
      const { channel, title, description, cost, start_date } = req.body;
      if (!channel || !title) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      addMarketingPlan.run([
        uuid(), nowIso(), channel, title, description || "",
        Number(cost || 0), "planned", start_date || null,
      ]);
      saveDb(sqlDb);
      res.status(201).json({ success: true });
    } catch {
      res.status(500).json({ error: "Failed to add marketing plan" });
    }
  });

  app.patch("/api/marketing/:id/status", (req, res) => {
    try {
      const { status } = req.body;
      updateMarketingStatus.run([status, req.params.id]);
      saveDb(sqlDb);
      res.json({ success: true });
    } catch {
      res.status(500).json({ error: "Failed to update marketing status" });
    }
  });

  app.delete("/api/marketing/:id", (req, res) => {
    try {
      deleteMarketingPlan.run([req.params.id]);
      saveDb(sqlDb);
      res.json({ success: true });
    } catch {
      res.status(500).json({ error: "Failed to delete marketing plan" });
    }
  });

  /* ---- Static files + client-side routing ---- */
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3001;
  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
    console.log(`Database: ${dbPath}`);
  });
}

startServer().catch(console.error);

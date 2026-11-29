/**
 * Shared SQLite helper for Vercel serverless functions.
 *
 * Uses sql.js (pure JS/WASM SQLite — no native compilation).
 * The database file lives in /tmp (writable in Vercel serverless),
 * but it is EPHEMERAL — data resets on each redeploy / cold start.
 * For persistent production data, swap in a hosted database.
 */

import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";
import initSqlJs from "sql.js";

const WASM_PATH = path.resolve(
  process.cwd(),
  "node_modules",
  "sql.js",
  "dist",
  "sql-wasm.wasm",
);

const DB_PATH = "/tmp/devstudio.sqlite";

let sql: any = null;
let db: any = null;

async function getDb() {
  if (db) return db;

  const SQL = await initSqlJs({
    locateFile: (file: string) => {
      if (file === "sql-wasm.wasm") return WASM_PATH;
      return file;
    },
  });
  sql = SQL;

  let buffer: Uint8Array | null = null;
  try {
    buffer = fs.readFileSync(DB_PATH);
  } catch {
    /* no existing db yet */
  }

  db = new SQL.Database(buffer ?? undefined);

  db.run(`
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

  return db;
}

function saveDb() {
  if (!db) return;
  try {
    fs.writeFileSync(DB_PATH, Buffer.from(db.export()));
  } catch {
    /* /tmp may not be writable in all environments — data is still valid for this invocation */
  }
}

function allRows<T>(stmt: any): T[] {
  const rows: T[] = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject() as T);
  }
  return rows;
}

function uuid(): string {
  return randomUUID();
}

function nowIso(): string {
  return new Date().toISOString();
}

export { getDb, saveDb, allRows, uuid, nowIso };

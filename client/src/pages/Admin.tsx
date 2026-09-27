import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  CalendarDays,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Inbox,
  Loader2,
  Lock,
  LogIn,
  LogOut,
  Megaphone,
  MessageCircle,
  RefreshCw,
  Trash2,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { isSupabaseConfigured, rpc, UnauthorizedError } from "@/lib/supabase";
import { createCheckoutLink, isIntaSendConfigured } from "@/lib/intasend";

const ADMIN_KEY_STORAGE = "adminKey";
const CURRENCIES = ["KES", "USD", "EUR", "GBP", "ZAR", "TZS", "UGX"];

type TabValue = "enquiries" | "finances" | "invoices" | "marketing";
type Channel = "youtube" | "tiktok" | "instagram";
type PlanStatus = "planned" | "running" | "done";

interface Enquiry {
  id: string;
  created_at: string;
  name: string;
  email: string;
  project_type: string;
  budget: string;
  message: string;
}

interface Tx {
  id: string;
  created_at: string;
  kind: "income" | "expense";
  category: string;
  description: string;
  amount: number;
  currency: string;
  tx_date: string;
}

interface Invoice {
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

interface Plan {
  id: string;
  created_at: string;
  channel: Channel;
  title: string;
  description: string;
  cost: number;
  status: PlanStatus;
  start_date: string | null;
}

interface AdminData {
  enquiries: Enquiry[];
  transactions: Tx[];
  invoices: Invoice[];
  plans: Plan[];
}

const EMPTY_DATA: AdminData = { enquiries: [], transactions: [], invoices: [], plans: [] };

const CHANNELS: { value: Channel; label: string }[] = [
  { value: "youtube", label: "YouTube" },
  { value: "tiktok", label: "TikTok" },
  { value: "instagram", label: "Instagram" },
];

function adminKey(): string {
  return sessionStorage.getItem(ADMIN_KEY_STORAGE) ?? "";
}

function apiError(e: unknown): string {
  if (e instanceof UnauthorizedError) return "Session expired — re-enter your admin key.";
  return e instanceof Error ? e.message : "Something went wrong.";
}

function money(n: number | string, currency: string): string {
  const value = Number(n) || 0;
  const formatted = value.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  return currency === "KES" ? `KSh ${formatted}` : `${currency} ${formatted}`;
}

function fmtDate(v: string | null | undefined): string {
  if (!v) return "—";
  const d = new Date(v.length === 10 ? `${v}T00:00:00` : v);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

let invoiceSeq = 0;
function newInvoiceNo(): string {
  invoiceSeq += 1;
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(
    d.getDate()
  ).padStart(2, "0")}`;
  return `DEV-${ymd}-${String(invoiceSeq).padStart(3, "0")}`;
}

function escapeCsv(v: unknown): string {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function download(filename: string, rows: unknown[][]): void {
  const csv = rows.map((r) => r.map(escapeCsv).join(",")).join("\n");
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/* ---------------------------------- Shell ---------------------------------- */

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [keyInput, setKeyInput] = useState("");
  const [authFailed, setAuthFailed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<AdminData>(EMPTY_DATA);

  const configured = isSupabaseConfigured();

  const loadAll = useCallback(async () => {
    const k = adminKey();
    if (!k) return;
    setLoading(true);
    try {
      const [enquiries, transactions, invoices, plans] = await Promise.all([
        rpc<Enquiry[]>("get_enquiries", { admin_key: k }),
        rpc<Tx[]>("get_transactions", { admin_key: k }),
        rpc<Invoice[]>("get_invoices", { admin_key: k }),
        rpc<Plan[]>("get_marketing_plans", { admin_key: k }),
      ]);
      setData({
        enquiries: enquiries ?? [],
        transactions: transactions ?? [],
        invoices: invoices ?? [],
        plans: plans ?? [],
      });
      setAuthed(true);
      setAuthFailed(false);
    } catch (e) {
      if (e instanceof UnauthorizedError) {
        sessionStorage.removeItem(ADMIN_KEY_STORAGE);
        setAuthed(false);
        setAuthFailed(true);
      } else {
        toast.error("Couldn’t reach Supabase — check your env config and that the SQL scripts were run.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (configured) void loadAll();
  }, [configured, loadAll]);

  const handleUnlock = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const k = keyInput.trim();
    if (!k) return;
    sessionStorage.setItem(ADMIN_KEY_STORAGE, k);
    await loadAll();
  };

  const handleLock = useCallback(() => {
    sessionStorage.removeItem(ADMIN_KEY_STORAGE);
    setAuthed(false);
  }, []);

  if (!configured) {
    return (
      <SetupView onReload={loadAll} />
    );
  }

  if (!authed) {
    return (
      <GateView
        keyInput={keyInput}
        setKeyInput={setKeyInput}
        submitting={loading}
        error={authFailed}
        disabled={!keyInput.trim()}
        onSubmit={handleUnlock}
      />
    );
  }

  return <Console data={data} loading={loading} onReload={() => void loadAll()} onLock={handleLock} />;
}

function SetupView({ onReload }: { onReload: () => void }) {
  return (
    <div className="grid min-h-screen place-items-center bg-[#f7f5ef] px-4 py-12 text-[#171717]">
      <div className="w-full max-w-lg">
        <Card>
          <CardHeader>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#f1eee7]">
              <Lock className="h-4 w-4 text-[#1747d1]" />
            </span>
            <CardTitle className="mt-4 text-xl">Admin console — setup needed</CardTitle>
            <CardDescription>
              Supabase isn’t wired up yet. Add these to <code className="rounded bg-[#f1eee7] px-1.5 py-0.5 text-xs">.env</code> at the repo root, then press reload:
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 text-sm">
            <pre className="overflow-x-auto rounded-lg bg-[#171717] p-4 text-xs leading-6 text-[#c8f169]">
{`VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key`}
            </pre>
            <p className="text-xs leading-5 text-[#171717]/55">
              Also run <code className="rounded bg-[#f1eee7] px-1.5 py-0.5 text-xs">admin/supabase-setup.sql</code> and{" "}
              <code className="rounded bg-[#f1eee7] px-1.5 py-0.5 text-xs">admin/supabase-financials.sql</code> in the Supabase
              SQL editor first (use the same admin key in both).
            </p>
            <Button onClick={onReload} className="w-full">
              <RefreshCw className="h-4 w-4" /> Reload
            </Button>
          </CardContent>
        </Card>
        <p className="mt-6 text-center text-xs text-[#171717]/45">
          <Link to="/" className="underline underline-offset-4">Back to site</Link>
        </p>
      </div>
    </div>
  );
}

function GateView({
  keyInput,
  setKeyInput,
  submitting,
  error,
  disabled,
  onSubmit,
}: {
  keyInput: string;
  setKeyInput: (v: string) => void;
  submitting: boolean;
  error: boolean;
  disabled: boolean;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <div className="grid min-h-screen place-items-center bg-[#f7f5ef] px-4 py-12 text-[#171717]">
      <div className="w-full max-w-sm">
        <Link to="/" className="flex items-center justify-center gap-3">
          <img src="/logo-mark.svg" alt="" className="h-9 w-9 rounded-lg" />
          <span className="text-base font-semibold">DevStudio<span className="text-[#c8f169]">.</span></span>
        </Link>
        <Card className="mt-8">
          <CardHeader>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#f1eee7]">
              <Lock className="h-4 w-4 text-[#1747d1]" />
            </span>
            <CardTitle className="mt-4 text-xl">Admin console</CardTitle>
            <CardDescription>
              Protected area. Enter your admin key to manage enquiries, finances, invoices and marketing plans.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={onSubmit} className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="admin-key">Admin key</Label>
                <Input
                  id="admin-key"
                  type="password"
                  value={keyInput}
                  onChange={(e) => setKeyInput(e.target.value)}
                  placeholder="Paste your admin key"
                  autoFocus
                />
              </div>
              {error && (
                <p className="text-xs font-medium text-red-600">
                  That key didn’t work — check it against YOUR_ADMIN_KEY in the SQL scripts.
                </p>
              )}
              <Button type="submit" disabled={submitting || disabled}>
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />}
                Unlock
              </Button>
            </form>
          </CardContent>
        </Card>
        <p className="mt-6 text-center text-xs text-[#171717]/45">
          Not a teammate? <Link to="/" className="underline underline-offset-4">Back to site</Link>
        </p>
      </div>
    </div>
  );
}

function Console({
  data,
  loading,
  onReload,
  onLock,
}: {
  data: AdminData;
  loading: boolean;
  onReload: () => void;
  onLock: () => void;
}) {
  const [tab, setTab] = useState<TabValue>("enquiries");

  const exportCsv = () => {
    const stamp = todayStr();
    switch (tab) {
      case "enquiries":
        download(`enquiries-${stamp}.csv`, [
          ["Date", "Name", "Email", "Project type", "Budget", "Message"],
          ...data.enquiries.map((e) => [e.created_at, e.name, e.email, e.project_type, e.budget, e.message]),
        ]);
        break;
      case "finances":
        download(`finances-${stamp}.csv`, [
          ["Date", "Kind", "Category", "Description", "Amount", "Currency"],
          ...data.transactions.map((t) => [t.tx_date, t.kind, t.category, t.description, t.amount, t.currency]),
        ]);
        break;
      case "invoices":
        download(`invoices-${stamp}.csv`, [
          ["Created", "Invoice no", "Client", "Description", "Amount", "Currency", "Due date", "Status", "Payment URL"],
          ...data.invoices.map((i) => [
            i.created_at,
            i.invoice_no,
            i.client_name,
            i.description,
            i.amount,
            i.currency,
            i.due_date,
            i.status,
            i.payment_url,
          ]),
        ]);
        break;
      case "marketing":
        download(`marketing-${stamp}.csv`, [
          ["Channel", "Title", "Description", "Cost", "Start date", "Status"],
          ...data.plans.map((p) => [p.channel, p.title, p.description, p.cost, p.start_date, p.status]),
        ]);
        break;
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f5ef] text-[#171717]">
      <header className="bg-[#171717] text-white">
        <div className="container flex h-16 items-center justify-between gap-3">
          <Link to="/" className="flex shrink-0 items-center gap-3">
            <img src="/logo-mark.svg" alt="" className="h-7 w-7 rounded-md" />
            <span className="text-sm font-semibold">DevStudio<span className="text-[#c8f169]">.</span></span>
            <span className="rounded-full bg-[#c8f169] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#171717]">
              Admin
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="hidden text-white/70 hover:bg-white/10 hover:text-white sm:flex" onClick={() => (window.location.href = "/")}>
              <ExternalLink className="h-4 w-4" /> View site
            </Button>
            <Button variant="secondary" size="sm" onClick={onReload} disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
              Refresh
            </Button>
            <Button variant="ghost" size="sm" className="border border-white/15 text-white hover:bg-white/10 hover:text-white" onClick={exportCsv}>
              <Download className="h-4 w-4" /> Export CSV
            </Button>
            <Button variant="ghost" size="sm" className="text-white/70 hover:bg-white/10 hover:text-white" onClick={onLock}>
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Lock</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-8">
        <Tabs value={tab} onValueChange={(v) => setTab(v as TabValue)}>
          <div className="-mx-4 overflow-x-auto px-4">
            <TabsList className="h-11 w-full justify-start gap-1 rounded-xl sm:w-auto">
              <TabsTrigger value="enquiries" className="gap-2">
                <Inbox className="h-4 w-4" /> Enquiries
                <span className={`ml-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${tab === "enquiries" ? "bg-[#171717] text-white" : "bg-white text-[#171717]"}`}>
                  {data.enquiries.length}
                </span>
              </TabsTrigger>
              <TabsTrigger value="finances" className="gap-2">
                <Wallet className="h-4 w-4" /> Finances
              </TabsTrigger>
              <TabsTrigger value="invoices" className="gap-2">
                <FileText className="h-4 w-4" /> Invoices
              </TabsTrigger>
              <TabsTrigger value="marketing" className="gap-2">
                <Megaphone className="h-4 w-4" /> Marketing
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="enquiries" className="mt-6">
            <EnquiriesPanel enquiries={data.enquiries} />
          </TabsContent>
          <TabsContent value="finances" className="mt-6">
            <FinancesPanel transactions={data.transactions} onChanged={onReload} />
          </TabsContent>
          <TabsContent value="invoices" className="mt-6">
            <InvoicesPanel invoices={data.invoices} onChanged={onReload} />
          </TabsContent>
          <TabsContent value="marketing" className="mt-6">
            <MarketingPanel plans={data.plans} onChanged={onReload} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  valueClassName,
}: {
  icon?: React.ReactNode;
  label: string;
  value: string | number;
  valueClassName?: string;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardDescription>{label}</CardDescription>
        {icon ? <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#f1eee7]">{icon}</span> : null}
      </CardHeader>
      <CardContent className="pt-0">
        <div className={`font-display text-3xl font-semibold tracking-tight ${valueClassName ?? ""}`}>{value}</div>
      </CardContent>
    </Card>
  );
}

function EmptyState({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="grid place-items-center gap-2 px-6 py-16 text-center">
      <span className="grid h-10 w-10 place-items-center rounded-full bg-[#f1eee7]">
        <Inbox className="h-4 w-4 text-[#1747d1]" />
      </span>
      <p className="text-sm font-semibold">{title}</p>
      <p className="text-xs text-[#171717]/50">{hint}</p>
    </div>
  );
}

/* --------------------------------- Enquiries -------------------------------- */

function EnquiriesPanel({ enquiries }: { enquiries: Enquiry[] }) {
  const stats = useMemo(() => {
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const weekAgo = startOfDay - 6 * 86400000;
    let today = 0;
    let week = 0;
    for (const e of enquiries) {
      const t = new Date(e.created_at).getTime();
      if (t >= startOfDay) today += 1;
      if (t >= weekAgo) week += 1;
    }
    return { total: enquiries.length, today, week };
  }, [enquiries]);

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={<Inbox className="h-4 w-4 text-[#1747d1]" />} label="Total enquiries" value={stats.total} />
        <StatCard label="Today" value={stats.today} />
        <StatCard label="Last 7 days" value={stats.week} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All enquiries</CardTitle>
          <CardDescription>Latest first</CardDescription>
        </CardHeader>
        <CardContent className="px-0 pb-2">
          {enquiries.length === 0 ? (
            <EmptyState title="No enquiries yet" hint="New contact-form submissions will appear here." />
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Received</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Project type</TableHead>
                    <TableHead>Budget</TableHead>
                    <TableHead>Message</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {enquiries.map((e) => (
                    <TableRow key={e.id}>
                      <TableCell className="whitespace-nowrap text-muted-foreground">{fmtDate(e.created_at)}</TableCell>
                      <TableCell className="font-medium">{e.name}</TableCell>
                      <TableCell className="text-muted-foreground">{e.email}</TableCell>
                      <TableCell>{e.project_type}</TableCell>
                      <TableCell>{e.budget}</TableCell>
                      <TableCell className="max-w-[260px] truncate text-muted-foreground" title={e.message}>
                        {e.message}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

/* --------------------------------- Finances -------------------------------- */

function FinancesPanel({ transactions, onChanged }: { transactions: Tx[]; onChanged: () => void }) {
  const [kind, setKind] = useState<"income" | "expense">("income");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("KES");
  const [txDate, setTxDate] = useState(todayStr());
  const [saving, setSaving] = useState(false);

  const totals = useMemo(() => {
    let income = 0;
    let expense = 0;
    for (const t of transactions) {
      const a = Number(t.amount) || 0;
      if (t.kind === "income") income += a;
      else expense += a;
    }
    return { income, expense, profit: income - expense };
  }, [transactions]);

  const handleAdd = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const amt = Number(amount);
    if (!amt || amt <= 0) {
      toast.error("Enter an amount greater than 0.");
      return;
    }
    setSaving(true);
    try {
      await rpc("add_transaction", {
        admin_key: adminKey(),
        kind,
        category: category.trim() || "General",
        description: description.trim(),
        amount: amt,
        currency,
        tx_date: txDate,
      });
      toast.success("Transaction added");
      onChanged();
      setCategory("");
      setDescription("");
      setAmount("");
    } catch (err) {
      toast.error(apiError(err));
      if (err instanceof UnauthorizedError) onChanged();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (tx: Tx) => {
    if (!window.confirm(`Delete "${tx.description}" (${money(tx.amount, tx.currency)})?`)) return;
    try {
      await rpc("delete_transaction", { admin_key: adminKey(), tid: tx.id });
      toast.success("Transaction deleted");
      onChanged();
    } catch (err) {
      toast.error(apiError(err));
      if (err instanceof UnauthorizedError) onChanged();
    }
  };

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={<TrendingUp className="h-4 w-4 text-green-600" />} label="Income" value={money(totals.income, "KES")} />
        <StatCard icon={<TrendingDown className="h-4 w-4 text-red-600" />} label="Expenses" value={money(totals.expense, "KES")} />
        <StatCard
          icon={<Wallet className="h-4 w-4 text-[#1747d1]" />}
          label="Profit"
          value={money(totals.profit, "KES")}
          valueClassName={totals.profit < 0 ? "text-red-600" : "text-green-600"}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(280px,380px)_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Add transaction</CardTitle>
            <CardDescription>Log an income or expense</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAdd} className="grid gap-4">
              <div className="grid gap-2">
                <Label>Type</Label>
                <Select value={kind} onValueChange={(v) => setKind(v as "income" | "expense")}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="income">Income</SelectItem>
                    <SelectItem value="expense">Expense</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="grid gap-2">
                  <Label htmlFor="tx-amount">Amount</Label>
                  <Input id="tx-amount" type="number" min="0" step="0.01" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="1000" required />
                </div>
                <div className="grid gap-2">
                  <Label>Currency</Label>
                  <Select value={currency} onValueChange={setCurrency}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CURRENCIES.map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="tx-date">Date</Label>
                <Input id="tx-date" type="date" value={txDate} onChange={(e) => setTxDate(e.target.value)} max={todayStr()} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="tx-category">Category</Label>
                <Input id="tx-category" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Client payment, Ad budget…" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="tx-description">Description</Label>
                <Input id="tx-description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What was this for?" required />
              </div>
              <Button type="submit" disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                Add transaction
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Transactions</CardTitle>
            <CardDescription>{transactions.length} recorded</CardDescription>
          </CardHeader>
          <CardContent className="px-0 pb-2">
            {transactions.length === 0 ? (
              <EmptyState title="No transactions yet" hint="Add income or expenses to see totals here." />
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                      <TableHead className="w-12" />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((t) => (
                      <TableRow key={t.id}>
                        <TableCell className="whitespace-nowrap text-muted-foreground">{fmtDate(t.tx_date)}</TableCell>
                        <TableCell>
                          <Badge variant={t.kind === "income" ? "secondary" : "destructive"}>
                            {t.kind === "income" ? "Income" : "Expense"}
                          </Badge>
                        </TableCell>
                        <TableCell>{t.category}</TableCell>
                        <TableCell className="max-w-[220px] truncate text-muted-foreground" title={t.description}>
                          {t.description}
                        </TableCell>
                        <TableCell className={`whitespace-nowrap text-right font-medium ${t.kind === "income" ? "text-green-600" : "text-red-600"}`}>
                          {t.kind === "income" ? "+" : "−"}
                          {money(t.amount, t.currency)}
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="icon-sm" onClick={() => void handleDelete(t)} aria-label="Delete transaction">
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <p className="text-xs text-[#171717]/45">
        Totals sum all currencies together — if you mix KES and USD, review the transactions list for context.
      </p>
    </div>
  );
}

/* --------------------------------- Invoices -------------------------------- */

function InvoicesPanel({ invoices, onChanged }: { invoices: Invoice[]; onChanged: () => void }) {
  const [invoiceNo, setInvoiceNo] = useState(() => newInvoiceNo());
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("KES");
  const [dueDate, setDueDate] = useState("");
  const [saving, setSaving] = useState(false);

  const intasendReady = isIntaSendConfigured();

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!intasendReady) {
      toast.error("IntaSend isn’t configured yet — add VITE_INTASEND_PUBLISHABLE_KEY to .env.");
      return;
    }
    const amt = Number(amount);
    if (!amt || amt <= 0) {
      toast.error("Enter an amount greater than 0.");
      return;
    }
    const name = clientName.trim();
    if (!name) {
      toast.error("Client name is required.");
      return;
    }
    setSaving(true);
    try {
      const names = name.split(/\s+/);
      const link = await createCheckoutLink({
        invoiceNo,
        amount: amt,
        currency,
        description: description.trim() || "Website project",
        email: clientEmail.trim() || undefined,
        phone: clientPhone.trim() || undefined,
        firstName: names[0],
        lastName: names.slice(1).join(" ") || names[0],
      });
      await rpc("store_invoice", {
        admin_key: adminKey(),
        invoice_no: invoiceNo,
        client_name: name,
        client_email: clientEmail.trim() || null,
        client_phone: clientPhone.trim() || null,
        description: description.trim() || "Website project",
        amount: amt,
        currency,
        due_date: dueDate || null,
        payment_url: link.url,
        intasend_ref: link.ref,
      });
      toast.success("Invoice created — payment link ready.");
      window.open(link.url, "_blank", "noopener");
      onChanged();
      setClientName("");
      setClientEmail("");
      setClientPhone("");
      setDescription("");
      setAmount("");
      setDueDate("");
      setInvoiceNo(newInvoiceNo());
    } catch (err) {
      toast.error(apiError(err));
      if (err instanceof UnauthorizedError) onChanged();
    } finally {
      setSaving(false);
    }
  };

  const handleMarkPaid = async (inv: Invoice) => {
    try {
      await rpc("update_invoice_status", { admin_key: adminKey(), iid: inv.id, nstatus: "paid" });
      toast.success(`${inv.invoice_no} marked as paid`);
      onChanged();
    } catch (err) {
      toast.error(apiError(err));
      if (err instanceof UnauthorizedError) onChanged();
    }
  };

  const handleDelete = async (inv: Invoice) => {
    if (!window.confirm(`Delete invoice ${inv.invoice_no} (${money(inv.amount, inv.currency)})?`)) return;
    try {
      await rpc("delete_invoice", { admin_key: adminKey(), iid: inv.id });
      toast.success("Invoice deleted");
      onChanged();
    } catch (err) {
      toast.error(apiError(err));
      if (err instanceof UnauthorizedError) onChanged();
    }
  };

  const whatsappHref = (inv: Invoice) => {
    const phone = inv.client_phone?.replace(/\D/g, "") ?? "";
    const text = `Hi ${inv.client_name}, here is your payment link for invoice ${inv.invoice_no} (${money(inv.amount, inv.currency)}): ${inv.payment_url}`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={<FileText className="h-4 w-4 text-[#1747d1]" />} label="Total invoices" value={invoices.length} />
        <StatCard icon={<Wallet className="h-4 w-4 text-green-600" />} label="Outstanding" value={invoices.filter((i) => i.status !== "paid").length} />
        <StatCard icon={<Check className="h-4 w-4 text-[#c8f169]" />} label="Paid" value={invoices.filter((i) => i.status === "paid").length} />
      </div>

      <Card className={intasendReady ? "" : "border-red-300"}>
        <CardHeader>
          <CardTitle>Create invoice</CardTitle>
          <CardDescription>
            Generates an IntaSend payment link the client can pay online — you’ll get the money straight into your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!intasendReady && (
            <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:bg-red-950">
              IntaSend not configured — add <code>VITE_INTASEND_PUBLISHABLE_KEY</code> (and optionally{" "}
              <code>VITE_INTASEND_CHECKOUT_URL</code> for sandbox) to <code>.env</code>.
            </p>
          )}
          <form onSubmit={handleCreate} className="grid gap-4">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="inv-client">Client name</Label>
                <Input id="inv-client" value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="Jane Wanjiku" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="inv-no">Invoice no.</Label>
                <Input id="inv-no" value={invoiceNo} onChange={(e) => setInvoiceNo(e.target.value)} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="inv-email">Client email (optional)</Label>
                <Input id="inv-email" type="email" value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} placeholder="jane@business.com" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="inv-phone">WhatsApp number (optional)</Label>
                <Input id="inv-phone" value={clientPhone} onChange={(e) => setClientPhone(e.target.value)} placeholder="+254 712 345 678" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="grid gap-2">
                  <Label htmlFor="inv-amount">Amount</Label>
                  <Input id="inv-amount" type="number" min="0" step="0.01" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="45000" required />
                </div>
                <div className="grid gap-2">
                  <Label>Currency</Label>
                  <Select value={currency} onValueChange={setCurrency}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CURRENCIES.map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="inv-due">Due date (optional)</Label>
                <Input id="inv-due" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
              </div>
              <div className="grid gap-2 sm:col-span-2">
                <Label htmlFor="inv-desc">What is this for?</Label>
                <Textarea id="inv-desc" value={description} onChange={(e) => setDescription(e.target.value)} rows={2} placeholder="Landing page for the new product launch…" />
              </div>
            </div>
            <Button type="submit" disabled={saving} className="w-full sm:w-auto">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
              Create invoice & open payment link
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Invoices</CardTitle>
          <CardDescription>{invoices.length} total</CardDescription>
        </CardHeader>
        <CardContent className="px-0 pb-2">
          {invoices.length === 0 ? (
            <EmptyState title="No invoices yet" hint="Create your first invoice above to generate a payment link." />
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Created</TableHead>
                    <TableHead>Invoice</TableHead>
                    <TableHead>Client</TableHead>
                    <TableHead>What for</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Due</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[220px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.map((inv) => (
                    <TableRow key={inv.id}>
                      <TableCell className="whitespace-nowrap text-muted-foreground">{fmtDate(inv.created_at)}</TableCell>
                      <TableCell className="whitespace-nowrap font-medium">{inv.invoice_no}</TableCell>
                      <TableCell>
                        <div className="font-medium">{inv.client_name}</div>
                        {inv.client_email && <div className="text-xs text-muted-foreground">{inv.client_email}</div>}
                      </TableCell>
                      <TableCell className="max-w-[180px] truncate text-muted-foreground" title={inv.description}>
                        {inv.description}
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-right font-medium">{money(inv.amount, inv.currency)}</TableCell>
                      <TableCell className="whitespace-nowrap text-muted-foreground">{fmtDate(inv.due_date)}</TableCell>
                      <TableCell>
                        <Badge variant={inv.status === "paid" ? "secondary" : "default"}>{inv.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          <Button variant="outline" size="sm" className="h-7 px-2 text-xs" onClick={() => window.open(inv.payment_url, "_blank", "noopener")}>
                            <ExternalLink className="h-3.5 w-3.5" /> Open
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-7 px-2 text-xs"
                            onClick={() => {
                              void navigator.clipboard.writeText(inv.payment_url);
                              toast.success("Payment link copied");
                            }}
                          >
                            <Copy className="h-3.5 w-3.5" /> Copy
                          </Button>
                          {inv.client_phone && (
                            <Button variant="outline" size="sm" className="h-7 px-2 text-xs" onClick={() => window.open(whatsappHref(inv), "_blank", "noopener")}>
                              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                            </Button>
                          )}
                          {inv.status !== "paid" && (
                            <Button variant="outline" size="sm" className="h-7 px-2 text-xs" onClick={() => void handleMarkPaid(inv)}>
                              <Check className="h-3.5 w-3.5" /> Paid
                            </Button>
                          )}
                          <Button variant="ghost" size="icon-sm" onClick={() => void handleDelete(inv)} aria-label="Delete invoice">
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

/* -------------------------------- Marketing -------------------------------- */

function MarketingPanel({ plans, onChanged }: { plans: Plan[]; onChanged: () => void }) {
  const [channel, setChannel] = useState<Channel>("youtube");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [cost, setCost] = useState("");
  const [startDate, setStartDate] = useState("");
  const [filter, setFilter] = useState<Channel | "all">("all");
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(
    () => (filter === "all" ? plans : plans.filter((p) => p.channel === filter)),
    [plans, filter]
  );

  const grouped = CHANNELS.map((ch) => ({
    ...ch,
    plans: filtered.filter((p) => p.channel === ch.value),
  })).filter((g) => g.plans.length > 0);

  const handleAdd = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const amt = Number(cost) || 0;
    if (!title.trim()) {
      toast.error("Give the plan a title.");
      return;
    }
    setSaving(true);
    try {
      await rpc("add_marketing_plan", {
        admin_key: adminKey(),
        channel,
        title: title.trim(),
        description: description.trim(),
        cost: amt,
        start_date: startDate || null,
      });
      toast.success(`Plan added under ${CHANNELS.find((c) => c.value === channel)?.label}`);
      onChanged();
      setTitle("");
      setDescription("");
      setCost("");
      setStartDate("");
    } catch (err) {
      toast.error(apiError(err));
      if (err instanceof UnauthorizedError) onChanged();
    } finally {
      setSaving(false);
    }
  };

  const handleStatus = async (plan: Plan, status: PlanStatus) => {
    if (status === plan.status) return;
    try {
      await rpc("update_marketing_status", { admin_key: adminKey(), pid: plan.id, nstatus: status });
      onChanged();
    } catch (err) {
      toast.error(apiError(err));
      if (err instanceof UnauthorizedError) onChanged();
    }
  };

  const handleDelete = async (plan: Plan) => {
    if (!window.confirm(`Delete plan "${plan.title}"?`)) return;
    try {
      await rpc("delete_marketing_plan", { admin_key: adminKey(), pid: plan.id });
      toast.success("Plan deleted");
      onChanged();
    } catch (err) {
      toast.error(apiError(err));
      if (err instanceof UnauthorizedError) onChanged();
    }
  };

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-semibold tracking-tight">Content plan</h2>
          <p className="text-sm text-[#171717]/55">Track paid promotions across your social channels.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("all")}
          >
            All <span className="ml-1 text-xs opacity-60">{plans.length}</span>
          </Button>
          {CHANNELS.map((ch) => (
            <Button
              key={ch.value}
              variant={filter === ch.value ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(ch.value)}
            >
              {ch.label}
              <span className="ml-1 text-xs opacity-60">{plans.filter((p) => p.channel === ch.value).length}</span>
            </Button>
          ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add a plan</CardTitle>
          <CardDescription>Promo idea, proposed spend, and when it runs</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAdd} className="grid gap-4">
            <div className="grid gap-5 sm:grid-cols-[200px_1fr]">
              <div className="grid gap-2">
                <Label>Channel</Label>
                <Select value={channel} onValueChange={(v) => setChannel(v as Channel)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CHANNELS.map((ch) => (
                      <SelectItem key={ch.value} value={ch.value}>{ch.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="plan-title">Title</Label>
                <Input id="plan-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. 30-second launch teaser" required />
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              <div className="grid gap-2">
                <Label htmlFor="plan-cost">Estimated cost</Label>
                <Input id="plan-cost" type="number" min="0" step="0.01" inputMode="decimal" value={cost} onChange={(e) => setCost(e.target.value)} placeholder="0" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="plan-date">Start date</Label>
                <Input id="plan-date" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
              </div>
              <div className="grid gap-2">
                <Label>Status</Label>
                <div className="flex h-9 items-center text-sm text-muted-foreground">Set after adding</div>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="plan-desc">Notes</Label>
              <Textarea id="plan-desc" value={description} onChange={(e) => setDescription(e.target.value)} rows={2} placeholder="Calls-to-action, hooks, deliverables…" />
            </div>
            <Button type="submit" disabled={saving} className="w-full sm:w-auto">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Megaphone className="h-4 w-4" />}
              Add plan
            </Button>
          </form>
        </CardContent>
      </Card>

      {plans.length === 0 ? (
        <EmptyState title="No marketing plans yet" hint="Add your first promo idea above and track it per channel." />
      ) : filtered.length === 0 ? (
        <EmptyState title="Nothing on this channel" hint="Try another channel or clear the filter." />
      ) : (
        grouped.map((group) => (
          <div key={group.value} className="grid gap-3">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold capitalize">{group.label}</h3>
              <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#171717]/50">{group.plans.length}</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.plans.map((plan) => (
                <Card key={plan.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-base leading-6">{plan.title}</CardTitle>
                      <Select value={plan.status} onValueChange={(v) => void handleStatus(plan, v as PlanStatus)}>
                        <SelectTrigger className="h-7 w-[110px] gap-1 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="planned">Planned</SelectItem>
                          <SelectItem value="running">Running</SelectItem>
                          <SelectItem value="done">Done</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <CardDescription className="first-letter:normal-case">{plan.status}</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-3">
                    {plan.description && (
                      <p className="text-xs leading-5 text-[#171717]/60">{plan.description}</p>
                    )}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#171717]/55">
                      <span className="font-semibold text-[#171717]">{money(plan.cost, "KES")}</span>
                      {plan.start_date && (
                        <span className="inline-flex items-center gap-1">
                          <CalendarDays className="h-3.5 w-3.5" /> {fmtDate(plan.start_date)}
                        </span>
                      )}
                    </div>
                    <div className="flex justify-end">
                      <Button variant="ghost" size="icon-sm" onClick={() => void handleDelete(plan)} aria-label="Delete plan" className="h-7 w-7">
                        <Trash2 className="h-3.5 w-3.5 text-red-600" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
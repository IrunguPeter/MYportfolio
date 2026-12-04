import { useState } from "react";
import { ArrowUpRight, Check, Loader2, MessageCircle } from "lucide-react";
import { submitEnquiry } from "../../lib/api";
import {
  budgetRanges,
  enquiryWhatsAppUrl,
  projectTypes,
  WHATSAPP_URL,
} from "../../lib/site-content";

interface Fields {
  name: string;
  email: string;
  project: string;
  budget: string;
  message: string;
  launch: string;
}

const emptyFields: Fields = {
  name: "",
  email: "",
  project: projectTypes[0],
  budget: budgetRanges[4],
  message: "",
  launch: "",
};

export default function JobCardForm({
  variant = "full",
  idPrefix = "job",
}: {
  variant?: "quick" | "full";
  idPrefix?: string;
}) {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<Fields>(emptyFields);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const fields: Fields = {
      name: field("name"),
      email: field("email"),
      project: field("project"),
      budget: variant === "quick" ? "Not sure yet — let’s talk" : field("budget"),
      message:
        field("message") ||
        (variant === "quick"
          ? "Quick job card from the shopfront. Budget to be confirmed."
          : "No extra details provided."),
      launch: variant === "quick" ? "" : field("launch"),
    };

    setError(null);
    setSubmitting(true);
    try {
      await submitEnquiry({
        name: fields.name,
        email: fields.email,
        project_type: fields.project,
        budget: fields.budget,
        message: fields.launch
          ? `${fields.message}\nDesired launch: ${fields.launch}`
          : fields.message,
      });
      setSubmitted(fields);
      setSent(true);
      form.reset();
    } catch (caught) {
      console.error("Enquiry failed:", caught);
      setError(caught instanceof Error ? caught.message : "Could not send the job card. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setSent(false);
    setError(null);
    setSubmitted(emptyFields);
  };

  if (sent) {
    return (
      <div aria-live="polite" className={variant === "quick" ? "" : "flex min-h-[430px] flex-col justify-center py-8"}>
        <div className={variant === "quick" ? "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between" : "text-center"}>
          <div className={variant === "quick" ? "flex items-center gap-4" : "flex flex-col items-center"}>
            <span className="grid h-12 w-12 shrink-0 place-items-center border-2 border-ink bg-marigold text-ink">
              <Check className="h-6 w-6" strokeWidth={2.5} />
            </span>
            <div className={variant === "quick" ? "" : "mt-5"}>
              <h3 className={`font-shop font-extrabold uppercase tracking-[-0.02em] ${variant === "quick" ? "mt-1 text-2xl" : "mt-2 text-4xl"}`}>
                Your job card is in.
              </h3>
              <p className={`text-sm leading-6 text-ink/60 ${variant === "quick" ? "mt-1" : "mx-auto mt-3 max-w-[320px]"}`}>
                We’ll reply within 24 hours with a clear next step. Need it sooner? WhatsApp is fastest.
              </p>
            </div>
          </div>

          <div className={`flex flex-wrap gap-2 ${variant === "quick" ? "shrink-0" : "mt-7 justify-center"}`}>
            <a
              href={enquiryWhatsAppUrl(submitted)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ink"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp now
            </a>
            <button type="button" onClick={reset} className="btn btn-outline border-ink/30 px-4">
              Another card
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "quick") {
    return (
      <form onSubmit={handleSubmit} className="grid gap-3 lg:grid-cols-[1fr_1.05fr_1.25fr_auto] lg:items-end">
        <label className="field-label" htmlFor={`${idPrefix}-name`}>
          Your name
          <input
            id={`${idPrefix}-name`}
            required
            name="name"
            autoComplete="name"
            placeholder="Jane Wanjiku"
            className="field-input"
          />
        </label>
        <label className="field-label" htmlFor={`${idPrefix}-email`}>
          Email or WhatsApp
          <input
            id={`${idPrefix}-email`}
            required
            name="email"
            autoComplete="email"
            placeholder="jane@business.com"
            className="field-input"
          />
        </label>
        <label className="field-label" htmlFor={`${idPrefix}-project`}>
          What do you need?
          <select id={`${idPrefix}-project`} required name="project" className="field-input" defaultValue={projectTypes[0]}>
            {projectTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
        <button type="submit" disabled={submitting} className="btn btn-tag h-[42px] whitespace-nowrap disabled:opacity-60">
          {submitting ? (
            <>
              Sending <Loader2 className="h-4 w-4 animate-spin" />
            </>
          ) : (
            <>
              Open a job card <ArrowUpRight className="h-4 w-4" />
            </>
          )}
        </button>

        {error && (
          <div
            role="alert"
            className="border-2 border-coral bg-coral/10 px-3 py-2 text-xs leading-5 text-ink lg:col-span-4"
          >
            {error}{" "}
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="font-bold underline underline-offset-2">
              WhatsApp us instead
            </a>
          </div>
        )}

        <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink/45 lg:col-span-4">
          No commitment · We reply within 24 hours · Your details stay with us
        </p>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="field-label" htmlFor={`${idPrefix}-name`}>
        Your name
        <input
          id={`${idPrefix}-name`}
          required
          name="name"
          autoComplete="name"
          placeholder="Jane Wanjiku"
          className="field-input"
        />
      </label>
      <label className="field-label" htmlFor={`${idPrefix}-email`}>
        Email or WhatsApp
        <input
          id={`${idPrefix}-email`}
          required
          name="email"
          autoComplete="email"
          placeholder="jane@business.com or 0791…"
          className="field-input"
        />
      </label>
      <label className="field-label" htmlFor={`${idPrefix}-project`}>
        What do you need?
        <select id={`${idPrefix}-project`} required name="project" className="field-input" defaultValue={projectTypes[0]}>
          {projectTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </label>
      <label className="field-label" htmlFor={`${idPrefix}-budget`}>
        Budget range
        <select id={`${idPrefix}-budget`} required name="budget" className="field-input" defaultValue={budgetRanges[1]}>
          {budgetRanges.map((range) => (
            <option key={range}>{range}</option>
          ))}
        </select>
      </label>
      <label className="field-label sm:col-span-2" htmlFor={`${idPrefix}-message`}>
        Anything else? <span className="font-sans text-[10px] normal-case tracking-normal text-ink/40">(optional)</span>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={3}
          placeholder="A sentence about your business and when you’d like to open…"
          className="field-input resize-none"
        />
      </label>
      <label className="field-label sm:col-span-2" htmlFor={`${idPrefix}-launch`}>
        Desired launch date <span className="font-sans text-[10px] normal-case tracking-normal text-ink/40">(optional)</span>
        <input
          id={`${idPrefix}-launch`}
          name="launch"
          type="date"
          className="field-input"
        />
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="btn btn-tag mt-1 w-full py-3 sm:col-span-2 disabled:opacity-60"
      >
        {submitting ? (
          <>
            Sending your card <Loader2 className="h-4 w-4 animate-spin" />
          </>
        ) : (
          <>
            Open my job card <ArrowUpRight className="h-4 w-4" />
          </>
        )}
      </button>

      {error && (
        <div
          role="alert"
          className="border-2 border-coral bg-coral/10 px-3 py-2 text-xs leading-5 text-ink sm:col-span-2"
        >
          {error}{" "}
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="font-bold underline underline-offset-2">
            WhatsApp us instead
          </a>
        </div>
      )}

      <p className="text-center font-mono text-[9px] uppercase leading-4 tracking-[0.1em] text-ink/45 sm:col-span-2">
        No commitment · Honest pricing · Response within 24 hours
      </p>
    </form>
  );
}

export const WHATSAPP_NUMBER = "254791555419";
export const PHONE_DISPLAY = "+254 791 555 419";
export const EMAIL = "irungupeter204@gmail.com";

const WHATSAPP_MESSAGE =
  "Hi DevStudio — I’d like a website for my business. Can we talk?";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function enquiryWhatsAppUrl(fields: {
  name: string;
  email: string;
  project: string;
  budget: string;
  message: string;
  launch?: string;
}): string {
  const text = [
    "Hi DevStudio — I’d like to open a job card.",
    `Name: ${fields.name}`,
    `Email or WhatsApp: ${fields.email}`,
    `What I need: ${fields.project}`,
    `Budget: ${fields.budget}`,
    fields.launch ? `Desired launch: ${fields.launch}` : "",
    `Details: ${fields.message || "No extra details provided."}`,
  ]
    .filter(Boolean)
    .join("\n");

  return whatsappLink(text);
}

export const projectTypes = [
  "Launch Lite (one-page site)",
  "Launch a new website",
  "Sell online / add M-Pesa",
  "Build a custom web app",
  "Not sure yet — let’s talk",
];

export const budgetRanges = [
  "Under KSh 20,000",
  "KSh 20,000 – 70,000",
  "KSh 70,000 – 100,000",
  "KSh 100,000+",
  "Not sure yet — let’s talk",
];

export type PackageId = "launch" | "sell" | "scale";

export interface Package {
  id: PackageId;
  name: string;
  fit: string;
  price: string;
  summary: string;
  includes: string[];
  tone: "paper" | "green" | "marigold";
  waText: string;
}

export const launchLite = {
  name: "Launch Lite",
  price: "18,000",
  summary:
    "One focused page for freelancers and small offers — enough to look credible, take WhatsApp enquiries, and upgrade later.",
  includes: [
    "One focused page",
    "Mobile-first design",
    "WhatsApp and contact CTA",
    "Basic SEO and share preview",
    "5–7 day turnaround",
    "Credit toward Launch if you upgrade within 60 days",
  ],
  waText: "Hi DevStudio — I’m interested in Launch Lite (from KSh 18,000).",
};

export const packages: Package[] = [
  {
    id: "launch",
    name: "Launch",
    fit: "For a credible first home",
    price: "25,000",
    summary:
      "A polished online home for your personal brand, service, or small business. Clear enough to earn trust, simple enough to launch fast.",
    includes: [
      "Up to 5 pages",
      "Mobile-first design",
      "WhatsApp and contact forms",
      "Basic SEO setup",
      "Domain connection",
      "Launch support and handover",
    ],
    tone: "paper",
    waText: "Hi DevStudio — I’m interested in the Launch package (from KSh 25,000).",
  },
  {
    id: "sell",
    name: "Sell",
    fit: "For shops ready to take orders",
    price: "70,000",
    summary:
      "A storefront that helps customers browse, pay, book, and come back. Built for the way people actually buy on a phone.",
    includes: [
      "Everything in Launch",
      "Product or service catalogue",
      "M-Pesa payment setup",
      "Order or booking flow",
      "Launch training and support",
    ],
    tone: "green",
    waText: "Hi DevStudio — I’m interested in the Sell package (from KSh 70,000).",
  },
  {
    id: "scale",
    name: "Scale",
    fit: "For a bigger operation",
    price: "100,000",
    summary:
      "Custom digital tools for the way your team already works — dashboards, portals, POS, and integrations without the enterprise theatre.",
    includes: [
      "Custom functionality",
      "Dashboards or POS",
      "Memberships or portals",
      "API integrations",
      "Tailored delivery plan",
    ],
    tone: "marigold",
    waText: "Hi DevStudio — I’m interested in the Scale package (from KSh 100,000).",
  },
];

export interface WorkItem {
  id: string;
  label: string;
  name: string;
  title: string;
  challenge: string;
  move: string;
  result: string;
  preview: "wellness" | "commerce" | "advisory";
}

export const work: WorkItem[] = [
  {
    id: "nia",
    label: "Concept · Wellness",
    name: "Nia Studio",
    title: "A booking site for a Nairobi wellness brand",
    challenge: "Services lived on Instagram. Booking meant sending a DM and hoping.",
    move: "One clear offer, a service menu, and a WhatsApp booking path that works on a phone.",
    result: "A visitor can understand the offer and request a session in one tap.",
    preview: "wellness",
  },
  {
    id: "thread",
    label: "Concept · Commerce",
    name: "Thread & Form",
    title: "A catalogue storefront for a clothing label",
    challenge: "The products looked good in photos, but buying meant sliding into DMs.",
    move: "A product grid, useful sizing, and a checkout flow ready for M-Pesa.",
    result: "A small shop that feels open after hours, not buried in captions.",
    preview: "commerce",
  },
  {
    id: "kito",
    label: "Concept · Advisory",
    name: "Kito Advisory",
    title: "A credibility site for an independent consultant",
    challenge: "Strong referrals, but nowhere credible to send them.",
    move: "A proof-led one-scroll story, a clear engagement menu, and one contact action.",
    result: "A practice that looks as sharp as the work behind it.",
    preview: "advisory",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Tell us what you sell",
    body: "Send a short brief or a WhatsApp. We ask only what changes the scope.",
  },
  {
    number: "02",
    title: "Get a fixed quote",
    body: "You get the scope, price, and timeline in writing before any deposit.",
  },
  {
    number: "03",
    title: "We build the shopfront",
    body: "Design, build, and review. You see progress before the final handover.",
  },
  {
    number: "04",
    title: "You open",
    body: "We launch, hand over the keys, and stay reachable after the doors open.",
  },
];

export const included = [
  "Design and development",
  "Mobile-first layout",
  "Domain connection",
  "Basic SEO setup",
  "Contact or booking form",
  "WhatsApp-first contact",
  "Launch support and handover",
];

export const faqs = [
  {
    question: "How long does a website take?",
    answer:
      "Most Launch websites are ready in 7–14 days. Stores and custom builds get a clear timeline after a short discovery chat.",
  },
  {
    question: "How much do I need to start?",
    answer:
      "Launch Lite starts from KSh 18,000, Launch from KSh 25,000, Sell from KSh 70,000, and Scale from KSh 100,000. We confirm scope, price, and deposit before work begins — no surprise extras.",
  },
  {
    question: "What’s the difference between Lite and Launch?",
    answer:
      "Lite is one sharp page — best if you need to look credible and take WhatsApp enquiries fast. Launch gives you up to 5 pages and more room to tell the full story. Upgrade from Lite to Launch within 60 days and we’ll credit what you paid.",
  },
  {
    question: "Do I need content and photos ready?",
    answer:
      "Helpful, but not required. Bring what you have. We can structure pages, write clear copy, and use strong placeholders until your assets are ready.",
  },
  {
    question: "Can you set up M-Pesa?",
    answer:
      "Yes. M-Pesa checkout is part of the Sell package and can be quoted into a Launch project where it makes sense.",
  },
  {
    question: "Do you work outside Kenya?",
    answer:
      "Yes. We’re Nairobi-based and work with clients anywhere. Pricing is available in KSh or USD.",
  },
];

export const demoNote =
  "Concept projects, clearly labelled. They show the thinking; live client work replaces them as it ships.";

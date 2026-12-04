import type { ReactNode } from "react";

export function WindowFrame({
  children,
  url,
  className = "",
}: {
  children: ReactNode;
  url: string;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden border-2 border-ink bg-paper shadow-[6px_6px_0_var(--color-ink)] ${className}`}>
      <div className="flex items-center gap-2 border-b-2 border-ink bg-sand px-3 py-2">
        <span className="flex gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-ink/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-ink/40" />
          <span className="h-1.5 w-1.5 rounded-full bg-ink/25" />
        </span>
        <span className="mx-auto max-w-full truncate font-mono text-[9px] uppercase tracking-[0.12em] text-ink/70">
          {url}
        </span>
        <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/35" aria-hidden="true">
          Concept
        </span>
      </div>
      <div className="relative h-full w-full">{children}</div>
    </div>
  );
}

export function WellnessMock() {
  return (
    <div aria-hidden="true" className="mock relative flex h-full w-full flex-col overflow-hidden bg-[#f5ecd8] text-[#0e3b2d]">
      <div className="flex items-center justify-between px-[5cqw] py-[3.4cqw]">
        <span className="font-shop text-[3.4cqw] font-extrabold tracking-[-0.03em]">NIA</span>
        <div className="flex gap-[3cqw] font-mono text-[1.5cqw] uppercase tracking-[0.1em]">
          <span>Sessions</span>
          <span>About</span>
          <span className="border-b border-current pb-[0.2cqw]">Book</span>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-[1.18fr_0.82fr] gap-[3cqw] px-[5cqw] pb-[2cqw]">
        <div className="flex flex-col justify-center">
          <p className="font-mono text-[1.35cqw] uppercase tracking-[0.2em] opacity-55">Nairobi wellness studio</p>
          <p className="mt-[2cqw] font-shop text-[9.2cqw] font-extrabold uppercase leading-[0.82] tracking-[-0.04em]">
            Move well.
            <br />
            Live well.
          </p>
          <p className="mt-[2.2cqw] max-w-[33cqw] text-[1.8cqw] leading-[1.5] opacity-70">
            Private sessions and small group classes for people who want to feel at home in their body.
          </p>
          <span className="mt-[2.8cqw] inline-flex w-fit items-center gap-[1cqw] border-2 border-[#14201a] bg-[#f2a62a] px-[2.4cqw] py-[1.1cqw] font-mono text-[1.35cqw] font-bold uppercase tracking-[0.07em] text-[#14201a]">
            Book a session →
          </span>
        </div>

        <div className="relative">
          <div className="absolute inset-x-[1cqw] bottom-0 top-[1cqw] overflow-hidden rounded-t-full bg-[#0e3b2d]">
            <div className="absolute left-1/2 top-[16%] h-[30%] w-[54%] -translate-x-1/2 rounded-full bg-[#f2a62a]" />
            <div className="absolute inset-x-[16%] bottom-[8%] h-[30%] rounded-t-full border-[0.5cqw] border-[#f5ecd8]/45" />
            <span className="absolute bottom-[8%] left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[1.25cqw] uppercase tracking-[0.16em] text-[#f5ecd8]/80">
              Breathe · Move · Rest
            </span>
          </div>
        </div>
      </div>

      <div className="mx-[5cqw] mb-[3.4cqw] mt-auto grid grid-cols-3 gap-[2cqw] border-t-2 border-current/20 pt-[2cqw] font-mono text-[1.3cqw] uppercase tracking-[0.08em]">
        <span>Private · 60 min</span>
        <span>Group · 45 min</span>
        <span>Breathwork</span>
      </div>
    </div>
  );
}

const products = [
  {
    name: "Field shirt",
    tag: "Linen · Sand",
    bg: "#cbb78d",
    fg: "#1b1b18",
    art: (
      <path d="M12 8 18 5h4l6 3 6 10-6 3-1 23H13L12 21 6 18Z" fill="currentColor" />
    ),
  },
  {
    name: "Wide trouser",
    tag: "Cotton · Olive",
    bg: "#3e5540",
    fg: "#f7f0e1",
    art: <path d="M12 6h16l3 38h-8l-3-20-3 20H9Z" fill="currentColor" />,
  },
  {
    name: "Everyday tote",
    tag: "Canvas · Rust",
    bg: "#a9472a",
    fg: "#f7f0e1",
    art: (
      <>
        <rect x="9" y="16" width="22" height="26" fill="currentColor" />
        <path d="M14 16v-4a6 6 0 0 1 12 0v4" fill="none" stroke="currentColor" strokeWidth="2" />
      </>
    ),
  },
  {
    name: "Linen cap",
    tag: "One size · Ink",
    bg: "#1b1b18",
    fg: "#f7f0e1",
    art: (
      <>
        <path d="M8 30a12 12 0 0 1 24 0H8Z" fill="currentColor" />
        <path d="M30 30h7a4 4 0 0 1 0 4h-7Z" fill="currentColor" />
      </>
    ),
  },
];

export function CommerceMock() {
  return (
    <div aria-hidden="true" className="mock relative flex h-full w-full flex-col overflow-hidden bg-[#f7f0e1] text-[#1b1b18]">
      <div className="flex items-center justify-between border-b border-[#1b1b18]/20 px-[4cqw] py-[2.8cqw]">
        <span className="font-shop text-[2.6cqw] font-extrabold uppercase tracking-[-0.02em]">Thread &amp; Form</span>
        <div className="flex gap-[2.8cqw] font-mono text-[1.35cqw] uppercase tracking-[0.1em]">
          <span>Shop</span>
          <span>Journal</span>
          <span className="border-b border-current pb-[0.2cqw]">Bag (2)</span>
        </div>
      </div>

      <div className="grid grid-cols-[1.2fr_0.8fr] items-end gap-[3cqw] px-[4cqw] py-[3cqw]">
        <p className="font-shop text-[7.6cqw] font-extrabold uppercase leading-[0.84] tracking-[-0.04em]">
          Cloth for
          <br />
          the long run.
        </p>
        <div className="pb-[0.6cqw]">
          <p className="text-[1.65cqw] leading-[1.45] opacity-65">
            Small-run garments cut for everyday wear. Made to be repaired, not replaced.
          </p>
          <span className="mt-[1.4cqw] inline-block border-b-2 border-[#1b1b18] pb-[0.3cqw] font-mono text-[1.3cqw] font-bold uppercase tracking-[0.08em]">
            Shop the drop →
          </span>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-4 gap-[1.4cqw] px-[4cqw] pb-[4cqw]">
        {products.map((product, index) => (
          <div key={product.name} className="relative overflow-hidden" style={{ backgroundColor: product.bg }}>
            <span className="absolute left-[1.2cqw] top-[1.2cqw] z-10 font-mono text-[1.1cqw] uppercase tracking-[0.1em] opacity-75">
              0{index + 1}
            </span>
            <svg
              viewBox="0 0 40 50"
              className="absolute inset-x-[12%] top-[18%] h-[48%] w-[76%]"
              style={{ color: product.fg }}
              fill="none"
            >
              {product.art}
            </svg>
            <div className="absolute inset-x-[1.2cqw] bottom-[1.2cqw]" style={{ color: product.fg }}>
              <p className="font-mono text-[1.15cqw] font-bold uppercase tracking-[0.06em]">
                {product.name}
              </p>
              <p className="font-mono text-[0.95cqw] uppercase tracking-[0.04em] opacity-75">{product.tag}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdvisoryMock() {
  return (
    <div aria-hidden="true" className="mock relative flex h-full w-full flex-col overflow-hidden bg-[#0b1f18] text-[#f3ebd8]">
      <div className="flex items-center justify-between border-b border-[#f3ebd8]/15 px-[4.5cqw] py-[3cqw]">
        <span className="font-shop text-[2.5cqw] font-extrabold uppercase tracking-[0.02em]">Kito</span>
        <div className="flex gap-[2.7cqw] font-mono text-[1.3cqw] uppercase tracking-[0.1em] text-[#f3ebd8]/65">
          <span>Advisory</span>
          <span>Engagements</span>
          <span className="text-[#f2a62a]">Contact</span>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-[1.15fr_0.85fr] gap-[3.4cqw] px-[4.5cqw] py-[3.4cqw]">
        <div className="flex flex-col justify-center">
          <p className="font-mono text-[1.3cqw] uppercase tracking-[0.2em] text-[#f2a62a]">Independent advisory</p>
          <p className="mt-[1.8cqw] font-shop text-[7.4cqw] font-extrabold uppercase leading-[0.86] tracking-[-0.035em]">
            Clear thinking for growing businesses.
          </p>
          <p className="mt-[2cqw] max-w-[35cqw] text-[1.65cqw] leading-[1.5] text-[#f3ebd8]/65">
            Practical counsel for founders and family businesses making their next big decision.
          </p>
          <span className="mt-[2.4cqw] inline-flex w-fit items-center gap-[0.8cqw] border border-[#f3ebd8]/50 px-[2.2cqw] py-[1cqw] font-mono text-[1.25cqw] font-bold uppercase tracking-[0.08em] text-[#f3ebd8]">
            Start a conversation →
          </span>
        </div>

        <div className="flex flex-col justify-center border border-[#f3ebd8]/20 p-[2.2cqw]">
          <p className="font-mono text-[1.15cqw] uppercase tracking-[0.16em] text-[#f3ebd8]/50">How we work</p>
          {[
            ["01", "Diagnose"],
            ["02", "Decide"],
            ["03", "Deliver"],
          ].map(([number, label]) => (
            <div key={label} className="mt-[1.8cqw] flex items-baseline gap-[1.4cqw] border-t border-[#f3ebd8]/15 pt-[1.3cqw]">
              <span className="font-mono text-[1.15cqw] text-[#f2a62a]">{number}</span>
              <span className="font-shop text-[2.3cqw] font-bold uppercase tracking-[0.01em]">{label}</span>
              <span className="ml-auto h-[0.35cqw] w-[5cqw] rounded-full bg-[#f3ebd8]/25" />
            </div>
          ))}
          <div className="mt-[3cqw] flex items-center gap-[1cqw]">
            <span className="h-[1.2cqw] w-[1.2cqw] rounded-full bg-[#f2a62a]" />
            <span className="font-mono text-[1.1cqw] uppercase tracking-[0.1em] text-[#f3ebd8]/55">
              Nairobi · Remote
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectMock({ preview }: { preview: "wellness" | "commerce" | "advisory" }) {
  if (preview === "wellness") return <WellnessMock />;
  if (preview === "commerce") return <CommerceMock />;
  return <AdvisoryMock />;
}

import Link from "next/link";
import LanyardNav, { LanyardLogo } from "@/components/lanyard/LanyardNav";
import AudienceToggle from "@/components/lanyard/AudienceToggle";
import HoursCalculator from "@/components/lanyard/HoursCalculator";

const ticker = ["Proposals", "E-sign", "Run-of-show", "Deposits", "Vendor vault", "Sponsor decks", "Approvals", "Guest lists", "Recaps", "Rebooks"];

const chaos = [
  { label: "WhatsApp: ‘is the DJ confirmed??’", rot: "-rotate-3", c: "bg-[#25d366]" },
  { label: "final_FINAL_v7_runofshow.xlsx", rot: "rotate-2", c: "bg-volt" },
  { label: "Re: Re: Fwd: Re: invoice", rot: "-rotate-1", c: "bg-flare" },
  { label: "47 Drive folders", rot: "rotate-3", c: "bg-pink" },
  { label: "‘Can you resend the deck?’", rot: "-rotate-2", c: "bg-chalk" },
  { label: "Docusign reminder #4", rot: "rotate-1", c: "bg-lime" },
];

const features = [
  {
    tag: "Client hub",
    title: "A backstage pass for every client",
    body: "One branded link holds the whole event: timeline, files, approvals, payments and chat. Clients log in with a magic link. No passwords and no ‘where’s that email’.",
    span: "md:col-span-2",
    color: "bg-lime text-ink",
  },
  {
    tag: "Proposals",
    title: "Pitch → sign → paid",
    body: "Drag-and-drop proposals with packages and add-ons. E-sign and deposit in the same click.",
    span: "",
    color: "bg-ink-2",
  },
  {
    tag: "Run-of-show",
    title: "A live run-of-show",
    body: "Minute-by-minute cues your client, crew and talent all see update in real time on show day.",
    span: "",
    color: "bg-pink text-ink",
  },
  {
    tag: "Payments",
    title: "Invoices that actually get paid",
    body: "Deposit schedules, auto-reminders, card or bank transfer. Synced to QuickBooks and Xero.",
    span: "",
    color: "bg-ink-2",
  },
  {
    tag: "Vendor vault",
    title: "Every vendor in one place",
    body: "COIs, floor plans, load-in sheets and contracts, each with an expiry date and a nudge before it runs out.",
    span: "",
    color: "bg-volt text-ink",
  },
  {
    tag: "Intake",
    title: "Briefs clients finish",
    body: "Branded intake forms for budget, vibe, headcount and dietary needs. Answers land straight in the project.",
    span: "",
    color: "bg-ink-2",
  },
  {
    tag: "Recap",
    title: "The afterparty report",
    body: "Auto-built post-event recaps with photos, attendance, leads and spend vs budget, plus a one-tap ‘rebook for next year’.",
    span: "md:col-span-2",
    color: "bg-flare text-ink",
  },
];

const setlist = [
  ["01", "Brief", "Client fills your branded intake form. The project spins up on its own."],
  ["02", "Pitch", "Send a proposal with tiered packages. They pick, sign and pay the deposit."],
  ["03", "Build", "Tasks, vendors, approvals and files in one shared timeline."],
  ["04", "Show day", "Live run-of-show on everyone's phone, with cues, contacts and changes."],
  ["05", "Recap", "The report sends itself. Final invoice goes out. Rebook link included."],
];

// Things every event person has heard. Not testimonials: the problems Lanyard exists to kill.
const overheard = [
  { q: "Who has the final final floor plan?", c: "bg-lime", r: "-rotate-2" },
  { q: "Can you resend the deck? I can't find the email.", c: "bg-pink", r: "rotate-1" },
  { q: "Finance wants to know what we got for the sponsorship.", c: "bg-volt", r: "-rotate-1" },
  { q: "The caterer says their insurance expired yesterday?", c: "bg-flare", r: "rotate-2" },
  { q: "Quick one. Can we add 80 guests?", c: "bg-chalk", r: "-rotate-1" },
  { q: "Did the client ever sign the contract??", c: "bg-lime", r: "rotate-1" },
];

const tiers = [
  {
    name: "Backstage",
    price: "$0",
    per: "forever",
    blurb: "For the solo producer side-hustling their first clients.",
    perks: ["3 active client hubs", "Proposals + e-sign", "Invoices (2.9% card fee)", "Lanyard branding"],
    cta: "Start free",
    hot: false,
  },
  {
    name: "Headliner",
    price: "$39",
    per: "/mo",
    blurb: "For freelancers and boutique agencies running the show.",
    perks: ["Unlimited client hubs", "Full white-label + custom domain", "Live run-of-show", "Vendor vault + reminders", "Recaps + rebook links"],
    cta: "Get your pass",
    hot: true,
  },
  {
    name: "Festival",
    price: "$99",
    per: "/mo",
    blurb: "For in-house teams and agencies with crews.",
    perks: ["Everything in Headliner", "10 team seats", "Sponsor & stakeholder portals", "CRM + Slack sync", "Priority support from real event people"],
    cta: "Talk to us",
    hot: false,
  },
];

function Ticker({ reverse = false, className = "" }: { reverse?: boolean; className?: string }) {
  const items = [...ticker, ...ticker];
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className={`marquee ${reverse ? "marquee-reverse" : ""}`}>
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-6 px-6 font-display text-2xl whitespace-nowrap uppercase sm:text-3xl">
            {t} <span aria-hidden>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function HeroBadge() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      {/* strap */}
      <div className="strap mx-auto h-40 w-10 rounded-b-sm" />
      <div className="mx-auto -mt-1 h-6 w-14 rounded-md border-4 border-chalk/80 bg-transparent" />
      <div className="swing -mt-2">
        <div className="mx-auto rounded-3xl border border-white/15 bg-chalk p-5 text-ink shadow-[0_30px_80px_-20px_rgba(212,255,58,0.35)]">
          <div className="punch-hole mx-auto mb-4 h-2.5 w-16 rounded-full" />
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-ink px-3 py-1 font-mono text-[10px] font-bold tracking-widest text-lime uppercase">
              All access
            </span>
            <span className="font-mono text-[10px] text-ink/60">#0427</span>
          </div>
          <p className="mt-4 font-display text-4xl leading-none uppercase">Nova × Summer Launch</p>
          <p className="mt-1 font-mono text-xs text-ink/60">Jun 27 · Pier 17, NYC · 400 guests</p>
          <div className="mt-5 space-y-2.5">
            {[
              ["Proposal", "Signed", "bg-lime"],
              ["Deposit", "Paid · $12,400", "bg-lime"],
              ["Run-of-show", "v3 · 2 edits", "bg-pink"],
              ["Catering COI", "Expires in 4d", "bg-flare"],
            ].map(([k, v, c]) => (
              <div key={k} className="flex items-center justify-between rounded-xl bg-ink/5 px-3 py-2 text-sm">
                <span className="font-semibold">{k}</span>
                <span className={`rounded-full ${c} px-2 py-0.5 font-mono text-[10px] font-bold`}>{v}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-end justify-between border-t border-dashed border-ink/20 pt-4">
            <div className="flex gap-[3px]" aria-hidden>
              {Array.from({ length: 22 }).map((_, i) => (
                <span key={i} className="block bg-ink" style={{ width: i % 3 === 0 ? 3 : 1.5, height: 28 }} />
              ))}
            </div>
            <span className="font-display text-xl uppercase">Lanyard</span>
          </div>
        </div>
      </div>
      {/* stickers */}
      <span className="sticker absolute top-48 -left-4 -rotate-12 rounded-full bg-pink px-4 py-2 font-mono text-xs font-bold text-ink uppercase sm:-left-12">
        No more reply-all
      </span>
      <span className="sticker absolute -right-2 -bottom-6 rotate-6 rounded-lg bg-volt px-3 py-2 font-mono text-xs font-bold text-ink uppercase sm:-right-10">
        Deposit landed ✓
      </span>
    </div>
  );
}

export default function LanyardHome() {
  return (
    <>
      <LanyardNav />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-pink/20 blur-[120px]" />
        <div className="pointer-events-none absolute top-20 right-0 h-[400px] w-[400px] rounded-full bg-lime/10 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-5 pt-12 pb-20 lg:grid-cols-[1.25fr_1fr] lg:pt-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-lime/40 px-4 py-1.5 font-mono text-[11px] tracking-widest text-lime uppercase">
              <span className="pulse-dot h-2 w-2 rounded-full bg-lime" /> Built by event people, for event people
            </p>
            <h1 className="mt-6 font-display text-[clamp(3.25rem,8.5vw,7rem)] leading-[0.95] uppercase">
              Your clients
              <br />
              get <span className="text-lime">all-access.</span>
              <br />
              <span className="stroke-text">You get</span> your
              <br />
              <span className="mt-3 inline-block -rotate-1 bg-pink px-3 pt-2 pb-1 text-ink">weekends back.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg text-chalk/70 sm:text-xl">
              Lanyard is the branded client portal for event agencies, freelance producers and in-house event teams.
              Proposals, contracts, run-of-show, vendor files, invoices and recaps all live behind{" "}
              <span className="font-semibold text-chalk">one link</span> instead of 400 emails.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/lanyard/join"
                className="rounded-full bg-lime px-8 py-4 font-mono text-sm font-bold tracking-widest text-ink uppercase transition-transform hover:-rotate-2 hover:scale-105"
              >
                Get your pass, it&apos;s free
              </Link>
              <Link
                href="/lanyard/portal"
                className="rounded-full border-2 border-chalk/30 px-8 py-4 font-mono text-sm font-bold tracking-widest uppercase transition-colors hover:border-pink hover:text-pink"
              >
                Poke the demo portal →
              </Link>
            </div>
            <p className="mt-5 font-mono text-xs text-chalk/40">No card. 4-minute setup. Your logo on it from day one.</p>
          </div>
          <HeroBadge />
        </div>

        <div className="-rotate-2 border-y-2 border-ink bg-lime py-4 text-ink">
          <Ticker />
        </div>
        <div className="mt-[-12px] rotate-1 border-y-2 border-ink bg-pink py-4 text-ink">
          <Ticker reverse />
        </div>
      </section>

      {/* CHAOS */}
      <section className="mx-auto max-w-7xl px-5 py-28">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="font-mono text-xs tracking-widest text-pink uppercase">The problem</p>
            <h2 className="mt-4 font-display text-5xl leading-[0.9] uppercase sm:text-7xl">
              Your event lives in <span className="text-pink">11 apps</span> and your head.
            </h2>
            <p className="mt-6 max-w-lg text-lg text-chalk/70">
              You&apos;re the producer, the account manager, the accountant and the therapist. The client has no idea where
              anything is, so they ask you. Again. At 11:48pm.
            </p>
          </div>
          <div className="relative flex min-h-[360px] flex-wrap content-center items-center justify-center gap-4">
            {chaos.map((c) => (
              <span
                key={c.label}
                className={`sticker ${c.rot} ${c.c} rounded-xl px-4 py-3 font-mono text-sm font-bold text-ink transition-transform hover:scale-110 hover:rotate-0`}
              >
                {c.label}
              </span>
            ))}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-full border-2 border-lime bg-ink px-6 py-3 font-display text-xl text-lime uppercase">
              ↓ one link ↓
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES BENTO */}
      <section id="features" className="mx-auto max-w-7xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-5xl leading-[0.9] uppercase sm:text-7xl">
            Everything on
            <br />
            the <span className="text-lime">rider.</span>
          </h2>
          <p className="max-w-sm text-chalk/60">
            The tools you already juggle, rebuilt around how events actually run: fast, last-minute and with way too
            many stakeholders.
          </p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {features.map((f) => (
            <article
              key={f.title}
              className={`group ${f.span} ${f.color} relative overflow-hidden rounded-3xl border border-white/10 p-8 transition-transform hover:-translate-y-1`}
            >
              <span className="font-mono text-[11px] tracking-widest uppercase opacity-60">{f.tag}</span>
              <h3 className="mt-3 font-display text-3xl leading-none uppercase sm:text-4xl">{f.title}</h3>
              <p className="mt-4 max-w-md opacity-75">{f.body}</p>
              <span className="absolute right-6 bottom-4 font-display text-7xl opacity-10 transition-transform group-hover:scale-125">✦</span>
            </article>
          ))}
        </div>
      </section>

      {/* WHO */}
      <section id="who" className="border-y border-white/10 bg-ink-2/50 py-24">
        <div className="mx-auto max-w-7xl px-5">
          <p className="font-mono text-xs tracking-widest text-lime uppercase">Pick your lane</p>
          <h2 className="mt-4 mb-10 font-display text-5xl uppercase sm:text-6xl">Who&apos;s wearing the lanyard?</h2>
          <AudienceToggle />
        </div>
      </section>

      {/* SETLIST */}
      <section id="setlist" className="mx-auto max-w-7xl px-5 py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-xs tracking-widest text-pink uppercase">How it works</p>
            <h2 className="mt-4 font-display text-6xl leading-[0.9] uppercase sm:text-8xl">
              The <span className="stroke-text">set</span>list
            </h2>
            <p className="mt-6 max-w-sm text-chalk/60">Five stages from ‘we&apos;re thinking about an event’ to ‘book us for next year’.</p>
          </div>
          <ol className="divide-y divide-white/10 border-y border-white/10">
            {setlist.map(([n, t, d]) => (
              <li key={n} className="group grid grid-cols-[auto_1fr] items-baseline gap-6 py-8 transition-colors hover:bg-white/[0.02]">
                <span className="font-mono text-sm text-chalk/40 group-hover:text-lime">{n}</span>
                <div>
                  <h3 className="font-display text-4xl uppercase transition-colors group-hover:text-lime sm:text-5xl">{t}</h3>
                  <p className="mt-2 max-w-lg text-chalk/60">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* OVERHEARD */}
      <section className="mx-auto max-w-7xl px-5 pb-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-5xl leading-[0.9] uppercase sm:text-7xl">
            Overheard
            <br />
            <span className="stroke-text">backstage</span>
          </h2>
          <p className="max-w-sm text-chalk/60">If you&apos;ve heard three of these this week, Lanyard was made for you. Each one is a feature now.</p>
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-5">
          {overheard.map((o) => (
            <figure key={o.q} className={`${o.c} ${o.r} sticker max-w-xs rounded-3xl p-6 text-ink transition-transform hover:scale-105 hover:rotate-0`}>
              <blockquote className="font-display text-2xl leading-tight uppercase sm:text-3xl">“{o.q}”</blockquote>
            </figure>
          ))}
        </div>
      </section>

      {/* CALCULATOR */}
      <section id="calculator" className="mx-auto max-w-7xl px-5 pb-28">
        <p className="font-mono text-xs tracking-widest text-pink uppercase">Do the math</p>
        <h2 className="mt-4 mb-10 font-display text-5xl leading-[0.9] uppercase sm:text-7xl">
          How many weekends is
          <br />
          admin <span className="text-pink">eating?</span>
        </h2>
        <HoursCalculator />
      </section>

      {/* PRICING */}
      <section id="pricing" className="border-t border-white/10 py-28">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center">
            <p className="font-mono text-xs tracking-widest text-lime uppercase">Ticket tiers</p>
            <h2 className="mt-4 font-display text-6xl uppercase sm:text-8xl">Pick your pass</h2>
            <p className="mx-auto mt-4 max-w-md text-chalk/60">Cheaper than one wasted site visit. Cancel any time.</p>
          </div>
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {tiers.map((t) => (
              <div
                key={t.name}
                className={`relative flex flex-col rounded-3xl border p-8 ${
                  t.hot ? "border-lime bg-lime text-ink lg:-translate-y-4" : "border-white/15 bg-ink-2"
                }`}
              >
                {t.hot && (
                  <span className="sticker absolute -top-4 right-6 rotate-3 rounded-full bg-pink px-4 py-1.5 font-mono text-xs font-bold text-ink uppercase">
                    Crowd fave
                  </span>
                )}
                <div className={`punch-hole mb-6 h-2.5 w-14 rounded-full ${t.hot ? "!bg-ink/80" : ""}`} />
                <h3 className="font-display text-3xl uppercase">{t.name}</h3>
                <p className="mt-2 text-sm opacity-70">{t.blurb}</p>
                <p className="mt-6">
                  <span className="font-display text-7xl">{t.price}</span>
                  <span className="ml-1 font-mono text-sm opacity-60">{t.per}</span>
                </p>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {t.perks.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className={t.hot ? "text-ink" : "text-lime"}>✦</span> {p}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/lanyard/join"
                  className={`mt-8 rounded-full py-4 text-center font-mono text-sm font-bold tracking-widest uppercase transition-transform hover:scale-[1.03] ${
                    t.hot ? "bg-ink text-lime" : "bg-chalk text-ink"
                  }`}
                >
                  {t.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-pink py-28 text-ink">
        <div className="mx-auto max-w-7xl px-5 text-center">
          <h2 className="font-display text-[clamp(3rem,11vw,10rem)] leading-[0.85] uppercase">
            Doors open
            <br />
            in 4 minutes.
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/lanyard/join" className="sticker rounded-full bg-ink px-10 py-5 font-mono text-sm font-bold tracking-widest text-lime uppercase transition-transform hover:-rotate-2">
              Get your pass
            </Link>
            <Link href="/lanyard/portal" className="rounded-full border-2 border-ink px-10 py-5 font-mono text-sm font-bold tracking-widest uppercase transition-colors hover:bg-ink hover:text-pink">
              See the demo
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-14">
        <div className="mx-auto flex max-w-7xl flex-wrap items-start justify-between gap-10 px-5">
          <div>
            <LanyardLogo />
            <p className="mt-4 max-w-xs text-sm text-chalk/50">The all-access client portal for people who make events happen.</p>
          </div>
          <div className="grid grid-cols-2 gap-x-16 gap-y-2 font-mono text-xs tracking-widest text-chalk/60 uppercase sm:grid-cols-3">
            {["Product", "Pricing", "Demo", "Agencies", "In-house", "Freelancers", "Templates", "Changelog", "Contact"].map((l) => (
              <a key={l} href="#" className="hover:text-lime">
                {l}
              </a>
            ))}
          </div>
        </div>
        <p className="mx-auto mt-12 max-w-7xl px-5 font-mono text-[11px] text-chalk/30">© {new Date().getFullYear()} Lanyard. Made backstage.</p>
      </footer>
    </>
  );
}

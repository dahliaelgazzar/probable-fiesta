"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { LanyardLogo } from "./LanyardNav";

type Persona = "ops" | "client" | "sponsor" | "hype";
type Segment = "freelance" | "agency" | "inhouse" | "vendor";

type Option = { label: string; persona?: Persona; segment?: Segment; volume?: number; kill?: string };
type Question = { q: string; sub: string; options: Option[] };

const questions: Question[] = [
  {
    q: "Which lanyard are you wearing?",
    sub: "Be honest, nobody's checking IDs.",
    options: [
      { label: "Freelance producer / planner", segment: "freelance" },
      { label: "Agency crew (2–50 people)", segment: "agency" },
      { label: "In-house brand or company events", segment: "inhouse" },
      { label: "Venue, vendor or production side", segment: "vendor" },
    ],
  },
  {
    q: "How many events are on your plate right now?",
    sub: "Including the one you ‘haven't started yet’.",
    options: [
      { label: "1–2. Living the dream.", volume: 1 },
      { label: "3–5. Manageable chaos.", volume: 2 },
      { label: "6–10. Send snacks.", volume: 3 },
      { label: "10+. I am the event.", volume: 4 },
    ],
  },
  {
    q: "The text you get at 11:48pm is usually…",
    sub: "We've all been there.",
    options: [
      { label: "“Is the DJ confirmed??”", persona: "ops" },
      { label: "“Can you resend the deck?”", persona: "client" },
      { label: "“When do we get the sponsor logos?”", persona: "sponsor" },
      { label: "“Can we get a TikTok of the setup tonight?”", persona: "hype" },
    ],
  },
  {
    q: "Your event-industry toxic trait:",
    sub: "Pick the one that hurts.",
    options: [
      { label: "Colour-coding the run-of-show at 2am", persona: "ops" },
      { label: "Saying yes to every client add-on", persona: "client" },
      { label: "A 60-slide sponsor deck nobody reads", persona: "sponsor" },
      { label: "Moodboard first, budget later", persona: "hype" },
    ],
  },
  {
    q: "Show day, you are…",
    sub: "Where do we find you at doors?",
    options: [
      { label: "Headset on, clipboard out, calling cues", persona: "ops" },
      { label: "Glued to the client, keeping them happy", persona: "client" },
      { label: "Making sure every sponsor got their moment", persona: "sponsor" },
      { label: "Filming behind-the-scenes for the ’gram", persona: "hype" },
    ],
  },
  {
    q: "If you could delete one thing from your job forever:",
    sub: "Lanyard will start there.",
    options: [
      { label: "Chasing invoices and deposits", kill: "invoices" },
      { label: "‘Which version is final?’", kill: "versions" },
      { label: "Reply-all email chains", kill: "replyall" },
      { label: "Building the post-event recap deck", kill: "recap" },
    ],
  },
];

const personas: Record<Persona, { name: string; line: string; color: string; emoji: string }> = {
  ops: {
    name: "The Run-of-Show Whisperer",
    line: "You've got the doors brief memorised and a backup plan for the backup generator. You don't need more hustle. You need everyone else to stop asking you where things are.",
    color: "bg-lime",
    emoji: "🎧",
  },
  client: {
    name: "The Client Charmer",
    line: "Clients love you because you always pick up. That's also the problem. You need a place that answers their questions before they reach your phone.",
    color: "bg-pink",
    emoji: "💅",
  },
  sponsor: {
    name: "The Sponsor Wrangler",
    line: "Logos, booth specs, deliverables, invoices, all times twelve brands. You need one link per sponsor and a paper trail that keeps finance happy.",
    color: "bg-volt",
    emoji: "🤝",
  },
  hype: {
    name: "The Hype Machine",
    line: "You sell the vibe and the vibe sells out. Let Lanyard carry the boring paperwork so you can stay on creative and content.",
    color: "bg-flare",
    emoji: "📸",
  },
};

const killFeature: Record<string, [string, string]> = {
  invoices: ["Deposits on autopilot", "Payment schedules and reminders that nudge clients so you don't have to."],
  versions: ["One source of truth", "Every floor plan, render and run-of-show is versioned. Approved means approved."],
  replyall: ["One thread per event", "Client, crew and vendors talk in the portal, not in 40 inboxes."],
  recap: ["Auto-built recaps", "Photos, attendance and spend vs budget roll into the report while you sleep."],
};

const personaFeature: Record<Persona, [string, string]> = {
  ops: ["Live run-of-show", "Cues on everyone's phone, updated in real time on show day."],
  client: ["White-label client hub", "Your logo, your domain. Clients self-serve answers."],
  sponsor: ["Sponsor portals", "Per-brand deliverables, uploads and invoices."],
  hype: ["Shareable event pages", "Moodboards and renders clients can approve with one tap."],
};

function tierFor(segment?: Segment, volume = 1) {
  if (segment === "inhouse" || segment === "agency" || volume >= 4) return { name: "Festival", price: "$99/mo" };
  if (volume >= 2 || segment === "vendor") return { name: "Headliner", price: "$39/mo" };
  return { name: "Backstage", price: "Free" };
}

type State = { step: number; answers: number[]; name: string; email: string; company: string; done: boolean; passNo: string };
const blank: State = { step: 0, answers: [], name: "", email: "", company: "", done: false, passNo: "" };
const KEY = "lanyard-pass-v1";

type Hot = { snapshot: (f: () => unknown) => void; ready?: (f: (d: Partial<State>) => void) => void };

export default function JoinQuiz() {
  const [s, setS] = useState<State>(blank);
  const set = (patch: Partial<State>) => setS((p) => ({ ...p, ...patch }));

  // restore a saved pass, or a quiz in progress after a reload
  useEffect(() => {
    const hot = (window as unknown as { claude?: { hot?: Hot } }).claude?.hot;
    const restore = (d: Partial<State> | null) => d && setS((p) => ({ ...p, ...d }));
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) restore(JSON.parse(saved));
    } catch {}
    hot?.ready?.((d) => restore(d));
  }, []);

  useEffect(() => {
    const hot = (window as unknown as { claude?: { hot?: Hot } }).claude?.hot;
    hot?.snapshot(() => s);
    if (s.done) {
      try {
        localStorage.setItem(KEY, JSON.stringify(s));
      } catch {}
    }
  }, [s]);

  const result = useMemo(() => {
    const picked = s.answers.map((a, i) => questions[i]?.options[a]).filter(Boolean) as Option[];
    const tally: Record<Persona, number> = { ops: 0, client: 0, sponsor: 0, hype: 0 };
    picked.forEach((o) => o.persona && tally[o.persona]++);
    const persona = (Object.keys(tally) as Persona[]).sort((a, b) => tally[b] - tally[a])[0];
    const segment = picked.find((o) => o.segment)?.segment;
    const volume = picked.find((o) => o.volume)?.volume ?? 1;
    const kill = picked.find((o) => o.kill)?.kill ?? "invoices";
    const extra: [string, string] =
      segment === "inhouse"
        ? ["Stakeholder approvals", "Budget and creative sign-offs with a timestamped trail."]
        : ["Proposal → e-sign → deposit", "Close the client in one link."];
    return { persona, tier: tierFor(segment, volume), features: [killFeature[kill], personaFeature[persona], extra] };
  }, [s.answers]);

  const total = questions.length;
  const inQuiz = s.step < total;
  const p = personas[result.persona];

  const choose = (i: number) => {
    const answers = [...s.answers];
    answers[s.step] = i;
    set({ answers, step: s.step + 1 });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!s.name.trim() || !/^\S+@\S+\.\S+$/.test(s.email)) return;
    set({ done: true, passNo: String(1000 + Math.floor(Math.random() * 9000)) });
  };

  const restart = () => {
    try {
      localStorage.removeItem(KEY);
    } catch {}
    setS(blank);
  };

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
        <LanyardLogo />
        <Link href="/lanyard" className="font-mono text-xs tracking-widest text-chalk/60 uppercase hover:text-pink">
          ✕ Exit
        </Link>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-24">
        {inQuiz && (
          <section key={s.step} className="pt-6 sm:pt-12">
            <div className="flex items-center gap-3">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-ink-3">
                <div className="h-full rounded-full bg-lime transition-all duration-500" style={{ width: `${(s.step / total) * 100}%` }} />
              </div>
              <span className="font-mono text-xs text-chalk/50">
                {s.step + 1}/{total}
              </span>
            </div>
            <h1 className="mt-10 font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.95] uppercase">{questions[s.step].q}</h1>
            <p className="mt-3 text-chalk/60">{questions[s.step].sub}</p>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {questions[s.step].options.map((o, i) => {
                const on = s.answers[s.step] === i;
                return (
                  <button
                    key={o.label}
                    onClick={() => choose(i)}
                    className={`group flex min-h-20 items-center gap-4 rounded-2xl border-2 px-5 py-4 text-left text-lg font-medium transition-all hover:-translate-y-0.5 hover:-rotate-[0.5deg] ${
                      on ? "border-lime bg-lime text-ink" : "border-white/15 bg-ink-2 hover:border-lime"
                    }`}
                  >
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-mono text-sm font-bold ${
                        on ? "bg-ink text-lime" : "bg-ink-3 text-chalk/60 group-hover:bg-lime group-hover:text-ink"
                      }`}
                    >
                      {"ABCD"[i]}
                    </span>
                    {o.label}
                  </button>
                );
              })}
            </div>
            {s.step > 0 && (
              <button onClick={() => set({ step: s.step - 1 })} className="mt-8 font-mono text-xs tracking-widest text-chalk/50 uppercase hover:text-chalk">
                ← Back
              </button>
            )}
          </section>
        )}

        {!inQuiz && !s.done && (
          <section className="grid gap-10 pt-6 lg:grid-cols-[1.2fr_1fr] lg:pt-12">
            <div>
              <p className="font-mono text-xs tracking-widest text-lime uppercase">Your result</p>
              <h1 className="mt-4 font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.92] uppercase">
                You&apos;re <span className={`${p.color} inline-block -rotate-1 px-3 text-ink`}>{p.name}</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-chalk/75">{p.line}</p>

              <h2 className="mt-10 font-display text-2xl uppercase">Your Lanyard setup</h2>
              <ul className="mt-4 grid gap-3">
                {result.features.map(([t, d], i) => (
                  <li key={t} className="flex gap-4 rounded-2xl border border-white/10 bg-ink-2 p-4">
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${i === 0 ? "bg-lime" : "bg-chalk"} font-mono text-xs font-bold text-ink`}>
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-bold">{t}</p>
                      <p className="text-sm text-chalk/60">{d}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={submit} className="self-start rounded-3xl bg-chalk p-6 text-ink sm:p-8 lg:sticky lg:top-8">
              <div className="punch-hole mx-auto mb-6 h-2.5 w-16 rounded-full" />
              <p className="font-mono text-xs tracking-widest text-ink/50 uppercase">Recommended pass</p>
              <p className="mt-1 font-display text-5xl uppercase">
                {result.tier.name} <span className="font-mono text-base text-ink/50">{result.tier.price}</span>
              </p>
              <p className="mt-2 text-sm text-ink/60">Claim your pass for early access. Your first 3 client hubs are on us.</p>
              <div className="mt-6 space-y-3">
                {(
                  [
                    ["name", "First name", "text", "given-name"],
                    ["email", "Work email", "email", "email"],
                    ["company", "Company or studio (optional)", "text", "organization"],
                  ] as const
                ).map(([k, label, type, ac]) => (
                  <label key={k} className="block">
                    <span className="font-mono text-[11px] font-bold tracking-widest text-ink/60 uppercase">{label}</span>
                    <input
                      id={`join-${k}`}
                      type={type}
                      autoComplete={ac}
                      required={k !== "company"}
                      value={s[k]}
                      onChange={(e) => set({ [k]: e.target.value } as Partial<State>)}
                      className="mt-1 w-full rounded-xl border-2 border-ink/15 bg-white px-4 py-3 text-base outline-none focus:border-ink"
                    />
                  </label>
                ))}
              </div>
              <button className="sticker mt-6 w-full rounded-full bg-ink py-4 font-mono text-sm font-bold tracking-widest text-lime uppercase transition-transform hover:-rotate-1">
                Print my pass →
              </button>
              <p className="mt-3 text-center font-mono text-[10px] text-ink/40">Preview build: nothing is sent anywhere yet.</p>
            </form>
          </section>
        )}

        {s.done && (
          <section className="grid items-center gap-12 pt-6 lg:grid-cols-2 lg:pt-12">
            <div>
              <p className="font-mono text-xs tracking-widest text-lime uppercase">You&apos;re on the list</p>
              <h1 className="mt-4 font-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.9] uppercase">
                See you
                <br />
                backstage, {s.name.split(" ")[0]}.
              </h1>
              <p className="mt-6 max-w-md text-lg text-chalk/70">
                Your pass is saved. While you wait, poke around the demo portal and picture your logo on it.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/lanyard/portal"
                  className="rounded-full bg-lime px-7 py-4 font-mono text-sm font-bold tracking-widest text-ink uppercase transition-transform hover:-rotate-2"
                >
                  Open the demo portal
                </Link>
                <button onClick={restart} className="rounded-full border-2 border-chalk/30 px-7 py-4 font-mono text-sm font-bold tracking-widest uppercase hover:border-pink hover:text-pink">
                  Retake quiz
                </button>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm">
              <div className="strap mx-auto h-28 w-10" />
              <div className="mx-auto -mt-1 h-6 w-14 rounded-md border-4 border-chalk/80" />
              <div className="swing -mt-2">
                <div className={`${p.color} rounded-3xl p-6 text-ink shadow-[0_30px_80px_-20px_rgba(255,62,165,0.4)]`}>
                  <div className="punch-hole mx-auto mb-5 h-2.5 w-16 rounded-full" />
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-ink px-3 py-1 font-mono text-[10px] font-bold tracking-widest text-chalk uppercase">
                      {result.tier.name} pass
                    </span>
                    <span className="font-mono text-xs font-bold">#{s.passNo}</span>
                  </div>
                  <p className="mt-6 text-6xl" aria-hidden>
                    {p.emoji}
                  </p>
                  <p className="mt-3 font-display text-5xl leading-none uppercase">{s.name}</p>
                  {s.company && <p className="mt-1 font-mono text-xs uppercase opacity-70">{s.company}</p>}
                  <p className="mt-4 font-display text-xl leading-tight uppercase">{p.name}</p>
                  <div className="mt-6 flex items-end justify-between border-t-2 border-dashed border-ink/30 pt-4">
                    <span className="font-mono text-[10px] font-bold uppercase">All access · Early crew</span>
                    <span className="font-display text-xl uppercase">Lanyard</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

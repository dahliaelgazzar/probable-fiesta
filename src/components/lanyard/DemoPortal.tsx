"use client";

import Link from "next/link";
import { useState } from "react";

type Tab = "overview" | "show" | "proposal" | "files" | "invoices" | "chat";

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: "◉" },
  { id: "show", label: "Run-of-show", icon: "▶" },
  { id: "proposal", label: "Proposal", icon: "✎" },
  { id: "files", label: "Files & vendors", icon: "▤" },
  { id: "invoices", label: "Invoices", icon: "$" },
  { id: "chat", label: "Messages", icon: "✉" },
];

const runOfShow = [
  { t: "14:00", cue: "Load-in: AV + staging", who: "Brightline AV", state: "done" },
  { t: "16:30", cue: "Sound check + DJ line check", who: "DJ Saint Mara", state: "done" },
  { t: "17:45", cue: "Doors brief: staff + security", who: "Afterglow crew", state: "now" },
  { t: "18:30", cue: "Doors open · welcome spritz", who: "Fizz & Co. bar", state: "next" },
  { t: "19:15", cue: "Founder keynote (8 min)", who: "Nova CEO", state: "next" },
  { t: "19:25", cue: "Product reveal · confetti cue", who: "Brightline AV", state: "next" },
  { t: "21:00", cue: "Headline DJ set", who: "DJ Saint Mara", state: "next" },
  { t: "23:00", cue: "Last call · goodie bags at exit", who: "Afterglow crew", state: "next" },
];

const lineItems = [
  ["Venue buyout · Pier 17 rooftop", 9800],
  ["Production + AV package", 6400],
  ["Bar program (4 hrs, signature cocktail)", 5200],
  ["Creative: stage design + photo moment", 3100],
  ["DJ + MC talent", 2800],
  ["Event management fee", 4500],
] as const;

const files = [
  { name: "Floor plan v4.pdf", tag: "Approved", c: "bg-lime" },
  { name: "Brightline AV — COI.pdf", tag: "Valid to Dec", c: "bg-lime" },
  { name: "Fizz & Co. — COI.pdf", tag: "Expires in 4d", c: "bg-flare" },
  { name: "Stage render.png", tag: "Needs your OK", c: "bg-pink" },
  { name: "Guest list (412).csv", tag: "Synced", c: "bg-volt" },
  { name: "Brand guidelines.pdf", tag: "From client", c: "bg-chalk" },
];

const initialInvoices = [
  { id: "INV-0427-1", label: "Deposit (50%)", amount: 15900, status: "paid" as const, due: "Paid Apr 30" },
  { id: "INV-0427-2", label: "Second payment (30%)", amount: 9540, status: "due" as const, due: "Due Jun 6" },
  { id: "INV-0427-3", label: "Final (20%) + incidentals", amount: 6360, status: "upcoming" as const, due: "Due Jul 4" },
];

const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function DemoPortal() {
  const [tab, setTab] = useState<Tab>("overview");
  const [signed, setSigned] = useState(false);
  const [renderOk, setRenderOk] = useState(false);
  const [invoices, setInvoices] = useState(initialInvoices);
  const [messages, setMessages] = useState([
    { from: "them", name: "Jade · Afterglow", text: "Hey! Stage render is up in Files. Give it a 👍 or tell us what to tweak 🎨" },
    { from: "me", name: "You", text: "Obsessed. Can we make the neon sign say ‘Nova After Dark’?" },
    { from: "them", name: "Jade · Afterglow", text: "Done, v5 by tonight. Also the bar COI expires in 4 days, I'm chasing it so you don't have to." },
  ]);
  const [draft, setDraft] = useState("");

  const total = lineItems.reduce((s, [, v]) => s + v, 0);
  const paid = invoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.amount, 0);
  const todo = [!signed && "Sign the proposal", !renderOk && "Approve the stage render", invoices[1].status !== "paid" && "Pay the second invoice"].filter(Boolean) as string[];

  const send = () => {
    if (!draft.trim()) return;
    setMessages((m) => [...m, { from: "me", name: "You", text: draft.trim() }]);
    setDraft("");
    setTimeout(
      () => setMessages((m) => [...m, { from: "them", name: "Jade · Afterglow", text: "On it 🫡 (this is a demo, but in real life we'd actually reply)" }]),
      900,
    );
  };

  return (
    <div className="min-h-screen bg-ink">
      {/* demo banner */}
      <div className="flex flex-wrap items-center justify-center gap-3 bg-lime px-4 py-2 text-center font-mono text-[11px] font-bold tracking-widest text-ink uppercase">
        <span>Demo portal: this is what your client sees, white-labeled as your agency.</span>
        <Link href="/lanyard" className="underline underline-offset-4">← Back to Lanyard</Link>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 p-4 lg:grid-cols-[250px_1fr] lg:p-6">
        {/* sidebar */}
        <aside className="min-w-0 rounded-3xl border border-white/10 bg-ink-2 p-5 lg:sticky lg:top-6 lg:self-start">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-pink to-flare font-display text-lg text-ink">A</span>
            <div>
              <p className="font-bold leading-tight">Afterglow Events</p>
              <p className="font-mono text-[10px] text-chalk/40">hub.afterglow.events</p>
            </div>
          </div>
          <div className="mt-5 rounded-2xl bg-ink p-4">
            <p className="font-mono text-[10px] tracking-widest text-chalk/40 uppercase">Your event</p>
            <p className="mt-1 font-display text-xl leading-tight uppercase">Nova Summer Launch</p>
            <p className="mt-1 font-mono text-[11px] text-chalk/50">Jun 27 · Pier 17 · 400 guests</p>
          </div>
          <nav className="mt-5 flex gap-1 overflow-x-auto lg:flex-col">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                  tab === t.id ? "bg-lime text-ink" : "text-chalk/70 hover:bg-white/5"
                }`}
              >
                <span className="w-4 text-center font-mono">{t.icon}</span>
                {t.label}
                {t.id === "chat" && <span className="ml-auto rounded-full bg-pink px-1.5 font-mono text-[10px] text-ink">3</span>}
              </button>
            ))}
          </nav>
          <p className="mt-6 hidden font-mono text-[10px] text-chalk/30 lg:block">Powered by Lanyard</p>
        </aside>

        {/* main */}
        <main className="min-w-0">
          {tab === "overview" && (
            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-3xl bg-pink p-8 text-ink">
                <p className="font-mono text-xs tracking-widest uppercase">Hey Priya 👋</p>
                <h1 className="mt-2 font-display text-5xl leading-[0.9] uppercase sm:text-7xl">
                  45 days
                  <br />
                  to doors.
                </h1>
                <span className="absolute top-6 right-6 rotate-6 rounded-full bg-ink px-4 py-2 font-mono text-xs font-bold text-pink uppercase">
                  {todo.length === 0 ? "All clear ✓" : `${todo.length} things need you`}
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {[
                  ["Budget", money(total), `${Math.round((paid / total) * 100)}% paid`, "text-lime"],
                  ["RSVPs", "412 / 400", "Waitlist live", "text-pink"],
                  ["Vendors", "6 confirmed", "1 COI expiring", "text-flare"],
                ].map(([k, v, s, c]) => (
                  <div key={k} className="rounded-3xl border border-white/10 bg-ink-2 p-6">
                    <p className="font-mono text-[11px] tracking-widest text-chalk/40 uppercase">{k}</p>
                    <p className="mt-2 font-display text-4xl">{v}</p>
                    <p className={`mt-1 font-mono text-xs ${c}`}>{s}</p>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-ink-2 p-6">
                  <h2 className="font-display text-2xl uppercase">Your to-do</h2>
                  {todo.length === 0 ? (
                    <p className="mt-4 text-chalk/60">Nothing. Go touch grass. 🌱</p>
                  ) : (
                    <ul className="mt-4 space-y-2">
                      {todo.map((t) => (
                        <li key={t} className="flex items-center justify-between rounded-xl bg-ink px-4 py-3 text-sm">
                          {t}
                          <button
                            onClick={() => setTab(t.includes("proposal") ? "proposal" : t.includes("render") ? "files" : "invoices")}
                            className="font-mono text-[11px] font-bold text-lime uppercase hover:underline"
                          >
                            Do it →
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="rounded-3xl border border-white/10 bg-ink-2 p-6">
                  <h2 className="font-display text-2xl uppercase">Milestones</h2>
                  <ol className="mt-4 space-y-3">
                    {[
                      ["Brief submitted", true],
                      ["Proposal signed", signed],
                      ["Creative approved", renderOk],
                      ["Vendors locked", false],
                      ["Show day", false],
                      ["Recap delivered", false],
                    ].map(([m, done]) => (
                      <li key={m as string} className="flex items-center gap-3 text-sm">
                        <span className={`grid h-5 w-5 place-items-center rounded-full text-[10px] ${done ? "bg-lime text-ink" : "border border-white/20"}`}>
                          {done ? "✓" : ""}
                        </span>
                        <span className={done ? "text-chalk" : "text-chalk/50"}>{m as string}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          )}

          {tab === "show" && (
            <div className="rounded-3xl border border-white/10 bg-ink-2 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="font-display text-4xl uppercase sm:text-5xl">Run-of-show</h1>
                <span className="flex items-center gap-2 rounded-full bg-pink/15 px-4 py-2 font-mono text-xs text-pink uppercase">
                  <span className="pulse-dot h-2 w-2 rounded-full bg-pink" /> Live · show day preview
                </span>
              </div>
              <ol className="mt-8 space-y-2">
                {runOfShow.map((r) => (
                  <li
                    key={r.t}
                    className={`grid grid-cols-[64px_1fr_auto] items-center gap-4 rounded-2xl px-4 py-4 ${
                      r.state === "now" ? "bg-lime text-ink" : r.state === "done" ? "bg-ink opacity-50" : "bg-ink"
                    }`}
                  >
                    <span className="font-mono text-sm font-bold">{r.t}</span>
                    <div>
                      <p className={`font-semibold ${r.state === "done" ? "line-through" : ""}`}>{r.cue}</p>
                      <p className="font-mono text-[11px] opacity-60">{r.who}</p>
                    </div>
                    {r.state === "now" && <span className="rounded-full bg-ink px-3 py-1 font-mono text-[10px] font-bold text-lime uppercase">Now</span>}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {tab === "proposal" && (
            <div className="rounded-3xl bg-chalk p-6 text-ink sm:p-10">
              <p className="font-mono text-xs tracking-widest text-ink/50 uppercase">Proposal · v2</p>
              <h1 className="mt-2 font-display text-5xl uppercase">Nova Summer Launch</h1>
              <p className="mt-2 max-w-xl text-ink/70">
                A golden-hour rooftop takeover: neon, spritz and a product reveal people will post about.
              </p>
              <table className="mt-8 w-full text-sm">
                <tbody>
                  {lineItems.map(([k, v]) => (
                    <tr key={k} className="border-b border-ink/10">
                      <td className="py-3">{k}</td>
                      <td className="py-3 text-right font-mono">{money(v)}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className="pt-5 font-display text-2xl uppercase">Total</td>
                    <td className="pt-5 text-right font-display text-3xl">{money(total)}</td>
                  </tr>
                </tbody>
              </table>
              <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-dashed border-ink/20 pt-6">
                {signed ? (
                  <>
                    <span className="font-[cursive] text-3xl italic">Priya Shah</span>
                    <span className="rounded-full bg-lime px-4 py-2 font-mono text-xs font-bold uppercase">Signed ✓ · deposit invoice sent</span>
                  </>
                ) : (
                  <button
                    onClick={() => setSigned(true)}
                    className="sticker rounded-full bg-ink px-8 py-4 font-mono text-sm font-bold tracking-widest text-lime uppercase transition-transform hover:-rotate-2"
                  >
                    Sign & lock the date ✍️
                  </button>
                )}
              </div>
            </div>
          )}

          {tab === "files" && (
            <div className="rounded-3xl border border-white/10 bg-ink-2 p-6 sm:p-8">
              <h1 className="font-display text-4xl uppercase sm:text-5xl">Files & vendors</h1>
              <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {files.map((f) => {
                  const isRender = f.name === "Stage render.png";
                  const tag = isRender && renderOk ? "Approved" : f.tag;
                  const c = isRender && renderOk ? "bg-lime" : f.c;
                  return (
                    <div key={f.name} className="rounded-2xl bg-ink p-5">
                      <div className="grid h-24 place-items-center rounded-xl bg-white/5 font-display text-3xl text-chalk/20">
                        {f.name.split(".").pop()?.toUpperCase()}
                      </div>
                      <p className="mt-3 truncate text-sm font-semibold">{f.name}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className={`rounded-full ${c} px-2 py-0.5 font-mono text-[10px] font-bold text-ink`}>{tag}</span>
                        {isRender && !renderOk && (
                          <button onClick={() => setRenderOk(true)} className="font-mono text-[11px] font-bold text-lime uppercase hover:underline">
                            Approve
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === "invoices" && (
            <div className="rounded-3xl border border-white/10 bg-ink-2 p-6 sm:p-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h1 className="font-display text-4xl uppercase sm:text-5xl">Invoices</h1>
                <p className="font-mono text-sm text-chalk/60">
                  {money(paid)} <span className="text-chalk/30">/ {money(total)} paid</span>
                </p>
              </div>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-ink">
                <div className="h-full rounded-full bg-lime transition-all duration-700" style={{ width: `${(paid / total) * 100}%` }} />
              </div>
              <ul className="mt-8 space-y-3">
                {invoices.map((inv) => (
                  <li key={inv.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-ink px-5 py-4">
                    <div>
                      <p className="font-semibold">{inv.label}</p>
                      <p className="font-mono text-[11px] text-chalk/40">
                        {inv.id} · {inv.due}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-display text-2xl">{money(inv.amount)}</span>
                      {inv.status === "paid" ? (
                        <span className="rounded-full bg-lime px-3 py-1 font-mono text-[10px] font-bold text-ink uppercase">Paid</span>
                      ) : inv.status === "due" ? (
                        <button
                          onClick={() =>
                            setInvoices((list) => list.map((i) => (i.id === inv.id ? { ...i, status: "paid" as const, due: "Paid just now" } : i)))
                          }
                          className="rounded-full bg-pink px-4 py-2 font-mono text-[11px] font-bold text-ink uppercase transition-transform hover:scale-105"
                        >
                          Pay now
                        </button>
                      ) : (
                        <span className="rounded-full border border-white/20 px-3 py-1 font-mono text-[10px] text-chalk/50 uppercase">Upcoming</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === "chat" && (
            <div className="flex h-[70vh] flex-col rounded-3xl border border-white/10 bg-ink-2">
              <div className="border-b border-white/10 p-6">
                <h1 className="font-display text-3xl uppercase">Messages</h1>
                <p className="font-mono text-[11px] text-chalk/40">Everything about this event, in one thread. No more lost WhatsApps.</p>
              </div>
              <div className="flex-1 space-y-3 overflow-y-auto p-6">
                {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.from === "me" ? "justify-end" : ""}`}>
                    <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${m.from === "me" ? "bg-lime text-ink" : "bg-ink"}`}>
                      <p className="font-mono text-[10px] opacity-50">{m.name}</p>
                      <p className="mt-1">{m.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send();
                }}
                className="flex gap-2 border-t border-white/10 p-4"
              >
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Ask your producer anything…"
                  className="flex-1 rounded-full bg-ink px-5 py-3 text-sm outline-none placeholder:text-chalk/30 focus:ring-2 focus:ring-lime"
                />
                <button className="rounded-full bg-lime px-6 font-mono text-xs font-bold text-ink uppercase">Send</button>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

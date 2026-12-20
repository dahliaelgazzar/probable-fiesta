"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// Back-of-napkin admin model, per event per month. Shown to the visitor so the math stays honest.
const ASSUME = {
  perStakeholder: 0.75, // hours chasing approvals, files and status updates per stakeholder
  paperwork: 3, // proposals, contracts, invoices, deposit follow-ups
  recap: 4, // building the post-event recap deck
};

type Vals = { events: number; people: number; rate: number };

const sliders: { k: keyof Vals; label: string; min: number; max: number; step: number; fmt: (n: number) => string }[] = [
  { k: "events", label: "Events running this month", min: 1, max: 20, step: 1, fmt: (n) => String(n) },
  { k: "people", label: "Stakeholders per event (clients, vendors, sponsors)", min: 2, max: 30, step: 1, fmt: (n) => String(n) },
  { k: "rate", label: "What your hour is worth", min: 25, max: 250, step: 5, fmt: (n) => `$${n}` },
];

type Hot = { snapshot: (f: () => unknown) => void; ready?: (f: (d: Partial<Vals>) => void) => void };

export default function HoursCalculator() {
  const [v, setV] = useState<Vals>({ events: 4, people: 8, rate: 60 });

  useEffect(() => {
    const hot = (window as unknown as { claude?: { hot?: Hot } }).claude?.hot;
    hot?.ready?.((d) => d && setV((p) => ({ ...p, ...d })));
  }, []);
  useEffect(() => {
    (window as unknown as { claude?: { hot?: Hot } }).claude?.hot?.snapshot(() => v);
  }, [v]);

  const perEvent = v.people * ASSUME.perStakeholder + ASSUME.paperwork + ASSUME.recap;
  const hours = Math.round(v.events * perEvent);
  const weekends = (hours / 16).toFixed(1);
  const money = (hours * v.rate).toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

  return (
    <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-ink-2 p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr]">
      <div className="space-y-8">
        {sliders.map((s) => (
          <label key={s.k} className="block">
            <span className="flex items-baseline justify-between gap-4">
              <span className="text-chalk/75">{s.label}</span>
              <span className="font-display text-3xl text-lime">{s.fmt(v[s.k])}</span>
            </span>
            <input
              id={`calc-${s.k}`}
              type="range"
              min={s.min}
              max={s.max}
              step={s.step}
              value={v[s.k]}
              onChange={(e) => setV((p) => ({ ...p, [s.k]: Number(e.target.value) }))}
              className="mt-3 h-3 w-full cursor-pointer appearance-none rounded-full bg-ink-3 accent-lime"
            />
          </label>
        ))}
        <p className="font-mono text-[11px] leading-relaxed text-chalk/40">
          Estimate per event: {ASSUME.perStakeholder}h chasing each stakeholder + {ASSUME.paperwork}h of proposals and invoices + {ASSUME.recap}h
          building the recap. A weekend is 16 hours. Your mileage, your math.
        </p>
      </div>

      <div className="flex flex-col justify-between gap-6 rounded-3xl bg-lime p-8 text-ink">
        <div>
          <p className="font-mono text-xs font-bold tracking-widest uppercase">Admin you do every month</p>
          <p className="mt-2 font-display text-[clamp(5rem,14vw,9rem)] leading-none">
            {hours}
            <span className="text-4xl">hrs</span>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-ink p-4 text-chalk">
            <p className="font-display text-4xl text-pink">{weekends}</p>
            <p className="font-mono text-[11px] uppercase opacity-70">weekends, gone</p>
          </div>
          <div className="rounded-2xl bg-ink p-4 text-chalk">
            <p className="font-display text-4xl text-lime">{money}</p>
            <p className="font-mono text-[11px] uppercase opacity-70">of your time</p>
          </div>
        </div>
        <Link
          href="/lanyard/join"
          className="sticker rounded-full bg-ink py-4 text-center font-mono text-sm font-bold tracking-widest text-lime uppercase transition-transform hover:-rotate-1"
        >
          Take those weekends back →
        </Link>
      </div>
    </div>
  );
}

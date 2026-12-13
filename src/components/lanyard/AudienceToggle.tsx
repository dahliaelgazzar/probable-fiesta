"use client";

import { useState } from "react";

const audiences = {
  agency: {
    tab: "Agencies & freelancers",
    headline: "Look like a 40-person agency. Even if it's you and a group chat.",
    blurb:
      "Every client gets their own branded hub with your logo, your domain and your vibe. They stop chasing you on WhatsApp. You stop rebuilding the same deck at 1am.",
    points: [
      ["Pitch to paid in one link", "Proposal → e-sign → 50% deposit, without leaving the portal."],
      ["White-label everything", "Custom domain, colors and email sender. Lanyard stays backstage."],
      ["Retainers & rebooks", "Auto-send the recap with a ‘book next year’ button. Easy repeat business."],
      ["Margin tracker", "See vendor costs against client billing for every event, live."],
    ],
    color: "bg-lime",
  },
  inhouse: {
    tab: "In-house event teams",
    headline: "Herd stakeholders, sponsors and vendors without the 47-tab spreadsheet.",
    blurb:
      "Give your VP, sales team, sponsors and AV crew their own view of the same event. Each one sees exactly what they need and nothing that'll spark a reply-all.",
    points: [
      ["Stakeholder approvals", "Sign-offs on budget, creative and guest lists, with a timestamped paper trail."],
      ["Sponsor portals", "Deliverables, logo uploads, booth specs and invoices, one link per sponsor."],
      ["Vendor vault", "COIs, floor plans, contracts and load-in times in one place. No more ‘which version?’"],
      ["Pipeline proof", "Push attendee and lead data to your CRM so finance finally sees the ROI."],
    ],
    color: "bg-pink",
  },
} as const;

type Key = keyof typeof audiences;

export default function AudienceToggle() {
  const [active, setActive] = useState<Key>("agency");
  const a = audiences[active];

  return (
    <div>
      <div role="tablist" className="inline-flex rounded-full border border-white/15 bg-ink-2 p-1.5">
        {(Object.keys(audiences) as Key[]).map((k) => (
          <button
            key={k}
            role="tab"
            aria-selected={active === k}
            onClick={() => setActive(k)}
            className={`rounded-full px-5 py-2.5 font-mono text-xs font-bold tracking-widest uppercase transition-all ${
              active === k ? `${audiences[k].color} text-ink` : "text-chalk/60 hover:text-chalk"
            }`}
          >
            {audiences[k].tab}
          </button>
        ))}
      </div>

      <div key={active} className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h3 className="font-display text-4xl leading-[0.95] uppercase sm:text-6xl">{a.headline}</h3>
          <p className="mt-6 max-w-xl text-lg text-chalk/70">{a.blurb}</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {a.points.map(([t, d], i) => (
            <li
              key={t}
              className="rounded-2xl border border-white/10 bg-ink-2 p-5 transition-transform hover:-translate-y-1"
            >
              <span className={`inline-block rounded-full ${a.color} px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink`}>
                0{i + 1}
              </span>
              <p className="mt-3 font-bold">{t}</p>
              <p className="mt-1 text-sm text-chalk/60">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

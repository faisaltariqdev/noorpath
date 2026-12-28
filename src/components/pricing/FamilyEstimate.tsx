"use client";

import { useState } from "react";
import { FAMILY_DISCOUNTS, PRICING_PLANS } from "@/lib/academyFacts";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function FamilyEstimate() {
  const [plan, setPlan] = useState(0);
  const [count, setCount] = useState(2);
  const chosen = PRICING_PLANS[plan];
  const percent = count === 1 ? 0 : FAMILY_DISCOUNTS[Math.min(count - 2, FAMILY_DISCOUNTS.length - 1)].discountPercent;
  const subtotal = chosen.monthlyPriceUsd * count;
  const savings = subtotal * percent / 100;
  return (
    <div className="mt-6 rounded-2xl bg-white p-5 text-left">
      <h3 className="font-bold text-emerald-950">What would our family pay each month?</h3>
      <div className="grid gap-4 sm:grid-cols-2 mt-4">
        <label className="font-semibold text-sm">Plan for each child
          <select className="block w-full rounded-lg border p-3 mt-2 bg-white" value={plan} onChange={e => setPlan(Number(e.target.value))}>
            {PRICING_PLANS.map((p, i) => <option key={p.name} value={i}>{p.name} · {usd.format(p.monthlyPriceUsd)}</option>)}
          </select>
        </label>
        <label className="font-semibold text-sm">Children on this plan
          <select className="block w-full rounded-lg border p-3 mt-2 bg-white" value={count} onChange={e => setCount(Number(e.target.value))}>
            {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
      </div>
      <output className="block mt-4 text-emerald-950" aria-live="polite" aria-atomic="true">
        <strong className="text-xl">{usd.format(subtotal - savings)} USD per month</strong>
        <span className="block mt-1 text-sm">{count} × {usd.format(chosen.monthlyPriceUsd)}{percent > 0 ? " less " + percent + "% (" + usd.format(savings) + " saved)" : ""}. Each learner gets {chosen.sessionsPerMonth} individual lessons of {chosen.sessionMinutes} minutes.</span>
      </output>
      <p className="mt-3 text-sm text-slate-600">This estimate assumes the same plan for each sibling. For different plans or more children, <a className="underline" href="/contact">ask for a family quote</a> before enrolling.</p>
    </div>
  );
}

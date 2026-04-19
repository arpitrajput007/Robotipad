import React from "react";
import { Sparkles, TrendingUp, ArrowRight, Wand2 } from "lucide-react";

const insights = [
  {
    tone: "win",
    title: "Hydra Serum is your profit engine",
    body: "Net margin 38% — reallocate $1,840 Meta spend from Daily Cleanser for est. +$6,210 net profit this week.",
    meta: "+$6,210 est.",
  },
  {
    tone: "risk",
    title: "RTO rate rising in Tier-3 PIN codes",
    body: "12 PIN codes show >22% RTO. Switch to prepaid-only in these zones to save ₹48,200/mo.",
    meta: "-₹48,200 risk",
  },
  {
    tone: "signal",
    title: "Creative fatigue on Ad Set 'Winter-07'",
    body: "CTR down 31% over last 5 days while frequency hit 4.8. Refresh creative or pause.",
    meta: "CTR -31%",
  },
];

const toneClass = {
  win: {
    ring: "ring-emerald-400/30",
    dot: "bg-emerald-400",
    pill: "text-emerald-300 bg-emerald-400/10 border-emerald-400/20",
  },
  risk: {
    ring: "ring-rose-400/30",
    dot: "bg-rose-400",
    pill: "text-rose-300 bg-rose-400/10 border-rose-400/20",
  },
  signal: {
    ring: "ring-cyan-300/30",
    dot: "bg-cyan-300",
    pill: "text-cyan-200 bg-cyan-400/10 border-cyan-400/20",
  },
};

export default function CopilotScene() {
  return (
    <div className="p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[9px] font-mono tracking-[0.22em] text-white/50 flex items-center gap-1.5">
            <Sparkles size={9} className="text-cyan-300" /> AI CO-PILOT
          </div>
          <div className="text-[13px] font-display font-semibold text-white">
            Today's attention list
          </div>
        </div>
        <span className="text-[8px] font-mono text-white/40">3 new</span>
      </div>

      {/* Chat prompt */}
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <div className="text-[9px] font-mono tracking-[0.2em] text-white/40 mb-1.5">
          YOU · ASK ANYTHING
        </div>
        <div className="text-[11px] text-white/85 leading-snug">
          "Which product is actually making me profit this week?"
        </div>
        <div className="mt-3 rounded-lg border border-cyan-300/20 bg-cyan-400/5 p-2.5">
          <div className="text-[9px] font-mono tracking-[0.2em] text-cyan-200 mb-1 flex items-center gap-1.5">
            <Wand2 size={9} /> CO-PILOT
          </div>
          <div className="text-[11px] leading-snug text-white/85">
            Your <span className="text-emerald-300">Hydra Serum</span> SKU has
            the highest net margin at <b>38%</b>. Daily Cleanser is losing ₹12
            per order after shipping &amp; RTO. Want a detailed breakdown?
          </div>
        </div>
      </div>

      {/* Insights stream */}
      <div className="space-y-2">
        {insights.map((i) => {
          const t = toneClass[i.tone];
          return (
            <div
              key={i.title}
              className={`rounded-xl border border-white/10 bg-white/[0.03] p-3 ring-1 ${t.ring}`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5">
                  <span className={`h-1.5 w-1.5 rounded-full ${t.dot}`} />
                  <span className="text-[9px] font-mono tracking-[0.2em] text-white/50">
                    INSIGHT
                  </span>
                </div>
                <span
                  className={`text-[8px] font-mono px-1.5 py-[2px] rounded-md border ${t.pill}`}
                >
                  {i.meta}
                </span>
              </div>
              <div className="text-[11px] font-display font-semibold text-white leading-snug">
                {i.title}
              </div>
              <div className="mt-1 text-[10px] text-white/60 leading-relaxed">
                {i.body}
              </div>
              <div className="mt-2 flex items-center gap-1 text-[9px] font-mono text-cyan-200">
                Apply suggestion <ArrowRight size={10} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-1.5 text-[9px] font-mono text-white/40">
        <TrendingUp size={10} className="text-emerald-400" />
        Weekly summary delivered every Monday 9:00 AM
      </div>
    </div>
  );
}

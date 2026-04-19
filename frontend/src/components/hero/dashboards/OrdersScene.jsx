import React from "react";
import { Truck, AlertTriangle, PhoneOff, CheckCircle2 } from "lucide-react";
import Sparkline from "../Sparkline";

const funnel = [
  { label: "Orders placed", value: 12408, pct: 100, color: "#22d3ee" },
  { label: "Confirmed", value: 11172, pct: 90, color: "#60a5fa" },
  { label: "Shipped", value: 10014, pct: 81, color: "#a855f7" },
  { label: "Delivered", value: 8709, pct: 70, color: "#10b981" },
];

const issues = [
  { label: "RTO", value: "612", trend: "-14%", color: "#fb7185", icon: Truck },
  {
    label: "Unreachable",
    value: "248",
    trend: "-8%",
    color: "#f59e0b",
    icon: PhoneOff,
  },
  {
    label: "Failed delivery",
    value: "194",
    trend: "+3%",
    color: "#f43f5e",
    icon: AlertTriangle,
    bad: true,
  },
  {
    label: "Recovered",
    value: "311",
    trend: "+22%",
    color: "#10b981",
    icon: CheckCircle2,
  },
];

const skuRows = [
  { sku: "Hydra Serum 30ml", margin: 38, revenue: "₹4.82L", status: "Top" },
  { sku: "Daily Cleanser 100ml", margin: -4, revenue: "₹3.11L", status: "Loss" },
  { sku: "Night Repair Cream", margin: 29, revenue: "₹2.64L", status: "Good" },
  { sku: "Vitamin C Booster", margin: 24, revenue: "₹1.92L", status: "Good" },
];

export default function OrdersScene() {
  return (
    <div className="p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[9px] font-mono tracking-[0.22em] text-white/50">
            OPERATIONS · RTO &amp; LOSSES
          </div>
          <div className="text-[13px] font-display font-semibold text-white">
            Where is money leaking?
          </div>
        </div>
        <div className="flex items-center gap-1 text-[9px] font-mono text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 live-dot" />
          SYNCING · SHIPROCKET
        </div>
      </div>

      {/* Funnel */}
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 space-y-1.5">
        <div className="text-[9px] font-mono tracking-[0.2em] text-white/50 mb-1">
          ORDER FUNNEL
        </div>
        {funnel.map((f, i) => (
          <div key={f.label} className="space-y-[3px]">
            <div className="flex justify-between text-[10px] font-mono text-white/70">
              <span>{f.label}</span>
              <span>
                {f.value.toLocaleString()}{" "}
                <span className="text-white/40">· {f.pct}%</span>
              </span>
            </div>
            <div className="h-[6px] rounded-full bg-white/5 overflow-hidden">
              <div
                className="h-full rounded-full bar-grow"
                style={{
                  width: `${f.pct}%`,
                  background: `linear-gradient(90deg, ${f.color}, ${f.color}88)`,
                  animationDelay: `${i * 120}ms`,
                  transformOrigin: "left",
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Issues */}
      <div className="grid grid-cols-2 gap-2">
        {issues.map((i) => {
          const Icon = i.icon;
          return (
            <div
              key={i.label}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5"
            >
              <div className="flex items-center justify-between">
                <div
                  className="h-5 w-5 rounded-md grid place-items-center"
                  style={{ background: `${i.color}22`, color: i.color }}
                >
                  <Icon size={10} />
                </div>
                <span
                  className={`text-[8px] font-mono ${
                    i.bad ? "text-rose-400" : "text-emerald-400"
                  }`}
                >
                  {i.trend}
                </span>
              </div>
              <div className="mt-1.5 font-display text-[16px] font-semibold text-white">
                {i.value}
              </div>
              <div className="text-[9px] font-mono text-white/50">{i.label}</div>
            </div>
          );
        })}
      </div>

      {/* SKU table */}
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <div className="text-[9px] font-mono tracking-[0.2em] text-white/50 mb-2">
          SKU · PROFITABILITY
        </div>
        <div className="space-y-1.5">
          {skuRows.map((s) => (
            <div
              key={s.sku}
              className="flex items-center justify-between text-[10px] font-mono"
            >
              <div className="flex-1 text-white/80 truncate pr-2">{s.sku}</div>
              <div className="w-14 text-right text-white/60">{s.revenue}</div>
              <div
                className={`w-12 text-right font-semibold ${
                  s.margin > 0 ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                {s.margin > 0 ? "+" : ""}
                {s.margin}%
              </div>
              <div
                className={`ml-2 px-1.5 py-[2px] rounded-md text-[8px] ${
                  s.status === "Loss"
                    ? "bg-rose-400/15 text-rose-300 border border-rose-400/20"
                    : s.status === "Top"
                      ? "bg-emerald-400/15 text-emerald-300 border border-emerald-400/20"
                      : "bg-white/5 text-white/60 border border-white/10"
                }`}
              >
                {s.status}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center px-1">
        <div className="text-[8px] font-mono text-white/30">RTO trend · 30d</div>
        <Sparkline
          data={[28, 32, 30, 34, 31, 29, 27, 26, 24, 22, 20, 18]}
          color="#fb7185"
          height={22}
          width={140}
        />
      </div>
    </div>
  );
}

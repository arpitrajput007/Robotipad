import React from "react";
import "@/App.css";
import Navbar from "@/components/hero/Navbar";
import RobotIpadHero from "@/components/hero/RobotIpadHero";

function BelowFold() {
  return (
    <section
      className="relative py-28 px-6 md:px-10 max-w-[1200px] mx-auto"
      data-testid="below-fold"
    >
      <div className="text-center max-w-[720px] mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-[10px] font-mono tracking-[0.22em] text-white/70">
          FEATURES · ONE DASHBOARD
        </div>
        <h2 className="mt-6 font-display font-semibold text-[36px] sm:text-[44px] tracking-tight leading-[1.05]">
          <span className="text-white">One dashboard to run </span>
          <span className="brand-gradient-text">your entire business.</span>
        </h2>
        <p className="mt-4 text-white/60 text-[15px] leading-relaxed">
          Bring all your data into one place and understand exactly what's
          happening — in real time.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            title: "Complete business visibility",
            body: "Orders, revenue, profit — all in one dashboard. Daily, weekly, monthly views with no more switching between tools.",
            color: "#22d3ee",
          },
          {
            title: "Profit tracking that matters",
            body: "See real profit after ads, shipping, and COD losses. Know which SKUs make money and which ones quietly drain it.",
            color: "#a855f7",
          },
          {
            title: "Loss & risk identification",
            body: "Spot high-risk orders — COD, unreachable, failed deliveries. Track RTO trends and identify where losses are coming from.",
            color: "#ec4899",
          },
        ].map((f) => (
          <div
            key={f.title}
            className="glass-card p-6 relative overflow-hidden"
            data-testid={`feature-card-${f.title.toLowerCase().split(" ")[0]}`}
          >
            <div
              className="h-9 w-9 rounded-xl grid place-items-center mb-5"
              style={{
                background: `${f.color}22`,
                color: f.color,
                border: `1px solid ${f.color}33`,
              }}
            >
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <path
                  d="M2 15l4-6 3 4 4-8 5 8"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3 className="font-display font-semibold text-white text-[18px]">
              {f.title}
            </h3>
            <p className="mt-2 text-white/60 text-[13px] leading-relaxed">
              {f.body}
            </p>
          </div>
        ))}
      </div>

      <div
        className="mt-24 glass-card p-10 md:p-14 text-center relative overflow-hidden"
        data-testid="final-cta"
        id="cta"
      >
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            background:
              "radial-gradient(800px 300px at 50% 0%, rgba(168,85,247,.35), transparent 60%)",
          }}
        />
        <h3 className="relative font-display font-semibold text-[28px] sm:text-[40px] leading-[1.05] tracking-tight">
          <span className="text-white">Stop guessing your numbers. </span>
          <span className="brand-gradient-text">
            Start running with clarity.
          </span>
        </h3>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href="#trial"
            data-testid="footer-cta-trial"
            className="brand-gradient text-black font-semibold text-[14px] px-5 py-3 rounded-full"
          >
            Start Your 14-Day Free Trial
          </a>
          <a
            href="#demo"
            data-testid="footer-cta-demo"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 text-white/90 text-[14px] font-medium hover:bg-white/[0.04] transition"
          >
            Request Demo
          </a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="dark relative min-h-screen bg-[var(--bg-0)] text-white">
      <Navbar />
      <RobotIpadHero />
      <BelowFold />
      <footer
        className="border-t border-white/10 py-8 px-6 text-center text-[12px] font-mono text-white/40"
        data-testid="site-footer"
      >
        © {new Date().getFullYear()} ProfitControl · Built for D2C · Works with
        Shopify, WooCommerce & COD
      </footer>
    </div>
  );
}

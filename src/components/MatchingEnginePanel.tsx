"use client";
import { useState } from "react";
import { OrderBookDemo } from "@/components/OrderBookDemo";

const tabs = [
  { key: "live", label: "Live order book" },
  { key: "bench", label: "Benchmark" },
] as const;

export const MatchingEnginePanel = () => {
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("live");

  return (
    <div
      id="order-book"
      className="scroll-mt-28 mt-8 mb-8 lg:mt-0 lg:mb-16 rounded-xl border border-white/10 bg-gray-950/80 overflow-hidden shadow-2xl"
    >
      <div className="flex items-center gap-1 px-2 border-b border-white/10" role="tablist" aria-label="Matching engine views">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={`whitespace-nowrap px-3 py-2.5 text-xs font-semibold border-b-2 -mb-px transition-colors ${
              tab === t.key
                ? "border-emerald-300 text-white"
                : "border-transparent text-white/50 hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
        <span className="ml-auto pr-2 text-[12px] text-white/45 hidden md:block">
          {tab === "live" ? "runs in your browser" : "C++ engine, M3 Pro"}
        </span>
      </div>

      {tab === "live" ? (
        <>
          <OrderBookDemo />
          <p className="px-4 pb-3 text-xs text-white/45">
            The same price-time priority rules, ported to TypeScript and slowed down so you
            can watch. The C++ engine does 30M+ orders a second.
          </p>
        </>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/images/matching-engine-latency.svg"
          alt="Per-order latency histogram: p50 42 ns, p99 166 ns, p99.9 250 ns over 1,000,000 orders"
          width={880}
          height={500}
          loading="lazy"
          className="w-full h-auto"
        />
      )}
    </div>
  );
};

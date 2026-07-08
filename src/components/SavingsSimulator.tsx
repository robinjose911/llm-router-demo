"use client";

import { useMemo, useState } from "react";
import type { CallResult } from "@/lib/orca";

type Props = {
  baseline?: CallResult;
  auto?: CallResult;
  baselineLabel: string;
};

// Log-scale ticks matching the design reference. Values are req/mo.
const VOLUME_TICKS = [
  1_000, 5_000, 10_000, 50_000, 100_000, 500_000, 1_000_000, 5_000_000, 10_000_000,
];

const formatVolume = (n: number) => {
  if (n >= 1_000_000) return `${n / 1_000_000}M`;
  if (n >= 1_000) return `${n / 1_000}k`;
  return String(n);
};

const formatMoney = (n: number) => {
  if (n >= 100) {
    return n.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });
  }
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

export function SavingsSimulator({ baseline, auto, baselineLabel }: Props) {
  // Default slider position is the 500k tick (index 5 of 9) — matches the design reference.
  const [tickIndex, setTickIndex] = useState(5);
  const volume = VOLUME_TICKS[tickIndex];
  const hasData = !!baseline && !!auto;

  const numbers = useMemo(() => {
    if (!hasData) return null;
    const baselineMonthly = baseline!.costUsd * volume;
    const autoMonthly = auto!.costUsd * volume;
    const savings = baselineMonthly - autoMonthly;
    const savingsPct = baselineMonthly > 0 ? (savings / baselineMonthly) * 100 : 0;
    return { baselineMonthly, autoMonthly, savings, savingsPct };
  }, [hasData, baseline, auto, volume]);

  return (
    <section className="bg-gray-100">
      <div className="mx-auto max-w-[1280px] px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-start mb-10">
          <div>
            <span className="eyebrow">Savings simulator</span>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight">
              Projected savings at your scale
            </h2>
            <p className="mt-3 max-w-2xl font-sans text-gray-700 leading-relaxed">
              Drag to estimate monthly volume. Math uses this prompt&apos;s token
              profile and the per-call cost we just observed for each run.
            </p>
          </div>

          {/* Hero stat */}
          <div
            className={
              "min-w-[280px] rounded-lg p-6 text-right shadow-md " +
              (hasData ? "bg-green/10" : "bg-white")
            }
          >
            {hasData && numbers ? (
              <>
                <div className="flex items-baseline justify-end gap-1">
                  <span className="font-display font-extrabold text-5xl text-green leading-none">
                    {formatMoney(numbers.savings)}
                  </span>
                  <span className="font-sans text-base text-gray-700">/mo</span>
                </div>
                <p className="mt-2 font-sans text-sm text-gray-700">
                  {numbers.savingsPct.toFixed(0)}% saved vs premium baseline
                </p>
              </>
            ) : (
              <>
                <div className="font-display font-extrabold text-3xl text-gray-300">
                  $—
                </div>
                <p className="mt-2 font-sans text-sm text-gray-500">
                  Run a comparison to see projected savings.
                </p>
              </>
            )}
          </div>
        </div>

        {/* Slider */}
        <div className="mb-8">
          <input
            type="range"
            className="brand-range"
            min={0}
            max={VOLUME_TICKS.length - 1}
            step={1}
            value={tickIndex}
            onChange={(e) => setTickIndex(Number(e.target.value))}
            aria-label="Monthly request volume"
          />
          <div className="mt-3 flex justify-between font-mono text-xs text-gray-500 select-none">
            {VOLUME_TICKS.map((v, i) => (
              <button
                key={v}
                type="button"
                onClick={() => setTickIndex(i)}
                className={
                  "transition-colors " +
                  (i === tickIndex
                    ? "text-blue font-semibold"
                    : "hover:text-gray-700")
                }
              >
                {formatVolume(v)}
              </button>
            ))}
          </div>
        </div>

        {/* Breakdown cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card !p-6 !shadow-sm bg-white">
            <div className="eyebrow !bg-transparent !text-gray-500 !px-0 !py-0">
              Volume
            </div>
            <div className="mt-2 font-display font-bold text-2xl text-gray-900">
              {volume.toLocaleString("en-US")} reqs/mo
            </div>
          </div>

          <div className="card !p-6 !shadow-sm bg-white">
            <div className="eyebrow !bg-transparent !text-gray-500 !px-0 !py-0">
              With router{auto ? ` · ${auto.resolvedModel}` : ""}
            </div>
            <div className="mt-2 font-display font-bold text-2xl text-gray-900">
              {hasData && numbers ? formatMoney(numbers.autoMonthly) : "—"}
            </div>
          </div>

          <div className="card !p-6 !shadow-sm bg-white relative overflow-hidden">
            <div className="eyebrow !bg-transparent !text-gray-500 !px-0 !py-0">
              Without router · {baselineLabel}
            </div>
            <div className="mt-2 font-display font-bold text-2xl text-red line-through decoration-2">
              {hasData && numbers ? formatMoney(numbers.baselineMonthly) : "—"}
            </div>
          </div>
        </div>

        {(baseline?.costEstimated || auto?.costEstimated) && (
          <p className="mt-6 font-sans text-xs text-gray-500">
            ⓘ Some costs use estimated pricing (the resolved model isn&apos;t in our
            local price table). Update <code className="font-mono">src/lib/prices.ts</code> to
            improve accuracy.
          </p>
        )}
      </div>
    </section>
  );
}

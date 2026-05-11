"use client";

import { useState, useTransition } from "react";
import { runComparison, type RunComparisonResult } from "@/app/actions";
import { BASELINE_MODELS, DEFAULT_PROMPT } from "@/lib/models";
import { ResultCard } from "./ResultCard";
import { SavingsSimulator } from "./SavingsSimulator";

type CardState = "idle" | "loading" | "ready" | "error";

export function Playground() {
  const [prompt, setPrompt] = useState(DEFAULT_PROMPT);
  const [baselineModel, setBaselineModel] = useState<string>(
    BASELINE_MODELS[0].slug,
  );
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<RunComparisonResult | null>(null);

  const baselineState: CardState = pending
    ? "loading"
    : !result
      ? "idle"
      : result.baseline.ok
        ? "ready"
        : "error";
  const autoState: CardState = pending
    ? "loading"
    : !result
      ? "idle"
      : result.auto.ok
        ? "ready"
        : "error";

  const baselineResult = result?.baseline.ok ? result.baseline.result : undefined;
  const autoResult = result?.auto.ok ? result.auto.result : undefined;
  const baselineError = result && !result.baseline.ok ? result.baseline.error : undefined;
  const autoError = result && !result.auto.ok ? result.auto.error : undefined;

  const selectedBaselineLabel =
    BASELINE_MODELS.find((m) => m.slug === baselineModel)?.label ?? baselineModel;

  function onExecute() {
    setResult(null);
    startTransition(async () => {
      const r = await runComparison({ prompt, baselineModel });
      setResult(r);
    });
  }

  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-[1280px] px-6 py-16 sm:py-20">
          <div className="mb-8">
            <span className="eyebrow">Playground</span>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight">
              Run the same prompt, two ways.
            </h2>
            <p className="mt-3 max-w-2xl font-sans text-gray-700 leading-relaxed">
              Edit the prompt, pick a premium baseline, hit Execute. Both calls
              fire in parallel through the LLM Router — the Auto run lets the
              router pick the cheapest live model that can handle it.
            </p>
          </div>

          {/* Prompt textarea */}
          <div className="mb-6">
            <label className="label" htmlFor="prompt">
              Prompt
            </label>
            <textarea
              id="prompt"
              className="textarea font-mono text-sm leading-relaxed"
              rows={10}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Paste a prompt…"
            />
          </div>

          {/* Model selectors + execute */}
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-4 items-end mb-8">
            <div>
              <label className="label" htmlFor="baseline">
                Premium baseline
              </label>
              <select
                id="baseline"
                className="select"
                value={baselineModel}
                onChange={(e) => setBaselineModel(e.target.value)}
                disabled={pending}
              >
                {BASELINE_MODELS.map((m) => (
                  <option key={m.slug} value={m.slug}>
                    {m.label} · {m.provider}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="router">
                LLM Router
              </label>
              <select
                id="router"
                className="select"
                value="auto"
                disabled
                aria-label="LLM Router Auto (locked)"
              >
                <option value="auto">Auto · cheapest live model</option>
              </select>
            </div>
            <button
              className="btn-primary h-[50px] px-8"
              onClick={onExecute}
              disabled={pending || !prompt.trim()}
            >
              {pending ? "Running…" : "Execute Both"}
            </button>
          </div>

          {/* Results */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ResultCard
              title="Premium Baseline"
              subtitle={`What you'd pay calling ${selectedBaselineLabel} directly.`}
              state={baselineState}
              result={baselineResult}
              error={baselineError}
            />
            <ResultCard
              title="LLM Router Auto"
              subtitle="What the router picks for this prompt."
              state={autoState}
              result={autoResult}
              error={autoError}
              showResolvedBadge
            />
          </div>
        </div>
      </section>

      {/* Simulator — only meaningful once we have both results */}
      <SavingsSimulator
        baseline={baselineResult}
        auto={autoResult}
        baselineLabel={selectedBaselineLabel}
      />
    </>
  );
}

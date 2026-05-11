"use server";

import { callOrca, OrcaError, type CallResult } from "@/lib/orca";
import { AUTO_MODEL, BASELINE_MODELS } from "@/lib/models";

export type RunOutcome =
  | { ok: true; result: CallResult }
  | { ok: false; error: string };

export type RunComparisonResult = {
  baseline: RunOutcome;
  auto: RunOutcome;
};

const ALLOWED_BASELINE_SLUGS = new Set<string>(BASELINE_MODELS.map((m) => m.slug));

export async function runComparison(args: {
  prompt: string;
  baselineModel: string;
}): Promise<RunComparisonResult> {
  const { prompt, baselineModel } = args;

  if (!prompt.trim()) {
    const err = "Prompt is empty.";
    return { baseline: { ok: false, error: err }, auto: { ok: false, error: err } };
  }
  if (!ALLOWED_BASELINE_SLUGS.has(baselineModel)) {
    const err = `Unknown baseline model: ${baselineModel}`;
    return { baseline: { ok: false, error: err }, auto: { ok: false, error: err } };
  }

  const apiKey = process.env.ORCAROUTER_API_KEY;
  if (!apiKey) {
    const err = "ORCAROUTER_API_KEY is not set on the server.";
    return { baseline: { ok: false, error: err }, auto: { ok: false, error: err } };
  }

  // Fire both calls in parallel; one failing must not cancel the other.
  const [baselineSettled, autoSettled] = await Promise.allSettled([
    callOrca({ apiKey, model: baselineModel, prompt }),
    callOrca({ apiKey, model: AUTO_MODEL, prompt }),
  ]);

  return {
    baseline: toOutcome(baselineSettled),
    auto: toOutcome(autoSettled),
  };
}

function toOutcome(settled: PromiseSettledResult<CallResult>): RunOutcome {
  if (settled.status === "fulfilled") {
    return { ok: true, result: settled.value };
  }
  const reason = settled.reason;
  const msg =
    reason instanceof OrcaError
      ? reason.message
      : reason instanceof Error
        ? reason.message
        : "Unknown error";
  return { ok: false, error: msg };
}

/**
 * Thin OrcaRouter client. Hits the OpenAI-compatible /v1/chat/completions
 * endpoint via raw fetch so we can read the X-Orca-Resolved-Model header
 * (the SDK doesn't expose response headers by default).
 *
 * Docs: https://docs.orcarouter.ai/getting-started/quickstart
 */

import { priceCall } from "./prices";

const BASE_URL = "https://api.orcarouter.ai/v1";

export type CallResult = {
  /** Model slug requested (e.g. "orcarouter/auto" or "openai/gpt-5-pro") */
  requestedModel: string;
  /** Concrete model that served the response (from X-Orca-Resolved-Model when routing) */
  resolvedModel: string;
  content: string;
  promptTokens: number;
  completionTokens: number;
  latencyMs: number;
  costUsd: number;
  costEstimated: boolean;
};

export class OrcaError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function callOrca(args: {
  apiKey: string;
  model: string;
  prompt: string;
}): Promise<CallResult> {
  const { apiKey, model, prompt } = args;

  const t0 = Date.now();
  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  const latencyMs = Date.now() - t0;

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new OrcaError(
      `OrcaRouter ${res.status}: ${text.slice(0, 300) || res.statusText}`,
      res.status,
    );
  }

  const resolvedModel = res.headers.get("X-Orca-Resolved-Model") || model;

  const body = (await res.json()) as {
    choices: { message: { content: string } }[];
    usage?: { prompt_tokens?: number; completion_tokens?: number };
  };

  const content = body.choices?.[0]?.message?.content ?? "";
  const promptTokens = body.usage?.prompt_tokens ?? 0;
  const completionTokens = body.usage?.completion_tokens ?? 0;
  const { usd, estimated } = priceCall(resolvedModel, promptTokens, completionTokens);

  return {
    requestedModel: model,
    resolvedModel,
    content,
    promptTokens,
    completionTokens,
    latencyMs,
    costUsd: usd,
    costEstimated: estimated,
  };
}

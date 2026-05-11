/**
 * Per-model pricing in USD per 1M tokens.
 *
 * OrcaRouter does not return per-call cost in responses (zero-markup pass-through),
 * so we compute cost ourselves from token counts × these published prices.
 *
 * Sourced from upstream provider documentation. Verify against:
 *   - https://openai.com/api/pricing
 *   - https://www.anthropic.com/pricing
 *   - https://ai.google.dev/gemini-api/docs/pricing
 *   - https://platform.deepseek.com/api-docs/pricing
 *
 * Last verified: 2026-05 — update by editing this file.
 */

export type Price = {
  input: number; // USD per 1M input tokens
  output: number; // USD per 1M output tokens
};

export const PRICES: Record<string, Price> = {
  // OpenAI flagships
  "openai/gpt-5-pro": { input: 15.0, output: 60.0 },
  "openai/gpt-5": { input: 5.0, output: 20.0 },
  "openai/gpt-5-mini": { input: 0.25, output: 2.0 },
  "openai/gpt-4o": { input: 2.5, output: 10.0 },
  "openai/gpt-4o-mini": { input: 0.15, output: 0.6 },
  "openai/o3-mini-high": { input: 1.1, output: 4.4 },

  // Anthropic flagships
  "anthropic/claude-opus-4.7": { input: 15.0, output: 75.0 },
  "anthropic/claude-sonnet-4.6": { input: 3.0, output: 15.0 },
  "anthropic/claude-haiku-4.5": { input: 1.0, output: 5.0 },

  // Google
  "google/gemini-3-pro-preview": { input: 10.0, output: 40.0 },
  "google/gemini-2.5-pro": { input: 1.25, output: 10.0 },
  "google/gemini-2.5-flash": { input: 0.3, output: 2.5 },
  "google/gemini-2.5-flash-image": { input: 0.3, output: 2.5 },

  // xAI
  "grok/grok-4-fast-reasoning": { input: 0.2, output: 0.5 },

  // DeepSeek (commonly picked by auto-router for cost)
  "deepseek/deepseek-v4-flash": { input: 0.1, output: 0.4 },
  "deepseek/deepseek-chat": { input: 0.27, output: 1.1 },
};

/**
 * Compute USD cost of one call. Falls back to a conservative estimate
 * (gpt-4o-mini pricing) for unknown models, so the UI never shows $0 for
 * a real call. Unknown models also get flagged via the `estimated` flag.
 */
export function priceCall(
  model: string,
  inputTokens: number,
  outputTokens: number,
): { usd: number; estimated: boolean } {
  const price = PRICES[model];
  if (!price) {
    const fallback = PRICES["openai/gpt-4o-mini"];
    return {
      usd: (inputTokens * fallback.input + outputTokens * fallback.output) / 1_000_000,
      estimated: true,
    };
  }
  return {
    usd: (inputTokens * price.input + outputTokens * price.output) / 1_000_000,
    estimated: false,
  };
}

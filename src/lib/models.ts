/** Premium models offered in the baseline dropdown. */
export const BASELINE_MODELS = [
  { slug: "openai/gpt-5", label: "GPT-5", provider: "OpenAI" },
  { slug: "anthropic/claude-opus-4.7", label: "Claude Opus 4.7", provider: "Anthropic" },
  { slug: "google/gemini-3-pro-preview", label: "Gemini 3 Pro", provider: "Google" },
] as const;

export const AUTO_MODEL = "orcarouter/auto";

export const DEFAULT_PROMPT = `Summarize this product team meeting into:
1) Key decisions
2) Action items with owners
3) Open questions

Transcript:

Maya (PM): Welcome everyone. Today we need to lock the scope for the Q3 onboarding revamp. Raj, where are we on the funnel data?

Raj (Data): Pulled the last 90 days. New-user activation is sitting at 41%, down from 48% in Q1. The biggest drop-off is the workspace-creation step — we lose 22% there.

Maya: That's worse than we thought. Sam, what does design have for that step?

Sam (Design): We have two prototypes. Option A reduces the form from seven fields to three with progressive disclosure. Option B uses a template gallery so users pick a workspace type first, then fill in details.

Lee (Eng): Option B is more work — probably three sprints versus one and a half for A. We'd also need to backfill templates for existing customers.

Maya: What does the data say, Raj?

Raj: Users who pick a template in the current flow activate at 67%. Users who skip templates activate at 34%. Templates clearly correlate, but we don't know if it's causal.

Sam: Option B forces the template choice up front, which would test the causation question.

Lee: Caveat — if we don't have templates ready for every segment by launch, we'll have a worse experience than today for some users.

Maya: OK. Decision: ship Option B, but gate it behind a feature flag and only enable for segments where we have at least three quality templates. Sam, can you scope the template-coverage matrix by Friday? Lee, three-sprint estimate — can we hit a July 28 launch?

Lee: Tight but yes, if QA starts in sprint 2.

Maya: Raj, please set up a holdout group so we can measure activation lift cleanly. Last thing — pricing wants to know if we're touching the paywall step. We're not, right?

Sam: Correct, paywall is unchanged in this scope.

Maya: Great. Let's wrap.`;

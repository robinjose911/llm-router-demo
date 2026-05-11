import type { CallResult } from "@/lib/orca";

type Props = {
  title: string;
  subtitle: string;
  state: "idle" | "loading" | "ready" | "error";
  result?: CallResult;
  error?: string;
  /** Show resolved-model pill (true for the Auto card, false for Baseline). */
  showResolvedBadge?: boolean;
};

const usd = (n: number) =>
  n < 0.01
    ? `$${n.toFixed(5)}`
    : n.toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 4,
        maximumFractionDigits: 4,
      });

export function ResultCard({
  title,
  subtitle,
  state,
  result,
  error,
  showResolvedBadge,
}: Props) {
  return (
    <div className="card flex flex-col gap-4 min-h-[380px]">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display font-bold text-xl text-gray-900">{title}</h3>
          <p className="font-sans text-sm text-gray-500 mt-0.5">{subtitle}</p>
        </div>
        {state === "ready" && result && (
          <span
            className={
              "shrink-0 rounded-full px-3 py-1 font-mono text-xs font-medium " +
              (showResolvedBadge
                ? "bg-blue-light text-blue"
                : "bg-gray-100 text-gray-700")
            }
            title={showResolvedBadge ? "Model picked by OrcaRouter Auto" : "Model called"}
          >
            {result.resolvedModel}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex-1 rounded-md bg-gray-100 p-4 overflow-auto min-h-[200px]">
        {state === "idle" && (
          <p className="font-sans text-sm text-gray-400">
            Response will appear here after you hit Execute.
          </p>
        )}
        {state === "loading" && (
          <div className="flex items-center gap-2 text-gray-500">
            <span className="inline-block h-2 w-2 rounded-full bg-blue animate-pulse" />
            <span className="font-sans text-sm">Calling…</span>
          </div>
        )}
        {state === "error" && (
          <p className="font-sans text-sm text-red whitespace-pre-wrap">{error}</p>
        )}
        {state === "ready" && result && (
          <pre className="font-sans text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
            {result.content}
          </pre>
        )}
      </div>

      {/* Footer stats */}
      {state === "ready" && result && (
        <div className="grid grid-cols-3 gap-3 pt-2 border-t border-gray-200">
          <Stat
            label="Tokens"
            value={`${result.promptTokens}→${result.completionTokens}`}
          />
          <Stat label="Latency" value={`${result.latencyMs} ms`} />
          <Stat
            label="Cost"
            value={usd(result.costUsd)}
            hint={result.costEstimated ? "est." : undefined}
            emphasized
          />
        </div>
      )}
    </div>
  );
}

function Stat({
  label,
  value,
  hint,
  emphasized,
}: {
  label: string;
  value: string;
  hint?: string;
  emphasized?: boolean;
}) {
  return (
    <div>
      <div className="eyebrow !bg-transparent !text-gray-500 !px-0 !py-0">
        {label}
      </div>
      <div
        className={
          "font-mono font-semibold " +
          (emphasized ? "text-base text-gray-900" : "text-sm text-gray-800")
        }
      >
        {value}
        {hint && (
          <span className="ml-1 font-sans text-xs text-gray-400">{hint}</span>
        )}
      </div>
    </div>
  );
}

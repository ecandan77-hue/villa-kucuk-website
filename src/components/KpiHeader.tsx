"use client";

import {
  CalculationResult,
  formatGBP,
  GROWTH_RATES,
  rateKey,
} from "@/utils/calculations";

interface KpiHeaderProps {
  result: CalculationResult;
  activeRate: number;
}

function Card({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string;
  sub?: string;
  accent?: "olive" | "terracotta";
}) {
  const bar =
    accent === "terracotta"
      ? "before:bg-terracotta"
      : accent === "olive"
        ? "before:bg-olive"
        : "before:bg-charcoal/20";
  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-charcoal/10 bg-linen p-4 before:absolute before:left-0 before:top-0 before:h-full before:w-1 ${bar}`}
    >
      <p className="text-xs font-medium uppercase tracking-wider text-charcoal/50">
        {label}
      </p>
      <p className="mt-1 font-serif text-2xl text-charcoal sm:text-3xl">
        {value}
      </p>
      {sub && <p className="mt-1 text-xs text-charcoal/50">{sub}</p>}
    </div>
  );
}

export default function KpiHeader({ result, activeRate }: KpiHeaderProps) {
  const k = rateKey(activeRate);
  const final = result.summary.finalByTrack[k];
  const { summary, inputs } = result;

  const payoff =
    summary.mortgagePayoffLabel && summary.mortgagePayoffAge !== null
      ? `${summary.mortgagePayoffLabel} · age ${summary.mortgagePayoffAge.toFixed(0)}`
      : "Not cleared in term";

  // Spread between the most pessimistic and optimistic tracks at the horizon.
  const lowKey = rateKey(GROWTH_RATES[0]);
  const highKey = rateKey(GROWTH_RATES[GROWTH_RATES.length - 1]);
  const spread =
    summary.finalByTrack[highKey].netWealth -
    summary.finalByTrack[lowKey].netWealth;

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <Card
        label={`Net wealth at ${inputs.endAge}`}
        value={formatGBP(final.netWealth)}
        sub={`@ ${Math.round(activeRate * 100)}% growth`}
        accent="olive"
      />
      <Card
        label="Pension pot"
        value={formatGBP(final.pensionPot)}
        sub={`from ${formatGBP(inputs.pensionStart)} today`}
      />
      <Card
        label="ISA assets"
        value={formatGBP(final.isaPot)}
        sub={`from ${formatGBP(inputs.isaStart)} today`}
        accent="terracotta"
      />
      <Card
        label="Mortgage cleared"
        value={summary.mortgagePayoffLabel ?? "—"}
        sub={payoff !== "Not cleared in term" ? payoff : "Not cleared in term"}
      />
      <div className="col-span-2 lg:col-span-4">
        <p className="text-xs text-charcoal/45">
          Scenario range at age {inputs.endAge}:{" "}
          <span className="text-charcoal/70">
            {formatGBP(summary.finalByTrack[lowKey].netWealth)}
          </span>{" "}
          (4%) →{" "}
          <span className="text-charcoal/70">
            {formatGBP(summary.finalByTrack[highKey].netWealth)}
          </span>{" "}
          (10%), a spread of {formatGBP(spread)}.
        </p>
      </div>
    </div>
  );
}

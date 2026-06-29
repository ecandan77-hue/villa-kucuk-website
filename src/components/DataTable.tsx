"use client";

import { useState } from "react";
import { CalculationResult, formatGBP, rateKey } from "@/utils/calculations";

interface DataTableProps {
  result: CalculationResult;
  activeRate: number;
}

type Granularity = "annual" | "monthly";

export default function DataTable({ result, activeRate }: DataTableProps) {
  const [open, setOpen] = useState(false);
  const [granularity, setGranularity] = useState<Granularity>("annual");
  const k = rateKey(activeRate);

  // Annual view shows the December (or final) snapshot of each calendar year.
  const rows =
    granularity === "monthly"
      ? result.months
      : result.months.filter(
          (m, i) =>
            m.month === 12 ||
            i === result.months.length - 1 ||
            i === 0,
        );

  return (
    <div className="rounded-lg border border-charcoal/10 bg-linen">
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="inline-flex items-center gap-2 text-sm font-medium text-charcoal"
        >
          <span
            className={`inline-block transition-transform ${open ? "rotate-90" : ""}`}
            aria-hidden
          >
            ▸
          </span>
          {open ? "Hide" : "Show"} detailed data
        </button>

        {open && (
          <div className="inline-flex rounded-md border border-charcoal/15 p-0.5 text-xs">
            {(["annual", "monthly"] as Granularity[]).map((g) => (
              <button
                key={g}
                onClick={() => setGranularity(g)}
                className={`rounded px-2.5 py-1 capitalize transition ${
                  granularity === g
                    ? "bg-olive text-linen"
                    : "text-charcoal/60 hover:text-charcoal"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        )}
      </div>

      {open && (
        <div className="max-h-[28rem] overflow-auto border-t border-charcoal/10">
          <table className="w-full min-w-[640px] border-collapse text-right text-sm">
            <thead className="sticky top-0 bg-linen text-xs uppercase tracking-wide text-charcoal/50">
              <tr className="[&>th]:px-3 [&>th]:py-2">
                <th className="text-left">Period</th>
                <th className="text-left">Age</th>
                <th>Salary</th>
                <th>Pension in/mo</th>
                <th>ISA in/mo</th>
                <th>Mortgage</th>
                <th>Pension pot</th>
                <th>ISA pot</th>
                <th>Net wealth</th>
              </tr>
            </thead>
            <tbody className="text-charcoal/80">
              {rows.map((m) => (
                <tr
                  key={m.monthIndex}
                  className="border-t border-charcoal/5 [&>td]:px-3 [&>td]:py-1.5 hover:bg-olive/5"
                >
                  <td className="text-left whitespace-nowrap">{m.label}</td>
                  <td className="text-left">{m.age}</td>
                  <td>{formatGBP(m.annualSalary)}</td>
                  <td>{formatGBP(m.monthlyPensionContribution)}</td>
                  <td>{formatGBP(m.monthlyIsaContribution)}</td>
                  <td
                    className={
                      m.mortgageCleared ? "text-olive" : "text-charcoal/80"
                    }
                  >
                    {formatGBP(m.mortgageBalance)}
                  </td>
                  <td>{formatGBP(m.tracks[k].pensionPot)}</td>
                  <td>{formatGBP(m.tracks[k].isaPot)}</td>
                  <td className="font-medium text-charcoal">
                    {formatGBP(m.tracks[k].netWealth)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

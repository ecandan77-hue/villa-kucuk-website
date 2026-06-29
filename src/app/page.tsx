"use client";

import { useState } from "react";
import SidebarInputs from "@/components/SidebarInputs";
import KpiHeader from "@/components/KpiHeader";
import WealthChart from "@/components/WealthChart";
import DataTable from "@/components/DataTable";
import { useWealthCalculator } from "@/hooks/useWealthCalculator";
import { GROWTH_RATES } from "@/utils/calculations";

export default function Page() {
  const { draft, result, isDirty, updateField, calculate, reset } =
    useWealthCalculator();
  const [activeRate, setActiveRate] = useState<number>(GROWTH_RATES[1]); // 8%
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleCalculate = () => {
    calculate();
    setSidebarOpen(false); // close the mobile drawer on calculate
  };

  return (
    <div className="min-h-screen bg-linen">
      {/* Top bar */}
      <header className="border-b border-charcoal/10 bg-linen/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <h1 className="font-serif text-xl text-charcoal sm:text-2xl">
              Wealth Projection
            </h1>
            <p className="text-xs text-charcoal/50">
              Pension, ISA &amp; mortgage modelled from age{" "}
              {result.inputs.startAge} to {result.inputs.endAge}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="rounded-md border border-charcoal/15 px-3 py-2 text-sm text-charcoal transition hover:border-olive lg:hidden"
          >
            Adjust assumptions
          </button>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 sm:px-6">
        {/* Desktop sidebar */}
        <aside className="hidden w-80 shrink-0 lg:block">
          <div className="sticky top-6 max-h-[calc(100vh-3rem)] rounded-lg border border-charcoal/10 bg-linen p-5">
            <h2 className="mb-4 font-serif text-lg text-charcoal">
              Assumptions
            </h2>
            <SidebarInputs
              draft={draft}
              isDirty={isDirty}
              onChange={updateField}
              onCalculate={handleCalculate}
              onReset={reset}
            />
          </div>
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1 space-y-6">
          <KpiHeader result={result} activeRate={activeRate} />
          <WealthChart
            result={result}
            activeRate={activeRate}
            onRateChange={setActiveRate}
          />
          <DataTable result={result} activeRate={activeRate} />
          <p className="text-center text-xs text-charcoal/40">
            Projections are illustrative only and not financial advice.
          </p>
        </main>
      </div>

      {/* Mobile slide-up panel */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-charcoal/40"
            onClick={() => setSidebarOpen(false)}
            aria-hidden
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[88vh] rounded-t-2xl bg-linen p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-lg text-charcoal">Assumptions</h2>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close"
                className="rounded-md px-2 py-1 text-charcoal/60 hover:text-charcoal"
              >
                ✕
              </button>
            </div>
            <div className="max-h-[72vh] overflow-y-auto">
              <SidebarInputs
                draft={draft}
                isDirty={isDirty}
                onChange={updateField}
                onCalculate={handleCalculate}
                onReset={reset}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

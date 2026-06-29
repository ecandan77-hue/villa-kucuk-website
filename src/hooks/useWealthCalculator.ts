"use client";

import { useCallback, useMemo, useState } from "react";
import {
  CalculationResult,
  CalculatorInputs,
  DEFAULT_INPUTS,
  runCalculation,
} from "@/utils/calculations";

/**
 * useWealthCalculator
 *
 * Holds two separate copies of the inputs:
 *
 *   - `draft`: what the sidebar is currently editing. Mutating these does NOT
 *     recompute the projection, so the dashboard stays still while the user
 *     types.
 *   - `committed`: the inputs the visible result was last computed from. The
 *     projection is memoised against this object, so it only re-runs when the
 *     user explicitly presses "Calculate" (which copies draft -> committed).
 *
 * This satisfies the requirement that editing numbers must not update the
 * screen until the dedicated Calculate button is clicked.
 */
export function useWealthCalculator(initial: CalculatorInputs = DEFAULT_INPUTS) {
  const [draft, setDraft] = useState<CalculatorInputs>(initial);
  const [committed, setCommitted] = useState<CalculatorInputs>(initial);

  // Recomputes only when `committed` changes identity (i.e. on Calculate).
  const result: CalculationResult = useMemo(
    () => runCalculation(committed),
    [committed],
  );

  /** Update a single draft field without touching the visible result. */
  const updateField = useCallback(
    <K extends keyof CalculatorInputs>(key: K, value: CalculatorInputs[K]) => {
      setDraft((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  /** Promote the draft to committed, triggering a single recalculation. */
  const calculate = useCallback(() => {
    setCommitted({ ...draft });
  }, [draft]);

  /** Restore both draft and committed to the supplied defaults. */
  const reset = useCallback(() => {
    setDraft(initial);
    setCommitted(initial);
  }, [initial]);

  // True when the draft has diverged from what's currently displayed, so the
  // UI can nudge the user to press Calculate.
  const isDirty = useMemo(
    () => !shallowEqualInputs(draft, committed),
    [draft, committed],
  );

  return {
    draft,
    committed,
    result,
    isDirty,
    updateField,
    calculate,
    reset,
  };
}

function shallowEqualInputs(
  a: CalculatorInputs,
  b: CalculatorInputs,
): boolean {
  const keys = Object.keys(a) as (keyof CalculatorInputs)[];
  return keys.every((k) => a[k] === b[k]);
}

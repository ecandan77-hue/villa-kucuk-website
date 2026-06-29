"use client";

import { CalculatorInputs } from "@/utils/calculations";

interface SidebarInputsProps {
  draft: CalculatorInputs;
  isDirty: boolean;
  onChange: <K extends keyof CalculatorInputs>(
    key: K,
    value: CalculatorInputs[K],
  ) => void;
  onCalculate: () => void;
  onReset: () => void;
}

/** A labelled numeric input. `percent` fields are stored as decimals. */
function Field({
  label,
  value,
  onValue,
  prefix,
  suffix,
  percent,
  step,
  min,
}: {
  label: string;
  value: number;
  onValue: (v: number) => void;
  prefix?: string;
  suffix?: string;
  percent?: boolean;
  step?: number;
  min?: number;
}) {
  const display = percent ? +(value * 100).toFixed(2) : value;
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium tracking-wide text-charcoal/60">
        {label}
      </span>
      <div className="flex items-center rounded-md border border-charcoal/15 bg-linen focus-within:border-olive focus-within:ring-1 focus-within:ring-olive">
        {prefix && (
          <span className="pl-3 text-sm text-charcoal/40">{prefix}</span>
        )}
        <input
          type="number"
          inputMode="decimal"
          step={step ?? (percent ? 0.1 : 1)}
          min={min}
          value={Number.isFinite(display) ? display : ""}
          onChange={(e) => {
            const raw = e.target.value === "" ? 0 : Number(e.target.value);
            onValue(percent ? raw / 100 : raw);
          }}
          className="w-full bg-transparent px-3 py-2 text-sm text-charcoal outline-none"
        />
        {suffix && (
          <span className="pr-3 text-sm text-charcoal/40">{suffix}</span>
        )}
      </div>
    </label>
  );
}

function Group({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h3 className="font-serif text-base text-charcoal">{title}</h3>
      <div className="grid grid-cols-2 gap-3">{children}</div>
    </section>
  );
}

export default function SidebarInputs({
  draft,
  isDirty,
  onChange,
  onCalculate,
  onReset,
}: SidebarInputsProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 space-y-7 overflow-y-auto pr-1">
        <Group title="Timeline">
          <Field
            label="Start age"
            value={draft.startAge}
            onValue={(v) => onChange("startAge", v)}
          />
          <Field
            label="End age"
            value={draft.endAge}
            onValue={(v) => onChange("endAge", v)}
          />
          <Field
            label="Start year"
            value={draft.startYear}
            onValue={(v) => onChange("startYear", v)}
          />
          <Field
            label="Start month"
            value={draft.startMonth}
            min={1}
            onValue={(v) => onChange("startMonth", v)}
          />
        </Group>

        <Group title="Income &amp; pension">
          <Field
            label="Gross salary"
            prefix="£"
            value={draft.annualSalary}
            step={1000}
            onValue={(v) => onChange("annualSalary", v)}
          />
          <Field
            label="Salary growth"
            suffix="%"
            percent
            value={draft.salaryGrowthRate}
            onValue={(v) => onChange("salaryGrowthRate", v)}
          />
          <Field
            label="Pension (start)"
            prefix="£"
            step={1000}
            value={draft.pensionStart}
            onValue={(v) => onChange("pensionStart", v)}
          />
          <Field
            label="Base contrib./yr"
            prefix="£"
            step={1000}
            value={draft.baseAnnualPension}
            onValue={(v) => onChange("baseAnnualPension", v)}
          />
          <Field
            label="Annual allowance"
            prefix="£"
            step={1000}
            value={draft.annualPensionAllowance}
            onValue={(v) => onChange("annualPensionAllowance", v)}
          />
          <Field
            label="ISA (start)"
            prefix="£"
            step={1000}
            value={draft.isaStart}
            onValue={(v) => onChange("isaStart", v)}
          />
        </Group>

        <Group title="Mortgage">
          <Field
            label="Balance (start)"
            prefix="£"
            step={1000}
            value={draft.mortgageStart}
            onValue={(v) => onChange("mortgageStart", v)}
          />
          <Field
            label="Interest rate"
            suffix="%"
            percent
            step={0.01}
            value={draft.mortgageRate}
            onValue={(v) => onChange("mortgageRate", v)}
          />
          <Field
            label="Monthly payment"
            prefix="£"
            step={50}
            value={draft.monthlyPayment}
            onValue={(v) => onChange("monthlyPayment", v)}
          />
        </Group>

        <details className="group">
          <summary className="cursor-pointer select-none font-serif text-base text-charcoal marker:text-olive">
            NI policy (April 2029)
          </summary>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Field
              label="NI threshold/yr"
              prefix="£"
              step={500}
              value={draft.niThreshold}
              onValue={(v) => onChange("niThreshold", v)}
            />
            <Field
              label="Policy year"
              value={draft.niPolicyYear}
              onValue={(v) => onChange("niPolicyYear", v)}
            />
            <Field
              label="Employee NI"
              suffix="%"
              percent
              value={draft.niEmployeeRate}
              onValue={(v) => onChange("niEmployeeRate", v)}
            />
            <Field
              label="Employer NI"
              suffix="%"
              percent
              value={draft.niEmployerRate}
              onValue={(v) => onChange("niEmployerRate", v)}
            />
            <Field
              label="Policy month"
              value={draft.niPolicyMonth}
              min={1}
              onValue={(v) => onChange("niPolicyMonth", v)}
            />
          </div>
        </details>
      </div>

      <div className="mt-6 space-y-2 border-t border-charcoal/10 pt-4">
        {isDirty && (
          <p className="text-center text-xs text-terracotta">
            Assumptions changed — recalculate to update.
          </p>
        )}
        <button
          type="button"
          onClick={onCalculate}
          className="w-full rounded-md bg-olive px-4 py-3 text-sm font-medium tracking-wide text-linen transition hover:bg-olive/90 focus:outline-none focus:ring-2 focus:ring-olive/50"
        >
          Calculate
        </button>
        <button
          type="button"
          onClick={onReset}
          className="w-full rounded-md px-4 py-2 text-xs text-charcoal/50 transition hover:text-charcoal"
        >
          Reset to defaults
        </button>
      </div>
    </div>
  );
}

/**
 * calculations.ts
 *
 * Pure, framework-agnostic financial engine for the Wealth Calculator.
 *
 * It models a month-by-month projection from a starting age (default 49) to a
 * target age (default 60), producing three parallel "growth tracks" (4%, 8%
 * and 10% annual compounding) for the combined pension + ISA portfolio.
 *
 * The rules implemented here are intentionally explicit so the logic can be
 * audited line by line:
 *
 *   1. Salary rises 2% every year and 100% of that raise is sacrificed into
 *      the pension (the take-home salary therefore stays flat in nominal
 *      terms; the uplift compounds inside the pension).
 *
 *   2. From April 2029 a policy change applies National Insurance to salary
 *      sacrifice above £2,000/year (2% employee + 15% employer = 17%). That
 *      17% is treated as leakage on the excess, reducing the net amount that
 *      actually lands in the pension.
 *
 *   3. The mortgage amortises monthly at 4.13% APR with a fixed £3,300
 *      payment. The engine finds the exact month the balance clears.
 *
 *   4. Once the mortgage clears, the freed £3,300/month is redirected: first
 *      to top the pension up to its annual allowance, then the remaining
 *      surplus (~£31,788/year with the defaults) flows into the ISA.
 *
 *   5. Net wealth for each track = (Pension Pot + ISA Assets) − Mortgage
 *      Balance. The mortgage balance is shared across tracks; only the
 *      invested pots compound at the differing growth rates.
 *
 * Nothing here touches React — it is deterministic and unit-testable.
 */

/** The three compounding scenarios, keyed by their integer percentage. */
export const GROWTH_RATES = [0.04, 0.08, 0.1] as const;
export type GrowthRate = (typeof GROWTH_RATES)[number];

/** Stable string key for a growth rate, e.g. 0.08 -> "8". */
export const rateKey = (rate: number): string => String(Math.round(rate * 100));

export interface CalculatorInputs {
  /** Age at the first simulated month. */
  startAge: number;
  /** Age at the final simulated month (inclusive). */
  endAge: number;
  /** Calendar year of the first simulated month. */
  startYear: number;
  /** Calendar month (1-12) of the first simulated month. */
  startMonth: number;

  /** Gross base salary before any sacrifice, in £/year. */
  annualSalary: number;
  /** Annual salary growth rate, e.g. 0.02 for 2%. */
  salaryGrowthRate: number;

  /** Opening pension pot value, in £. */
  pensionStart: number;
  /** Existing baseline pension contribution (employer + employee), £/year. */
  baseAnnualPension: number;
  /** Annual pension allowance / contribution ceiling, in £. */
  annualPensionAllowance: number;

  /** Opening ISA value, in £. */
  isaStart: number;

  /** Opening mortgage balance, in £. */
  mortgageStart: number;
  /** Mortgage interest rate (APR), e.g. 0.0413 for 4.13%. */
  mortgageRate: number;
  /** Fixed monthly mortgage payment, in £. */
  monthlyPayment: number;

  /** Salary-sacrifice amount (£/year) below which no NI is charged. */
  niThreshold: number;
  /** Employee NI rate applied to sacrifice above the threshold. */
  niEmployeeRate: number;
  /** Employer NI rate applied to sacrifice above the threshold. */
  niEmployerRate: number;
  /** Calendar year the NI policy takes effect. */
  niPolicyYear: number;
  /** Calendar month (1-12) the NI policy takes effect. */
  niPolicyMonth: number;
}

/** Sensible, illustrative defaults that reproduce the PDR's milestones. */
export const DEFAULT_INPUTS: CalculatorInputs = {
  startAge: 49,
  endAge: 60,
  startYear: 2026,
  startMonth: 1,

  annualSalary: 90000,
  salaryGrowthRate: 0.02,

  pensionStart: 350000,
  baseAnnualPension: 44000,
  annualPensionAllowance: 60000,

  isaStart: 50000,

  mortgageStart: 180000,
  mortgageRate: 0.0413,
  monthlyPayment: 3300,

  niThreshold: 2000,
  niEmployeeRate: 0.02,
  niEmployerRate: 0.15,
  niPolicyYear: 2029,
  niPolicyMonth: 4,
};

/** Per-track pot values for a single simulated month. */
export interface TrackState {
  pensionPot: number;
  isaPot: number;
  netWealth: number;
}

/** A single simulated month. */
export interface MonthlyState {
  monthIndex: number;
  year: number;
  month: number; // 1-12
  /** Short display label, e.g. "Apr 2029". */
  label: string;
  /** Integer age at this month. */
  age: number;
  /** Fractional age, useful for the x-axis. */
  ageDecimal: number;

  annualSalary: number;
  /** Gross salary sacrifice this year (cumulative raises), £/year. */
  annualSacrifice: number;
  /** Net pension contribution this month (base + sacrifice + top-up), £. */
  monthlyPensionContribution: number;
  /** ISA contribution this month, £. */
  monthlyIsaContribution: number;

  mortgageBalance: number;
  mortgagePaid: number;
  mortgageCleared: boolean;
  /** Whether NI leakage was applied to the sacrifice this month. */
  niApplied: boolean;

  /** Per-track pots, keyed by rateKey ("4" | "8" | "10"). */
  tracks: Record<string, TrackState>;
}

export interface CalculationSummary {
  /** Month index at which the mortgage first hit zero, or null if never. */
  mortgagePayoffMonthIndex: number | null;
  mortgagePayoffLabel: string | null;
  mortgagePayoffAge: number | null;
  /** Final values at the last simulated month, per track. */
  finalByTrack: Record<
    string,
    { pensionPot: number; isaPot: number; netWealth: number }
  >;
  /** Total contributed across the whole projection (track-independent). */
  totalPensionContributions: number;
  totalIsaContributions: number;
}

export interface CalculationResult {
  inputs: CalculatorInputs;
  months: MonthlyState[];
  summary: CalculationSummary;
}

const MONTH_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** Advance a (year, month) pair by `offset` whole months. month is 1-12. */
function addMonths(
  year: number,
  month: number,
  offset: number,
): { year: number; month: number } {
  // Convert to a zero-based absolute month count, shift, convert back.
  const zeroBased = (year * 12 + (month - 1)) + offset;
  return { year: Math.floor(zeroBased / 12), month: (zeroBased % 12) + 1 };
}

/** True if (year, month) is on or after (policyYear, policyMonth). */
function isOnOrAfter(
  year: number,
  month: number,
  policyYear: number,
  policyMonth: number,
): boolean {
  return year * 12 + month >= policyYear * 12 + policyMonth;
}

/**
 * Compute the net (post-NI) pension contribution derived from the salary
 * sacrifice for a given year, applying NI leakage on the excess above the
 * threshold once the policy is live.
 */
export function netSacrifice(
  annualSacrifice: number,
  niActive: boolean,
  inputs: Pick<
    CalculatorInputs,
    "niThreshold" | "niEmployeeRate" | "niEmployerRate"
  >,
): number {
  if (!niActive || annualSacrifice <= inputs.niThreshold) {
    return annualSacrifice;
  }
  const excess = annualSacrifice - inputs.niThreshold;
  const leakage = excess * (inputs.niEmployeeRate + inputs.niEmployerRate);
  return annualSacrifice - leakage;
}

/**
 * Run the full month-by-month projection.
 *
 * The contribution stream (pension + ISA) is identical across the three
 * growth tracks; only the compounding rate differs, so we evolve three pots
 * in lockstep. The mortgage balance is independent of investment growth and
 * therefore shared.
 */
export function runCalculation(inputs: CalculatorInputs): CalculationResult {
  const totalMonths = Math.max(
    0,
    Math.round((inputs.endAge - inputs.startAge) * 12),
  );

  // Per-track pots, initialised to opening balances.
  const pension: Record<string, number> = {};
  const isa: Record<string, number> = {};
  for (const r of GROWTH_RATES) {
    pension[rateKey(r)] = inputs.pensionStart;
    isa[rateKey(r)] = inputs.isaStart;
  }

  let mortgageBalance = inputs.mortgageStart;
  let payoffMonthIndex: number | null = null;
  let totalPensionContributions = 0;
  let totalIsaContributions = 0;

  const months: MonthlyState[] = [];

  for (let m = 0; m <= totalMonths; m++) {
    const { year, month } = addMonths(inputs.startYear, inputs.startMonth, m);
    const ageDecimal = inputs.startAge + m / 12;
    const niActive = isOnOrAfter(
      year,
      month,
      inputs.niPolicyYear,
      inputs.niPolicyMonth,
    );

    // Salary raises land on each 12-month anniversary: months 1-12 sit in
    // year 0 (no raise yet), 13-24 in year 1, and so on.
    const yearsCompleted = m === 0 ? 0 : Math.floor((m - 1) / 12);
    const annualSalary =
      inputs.annualSalary * Math.pow(1 + inputs.salaryGrowthRate, yearsCompleted);
    const annualSacrifice = annualSalary - inputs.annualSalary;
    const niApplied = niActive && annualSacrifice > inputs.niThreshold;

    let monthlyPensionContribution = 0;
    let monthlyIsaContribution = 0;
    let mortgagePaid = 0;

    if (m > 0) {
      // ---- Mortgage amortisation -------------------------------------
      let freedFromMortgage = 0;
      if (mortgageBalance > 0) {
        const interest = mortgageBalance * (inputs.mortgageRate / 12);
        const due = mortgageBalance + interest;
        mortgagePaid = Math.min(inputs.monthlyPayment, due);
        mortgageBalance = due - mortgagePaid;
        if (mortgageBalance <= 0.005) {
          mortgageBalance = 0;
          if (payoffMonthIndex === null) payoffMonthIndex = m;
        }
        // Any part of the £3,300 not consumed by the final payment is freed.
        freedFromMortgage = inputs.monthlyPayment - mortgagePaid;
      } else {
        // Mortgage already gone — the whole payment is available to invest.
        freedFromMortgage = inputs.monthlyPayment;
      }

      // ---- Pension contribution stream -------------------------------
      const effectiveAnnualSacrifice = netSacrifice(
        annualSacrifice,
        niActive,
        inputs,
      );
      const baseMonthly = inputs.baseAnnualPension / 12;
      const sacrificeMonthly = effectiveAnnualSacrifice / 12;

      // Redirect freed mortgage budget: pension first (up to the annual
      // allowance room), then the surplus into the ISA.
      const committedAnnualPension =
        inputs.baseAnnualPension + effectiveAnnualSacrifice;
      const annualRoomRaw = inputs.annualPensionAllowance - committedAnnualPension;
      const monthlyRoom = Math.max(0, annualRoomRaw) / 12;
      const pensionTopUp = Math.min(freedFromMortgage, monthlyRoom);
      const isaContribution = freedFromMortgage - pensionTopUp;

      monthlyPensionContribution = baseMonthly + sacrificeMonthly + pensionTopUp;
      monthlyIsaContribution = isaContribution;

      totalPensionContributions += monthlyPensionContribution;
      totalIsaContributions += monthlyIsaContribution;

      // ---- Compound each growth track --------------------------------
      for (const r of GROWTH_RATES) {
        const k = rateKey(r);
        const monthlyGrowth = r / 12;
        pension[k] = pension[k] * (1 + monthlyGrowth) + monthlyPensionContribution;
        isa[k] = isa[k] * (1 + monthlyGrowth) + monthlyIsaContribution;
      }
    }

    // ---- Snapshot ----------------------------------------------------
    const tracks: Record<string, TrackState> = {};
    for (const r of GROWTH_RATES) {
      const k = rateKey(r);
      tracks[k] = {
        pensionPot: pension[k],
        isaPot: isa[k],
        netWealth: pension[k] + isa[k] - mortgageBalance,
      };
    }

    months.push({
      monthIndex: m,
      year,
      month,
      label: `${MONTH_LABELS[month - 1]} ${year}`,
      age: Math.floor(ageDecimal + 1e-9),
      ageDecimal,
      annualSalary,
      annualSacrifice,
      monthlyPensionContribution,
      monthlyIsaContribution,
      mortgageBalance,
      mortgagePaid,
      mortgageCleared: mortgageBalance <= 0,
      niApplied,
      tracks,
    });
  }

  // ---- Summary -------------------------------------------------------
  const last = months[months.length - 1];
  const finalByTrack: CalculationSummary["finalByTrack"] = {};
  for (const r of GROWTH_RATES) {
    const k = rateKey(r);
    finalByTrack[k] = {
      pensionPot: last.tracks[k].pensionPot,
      isaPot: last.tracks[k].isaPot,
      netWealth: last.tracks[k].netWealth,
    };
  }

  const payoff =
    payoffMonthIndex !== null ? months[payoffMonthIndex] : null;

  return {
    inputs,
    months,
    summary: {
      mortgagePayoffMonthIndex: payoffMonthIndex,
      mortgagePayoffLabel: payoff ? payoff.label : null,
      mortgagePayoffAge: payoff ? payoff.ageDecimal : null,
      finalByTrack,
      totalPensionContributions,
      totalIsaContributions,
    },
  };
}

/** Format a number as GBP with no decimals, e.g. £1,234,567. */
export function formatGBP(value: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(value);
}

/** Compact GBP for axis ticks, e.g. £1.2m / £840k. */
export function formatGBPCompact(value: number): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  if (abs >= 1_000_000) return `${sign}£${(abs / 1_000_000).toFixed(1)}m`;
  if (abs >= 1_000) return `${sign}£${Math.round(abs / 1_000)}k`;
  return `${sign}£${Math.round(abs)}`;
}

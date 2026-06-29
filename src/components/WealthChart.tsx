"use client";

import {
  Area,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  CalculationResult,
  formatGBP,
  formatGBPCompact,
  GROWTH_RATES,
  rateKey,
} from "@/utils/calculations";

interface WealthChartProps {
  result: CalculationResult;
  activeRate: number;
  onRateChange: (rate: number) => void;
}

const COLORS = {
  pension: "#7a8b76", // olive
  isa: "#c28f70", // terracotta
  net: "#1a1a1a", // charcoal
};

interface ChartDatum {
  age: number;
  label: string;
  pension: number;
  isa: number;
  net: number;
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: ChartDatum }>;
}) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="rounded-md border border-charcoal/10 bg-linen/95 px-3 py-2 text-xs shadow-sm backdrop-blur">
      <p className="mb-1 font-medium text-charcoal">
        {d.label} · age {Math.floor(d.age)}
      </p>
      <p className="text-olive">Pension: {formatGBP(d.pension)}</p>
      <p className="text-terracotta">ISA: {formatGBP(d.isa)}</p>
      <p className="mt-1 border-t border-charcoal/10 pt-1 font-medium text-charcoal">
        Net wealth: {formatGBP(d.net)}
      </p>
    </div>
  );
}

export default function WealthChart({
  result,
  activeRate,
  onRateChange,
}: WealthChartProps) {
  const k = rateKey(activeRate);
  const data: ChartDatum[] = result.months.map((m) => ({
    age: m.ageDecimal,
    label: m.label,
    pension: Math.round(m.tracks[k].pensionPot),
    isa: Math.round(m.tracks[k].isaPot),
    net: Math.round(m.tracks[k].netWealth),
  }));

  const startAge = result.inputs.startAge;
  const endAge = result.inputs.endAge;
  const ticks: number[] = [];
  for (let a = Math.ceil(startAge); a <= endAge; a++) ticks.push(a);

  const payoffAge = result.summary.mortgagePayoffAge;

  return (
    <div className="rounded-lg border border-charcoal/10 bg-linen p-4 sm:p-5">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-lg text-charcoal">
            Projected wealth to age {endAge}
          </h2>
          <p className="text-xs text-charcoal/50">
            Stacked pension &amp; ISA, with net wealth after mortgage.
          </p>
        </div>

        {/* Growth-rate tabs */}
        <div
          role="tablist"
          aria-label="Growth model"
          className="inline-flex rounded-md border border-charcoal/15 bg-linen p-0.5"
        >
          {GROWTH_RATES.map((rate) => {
            const selected = rate === activeRate;
            return (
              <button
                key={rate}
                role="tab"
                aria-selected={selected}
                onClick={() => onRateChange(rate)}
                className={`rounded px-3 py-1.5 text-sm font-medium transition ${
                  selected
                    ? "bg-olive text-linen"
                    : "text-charcoal/60 hover:text-charcoal"
                }`}
              >
                {Math.round(rate * 100)}%
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-72 w-full sm:h-96">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 8, right: 8, bottom: 4, left: 4 }}
          >
            <defs>
              <linearGradient id="fillPension" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={COLORS.pension} stopOpacity={0.6} />
                <stop
                  offset="100%"
                  stopColor={COLORS.pension}
                  stopOpacity={0.15}
                />
              </linearGradient>
              <linearGradient id="fillIsa" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={COLORS.isa} stopOpacity={0.6} />
                <stop offset="100%" stopColor={COLORS.isa} stopOpacity={0.12} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#1a1a1a"
              strokeOpacity={0.08}
              vertical={false}
            />
            <XAxis
              dataKey="age"
              type="number"
              domain={[startAge, endAge]}
              ticks={ticks}
              tickFormatter={(v: number) => String(Math.round(v))}
              tick={{ fontSize: 12, fill: "#1a1a1a99" }}
              tickLine={false}
              axisLine={{ stroke: "#1a1a1a22" }}
              label={{
                value: "Age",
                position: "insideBottomRight",
                offset: -2,
                fontSize: 11,
                fill: "#1a1a1a66",
              }}
            />
            <YAxis
              tickFormatter={formatGBPCompact}
              tick={{ fontSize: 12, fill: "#1a1a1a99" }}
              tickLine={false}
              axisLine={false}
              width={56}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
              iconType="circle"
            />

            {payoffAge !== null && (
              <ReferenceLine
                x={payoffAge}
                stroke={COLORS.isa}
                strokeDasharray="4 4"
                label={{
                  value: "Mortgage cleared",
                  position: "insideTopLeft",
                  fontSize: 10,
                  fill: COLORS.isa,
                }}
              />
            )}

            <Area
              type="monotone"
              dataKey="pension"
              name="Pension"
              stackId="wealth"
              stroke={COLORS.pension}
              fill="url(#fillPension)"
              strokeWidth={1.5}
            />
            <Area
              type="monotone"
              dataKey="isa"
              name="ISA"
              stackId="wealth"
              stroke={COLORS.isa}
              fill="url(#fillIsa)"
              strokeWidth={1.5}
            />
            <Line
              type="monotone"
              dataKey="net"
              name="Net wealth"
              stroke={COLORS.net}
              strokeWidth={2}
              dot={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

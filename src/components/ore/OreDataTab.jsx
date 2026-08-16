import React from 'react';
import {
  Pickaxe,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  Percent,
  Layers,
  Clock,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Minus,
  Sparkles,
  Radio,
  Scale,
  CircleDot,
  IndianRupee,
} from 'lucide-react';
import {
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import {
  oreMetricsPreAlert,
  oreMetricsAccepted,
  oreInventoryMatrix,
  compositeOreFeedAverage,
  oreFeederTelemetryPreAlert,
  oreFeederTelemetryAccepted,
  oreChartDataPreAlert,
  oreChartDataAccepted,
} from '../../data/mockData';

const oreMetricIcons = {
  soc: Scale,
  efficiency_gap: IndianRupee,
  fe_recovery: Percent,
  ore_feed_rate: TrendingUp,
  ore_coal_ratio: CircleDot,
  discharge_fines: AlertOctagon,
};

function StatusBadge({ status, note, changed }) {
  if (changed) {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-300">
        <ArrowUpRight size={10} />
        {note}
      </span>
    );
  }

  const styles = {
    success: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    warning: 'bg-amber-50 text-amber-800 ring-amber-200',
    alert: 'bg-rose-50 text-rose-700 ring-rose-300 font-extrabold animate-pulse',
    neutral: 'bg-slate-100 text-slate-600 ring-slate-200',
  };

  const icons = {
    success: CheckCircle2,
    warning: AlertTriangle,
    alert: AlertTriangle,
    neutral: Minus,
  };

  const Icon = icons[status] || Minus;

  return (
    <span
      className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ring-1 ${styles[status] || styles.neutral}`}
    >
      <Icon size={10} />
      {note}
    </span>
  );
}

function OreHeroCard({ metric, accepted }) {
  const Icon = oreMetricIcons[metric.id] || Pickaxe;
  const isChanged = accepted && metric.changed;

  return (
    <div
      className={`
        bg-white rounded-xl border p-4 transition-all duration-300 animate-fade-in flex flex-col justify-between
        ${
          isChanged
            ? 'border-emerald-400 shadow-md shadow-emerald-500/10 ring-2 ring-emerald-400/20'
            : metric.status === 'alert'
              ? 'border-rose-300 bg-rose-50/20'
              : 'border-slate-200 shadow-2xs hover:border-slate-300'
        }
      `}
    >
      <div>
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <div
              className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                isChanged
                  ? 'bg-emerald-100 text-emerald-700'
                  : metric.status === 'alert'
                    ? 'bg-rose-100 text-rose-700'
                    : 'bg-[#FAF7F7] text-[#70132B]'
              }`}
            >
              <Icon size={15} />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider leading-tight">
                {metric.label}
              </p>
            </div>
          </div>
        </div>
        <div className="mb-2">
          <StatusBadge status={metric.status} note={metric.note} changed={isChanged} />
        </div>
      </div>

      <div className="flex items-end justify-between mt-2 pt-2 border-t border-slate-100">
        <div>
          <span
            className={`text-xl font-black tabular-nums tracking-tight ${
              isChanged
                ? 'text-emerald-600'
                : metric.status === 'alert'
                  ? 'text-rose-600'
                  : 'text-slate-800'
            }`}
          >
            {metric.value}
          </span>
          <span className="text-[10px] text-slate-400 ml-1 font-semibold">{metric.unit}</span>
        </div>
        {metric.targetLabel && (
          <p className="text-[9px] text-slate-500 font-medium text-right leading-tight">
            {metric.targetLabel}
          </p>
        )}
      </div>
    </div>
  );
}

function OreInventoryMatrixTable({ accepted }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden animate-fade-in">
      <div className="bg-[#FAF7F7] border-b border-slate-200 px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Layers size={15} className="text-[#70132B]" />
          <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
            Iron Ore Stock Inventory & Physical / Chemical Matrix
          </h3>
        </div>
        <span className="text-[10px] text-[#70132B] bg-[#FDF2F4] border border-[#F5D0D6] px-2.5 py-0.5 rounded-full font-bold">
          Active Ore Stock: 41,700 t
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-600">
              <th className="text-left px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Ore Classification / Source
              </th>
              <th className="text-right px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Stock (t)
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Total Fe %
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                SiO2 %
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Al2O3 %
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Physical Strength Index
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Blend Ratio
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Physical Quality
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {oreInventoryMatrix.map((ore) => {
              const currentBlend = accepted ? ore.optBlend : ore.blend;
              return (
                <tr key={ore.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-2.5 text-xs font-bold text-slate-800">
                    {ore.name}
                    <span className="block text-[9px] font-medium text-slate-400">
                      {ore.type}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-xs text-right font-mono font-bold text-slate-700">
                    {ore.stock.toLocaleString()} t
                  </td>
                  <td className="px-3 py-2.5 text-xs text-center font-mono font-bold text-[#70132B]">
                    {ore.fe}%
                  </td>
                  <td className="px-3 py-2.5 text-xs text-center font-mono text-slate-700">
                    {ore.sio2}%
                  </td>
                  <td className="px-3 py-2.5 text-xs text-center font-mono text-slate-700">
                    {ore.al2o3}%
                  </td>
                  <td className="px-3 py-2.5 text-xs text-center font-mono font-semibold text-slate-700">
                    {ore.strengthIndex}
                  </td>
                  <td className="px-3 py-2.5 text-xs text-center font-mono font-black text-[#70132B]">
                    <span className={accepted && ore.id === 'ore_c' ? 'text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded' : ''}>
                      {currentBlend}%
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-center">
                    <span
                      className={`inline-block text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        ore.id === 'ore_b'
                          ? 'bg-rose-50 text-rose-800 border border-rose-200'
                          : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      {ore.status}
                    </span>
                  </td>
                </tr>
              );
            })}

            {/* Composite Feed Summary Row */}
            <tr className="bg-[#FAF4F5] border-t-2 border-[#E5D2D5] font-bold">
              <td className="px-4 py-3 text-xs text-[#5C0D22]">
                <div className="flex items-center gap-1.5">
                  <Sparkles size={13} className="text-[#70132B]" />
                  <span>{compositeOreFeedAverage.name}</span>
                </div>
                <span className="block text-[9px] text-[#8E1B38] font-semibold">
                  Kiln 1 Integrated Burden Mix
                </span>
              </td>
              <td className="px-3 py-3 text-xs text-right font-mono font-black text-[#5C0D22]">
                {compositeOreFeedAverage.stock.toLocaleString()} t
              </td>
              <td className="px-3 py-3 text-xs text-center font-mono font-black text-[#70132B]">
                {compositeOreFeedAverage.fe}%
              </td>
              <td className="px-3 py-3 text-xs text-center font-mono font-black text-[#70132B]">
                {compositeOreFeedAverage.sio2}%
              </td>
              <td className="px-3 py-3 text-xs text-center font-mono font-black text-[#70132B]">
                {compositeOreFeedAverage.al2o3}%
              </td>
              <td className="px-3 py-3 text-xs text-center font-mono font-black text-[#70132B]">
                {accepted ? 'TI 81.2% / CCS 240kg' : compositeOreFeedAverage.strengthIndex}
              </td>
              <td className="px-3 py-3 text-xs text-center font-mono font-black text-[#70132B]">
                100%
              </td>
              <td className="px-3 py-3 text-center">
                <span className="inline-block text-[9px] font-bold px-2.5 py-0.5 rounded-full bg-[#70132B] text-white shadow-2xs">
                  {accepted ? 'Optimized 45% Pellet Blend' : 'Composite Standard'}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OreFeedingTelemetryGrid({ data }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden animate-fade-in">
      <div className="bg-[#FAF7F7] border-b border-slate-200 px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Pickaxe size={15} className="text-[#70132B]" />
          <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
            Ore Feeding System Telemetry
          </h3>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono">
          <Radio size={11} className="text-emerald-500" />
          <span>Real-time Ore Feeder Telemetry</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-600">
              <th className="text-left px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Equipment / Sampling Point
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Setpoint
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Actual Stream Value
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Deviation
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Telemetry Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((row, idx) => (
              <tr
                key={idx}
                className={`transition-colors ${
                  row.isAlert ? 'bg-rose-50/70' : 'hover:bg-slate-50/50'
                }`}
              >
                <td className="px-4 py-2.5 text-xs font-bold text-slate-800">
                  {row.equipment}
                  <span className="block text-[9px] font-medium text-slate-400">
                    {row.note}
                  </span>
                </td>
                <td className="px-3 py-2.5 text-xs text-center font-mono text-slate-700 font-semibold">
                  {row.setpoint > 0 ? `${row.setpoint} t/h` : '0.0%'}
                </td>
                <td
                  className={`px-3 py-2.5 text-xs text-center font-mono font-black ${
                    row.isAlert ? 'text-rose-600' : 'text-slate-800'
                  }`}
                >
                  {row.actual} {row.unit}
                </td>
                <td
                  className={`px-3 py-2.5 text-xs text-center font-mono font-bold ${
                    row.isAlert ? 'text-rose-600' : 'text-emerald-700'
                  }`}
                >
                  {row.deviation}
                </td>
                <td className="px-3 py-2.5 text-center">
                  {row.isAlert ? (
                    <span className="inline-flex items-center gap-1 text-[9px] font-extrabold px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 border border-rose-300 animate-pulse">
                      <AlertTriangle size={10} />
                      ELEVATED BYPASS
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle2 size={10} />
                      {row.status}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OreHistoricalTrendChart({ data }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-5 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <BarChart3 size={16} className="text-[#70132B]" />
          <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
            Iron Ore Feed Rate, Fe Recovery & Discharge Fines (<span className="text-rose-600">&lt;5mm</span>) Horizon
          </h3>
        </div>
        <span className="text-[10px] text-slate-400 font-mono font-medium">
          24h History • 2h Shaded Horizon
        </span>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <ComposedChart data={data} margin={{ top: 10, right: 20, bottom: 0, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 10, fill: '#64748B' }}
            tickLine={false}
            axisLine={{ stroke: '#E2E8F0' }}
          />
          <YAxis
            yAxisId="yield"
            domain={[80, 100]}
            tick={{ fontSize: 10, fill: '#64748B' }}
            tickLine={false}
            axisLine={false}
            label={{
              value: 'Fe Recovery (%)',
              angle: -90,
              position: 'insideLeft',
              style: { fontSize: 10, fill: '#64748B', fontWeight: 600 },
            }}
          />
          <YAxis
            yAxisId="fines"
            orientation="right"
            domain={[8, 22]}
            tick={{ fontSize: 10, fill: '#64748B' }}
            tickLine={false}
            axisLine={false}
            label={{
              value: 'Discharge Fines % (<5mm)',
              angle: 90,
              position: 'insideRight',
              style: { fontSize: 10, fill: '#64748B', fontWeight: 600 },
            }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '8px',
              fontSize: '11px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
            }}
          />
          <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '8px' }} />

          {/* Fines Max Guardrail Line: 14.0% */}
          <ReferenceLine
            yAxisId="fines"
            y={14.0}
            stroke="#EF4444"
            strokeWidth={2}
            strokeDasharray="4 4"
            label={{
              value: 'Max Guardrail: 14.0% Fines',
              position: 'insideTopRight',
              style: { fontSize: 9, fill: '#EF4444', fontWeight: 700 },
            }}
          />

          <ReferenceLine
            x="00:00"
            yAxisId="yield"
            stroke="#94A3B8"
            strokeDasharray="4 4"
            label={{
              value: 'NOW',
              position: 'top',
              style: { fontSize: 9, fill: '#64748B', fontWeight: 700 },
            }}
          />

          {/* Fe Recovery Line */}
          <Line
            yAxisId="yield"
            type="monotone"
            dataKey="feRecovery"
            stroke="#059669"
            strokeWidth={2.5}
            dot={false}
            name="Fe Recovery Actual (%)"
          />
          <Line
            yAxisId="yield"
            type="monotone"
            dataKey="feRecoveryPred"
            stroke="#059669"
            strokeWidth={2}
            strokeDasharray="5 3"
            dot={false}
            name="Fe Recovery (Predicted)"
          />

          {/* Discharge Fines Line */}
          <Line
            yAxisId="fines"
            type="monotone"
            dataKey="fines"
            stroke="#E11D48"
            strokeWidth={2.5}
            dot={false}
            name="Discharge Fines Actual (%)"
          />
          <Line
            yAxisId="fines"
            type="monotone"
            dataKey="finesPred"
            stroke="#E11D48"
            strokeWidth={2}
            strokeDasharray="5 3"
            dot={false}
            name="Discharge Fines (Predicted)"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

function OreActionFeed() {
  return (
    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 animate-fade-in shadow-2xs">
      <div className="flex items-center gap-2">
        <Clock size={14} className="text-emerald-700" />
        <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
          Action Feed & Audit Log (Iron Ore Optimization)
        </h4>
      </div>
      <p className="text-xs md:text-sm text-emerald-800 mt-1.5 font-medium">
        <span className="font-mono text-xs bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded font-bold mr-2">
          14:05 IST
        </span>
        Ore Prescriptions Applied — Pellet blend increased to{' '}
        <span className="font-extrabold text-emerald-950">45%</span>. Ore Feed ramped to{' '}
        <span className="font-extrabold text-emerald-950">36.5 t/h</span>. Ore-to-Coal ratio set to{' '}
        <span className="font-extrabold text-emerald-950">1 : 0.65</span>. Real-time efficiency gap recovered (₹6,739/hr).
      </p>
    </div>
  );
}

export default function OreDataTab({ demoState }) {
  const accepted = demoState === 'accepted';
  const metrics = accepted ? oreMetricsAccepted : oreMetricsPreAlert;
  const feederData = accepted ? oreFeederTelemetryAccepted : oreFeederTelemetryPreAlert;
  const chartData = accepted ? oreChartDataAccepted : oreChartDataPreAlert;

  return (
    <div className="space-y-6">
      {/* Action Feed (State 3 Accepted only) */}
      {accepted && <OreActionFeed />}

      {/* ─── Row 1: Top KPI Metric Hero Cards (6 cards) ─── */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-1 h-4 bg-[#70132B] rounded-full" />
          <h3 className="text-xs font-extrabold text-[#330814] uppercase tracking-wider">
            Iron Ore Operational Telemetry & Yield KPIs
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
          {metrics.map((m) => (
            <OreHeroCard key={m.id} metric={m} accepted={accepted} />
          ))}
        </div>
      </div>

      {/* ─── Row 2: Ore Stock Inventory & Physical/Chemical Matrix Table ─── */}
      <div>
        <OreInventoryMatrixTable accepted={accepted} />
      </div>

      {/* ─── Row 3: Ore Feeding System Telemetry & Historical Trends Chart ─── */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-6">
          <OreFeedingTelemetryGrid data={feederData} />
        </div>
        <div className="xl:col-span-6">
          <OreHistoricalTrendChart data={chartData} />
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import {
  IndianRupee,
  Pickaxe,
  TrendingUp,
  AlertOctagon,
  ShieldCheck,
  Zap,
  BarChart3,
  Scale,
  Clock,
} from 'lucide-react';
import {
  ResponsiveContainer,
  ComposedChart,
  BarChart,
  Bar,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import {
  oreFinancialSummary,
  oreHourlyCostTrajectory,
  oreNoActionPenalties,
} from '../../data/mockData';

const oreSpendBreakdown = [
  { name: 'Ore A (CLO Lump)', baselineSpend: 78960, optimizedSpend: 70080, rate: '16.45 → 14.60 t/h' },
  { name: 'Ore B (Friable Lump)', baselineSpend: 31584, optimizedSpend: 26280, rate: '6.58 → 5.48 t/h' },
  { name: 'Ore C (Pellets)', baselineSpend: 47376, optimizedSpend: 78840, rate: '9.87 → 16.42 t/h' },
];

export default function OreFinancialTab() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* ─── Top Header Card ─── */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#70132B] flex items-center justify-center text-white">
              <IndianRupee size={18} />
            </div>
            <div>
              <h2 className="text-xs md:text-sm font-extrabold text-[#330814] uppercase tracking-wider">
                IRON ORE FINANCIAL SAVINGS & RAW MATERIAL RECOVERY ENGINE
              </h2>
              <p className="text-[10px] text-slate-500 font-medium">
                Calibrated against calibrated iron ore benchmark price of <strong className="text-slate-700">₹4,800 / metric ton</strong>.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-[#FAF7F7] border border-[#E5D7D9] px-3.5 py-1.5 rounded-lg text-right">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">
              Base Ore Benchmark
            </span>
            <span className="text-xs font-black font-mono text-[#70132B]">
              ₹4,800 / t
            </span>
          </div>
        </div>
      </div>

      {/* ─── Key Hourly Metrics (3 Cards Grid) ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Card 1: Hourly Cost Savings */}
        <div className="bg-gradient-to-br from-emerald-50 to-white rounded-xl border border-emerald-200 p-4 shadow-2xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">
              Recoverable Efficiency Gap
            </span>
            <div className="w-6 h-6 rounded-md bg-emerald-100 flex items-center justify-center text-emerald-700">
              <IndianRupee size={13} />
            </div>
          </div>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-black font-mono text-emerald-700">
              ₹{oreFinancialSummary.hourlyCostSavingsInr.toLocaleString()}
            </span>
            <span className="text-xs font-semibold text-slate-500">/ hr</span>
          </div>
          <p className="text-[10px] text-emerald-700 font-medium">
            Achieved by dropping SOC from 1.41 to 1.35 t/t
          </p>
        </div>

        {/* Card 2: Hourly Ore Saved */}
        <div className="bg-gradient-to-br from-rose-50/50 to-white rounded-xl border border-rose-200 p-4 shadow-2xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#70132B]">
              Hourly Raw Ore Saved
            </span>
            <div className="w-6 h-6 rounded-md bg-rose-100 flex items-center justify-center text-[#70132B]">
              <Scale size={13} />
            </div>
          </div>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-black font-mono text-[#70132B]">
              {oreFinancialSummary.hourlyOreSavedTon}
            </span>
            <span className="text-xs font-semibold text-slate-500">t / hr</span>
          </div>
          <p className="text-[10px] text-[#70132B] font-medium">
            SOC reduction: <strong>0.06 t ore / t DRI</strong>
          </p>
        </div>

        {/* Card 3: Fe Recovery Yield Gain */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
              Fe Recovery Yield Gain
            </span>
            <div className="w-6 h-6 rounded-md bg-slate-100 flex items-center justify-center text-slate-700">
              <Zap size={13} />
            </div>
          </div>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-black font-mono text-slate-800">
              {oreFinancialSummary.feRecoveryImprovement}
            </span>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">
            Yield boosted to <strong>91.8%</strong> (from 88.2%)
          </p>
        </div>

      </div>

      {/* ─── Graph 1: 12-Hour Cumulative Hourly Savings & Avoidable Loss ─── */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <BarChart3 size={16} className="text-[#70132B]" />
            <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
              12-Hour Cumulative Ore Savings & Avoidable Bleed Loss
            </h3>
          </div>
          <div className="flex items-center gap-4 text-[10px] font-medium text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1.5 bg-rose-500 rounded-xs"></span> Avoidable Bleed Loss (₹/hr)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1.5 bg-emerald-600 rounded-xs"></span> Cumulative Recovered Savings (₹)
            </span>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={260}>
          <ComposedChart data={oreHourlyCostTrajectory} margin={{ top: 10, right: 20, bottom: 0, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis
              dataKey="hour"
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={{ stroke: '#E2E8F0' }}
            />
            <YAxis
              yAxisId="loss"
              domain={[4000, 14000]}
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(1)}k`}
              label={{ value: 'Hourly Loss (₹/hr)', angle: -90, position: 'insideLeft', style: { fontSize: 10, fill: '#64748B' } }}
            />
            <YAxis
              yAxisId="cumulative"
              orientation="right"
              domain={[0, 90000]}
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              label={{ value: 'Cumulative Savings (₹)', angle: 90, position: 'insideRight', style: { fontSize: 10, fill: '#64748B' } }}
            />
            <Tooltip
              formatter={(val, name) => [
                typeof val === 'number' ? `₹${val.toLocaleString()}` : val,
                name === 'noActionLoss' ? 'Avoidable Loss (₹/hr)' : 'Cumulative Savings (₹)'
              ]}
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                fontSize: '11px',
              }}
            />
            
            {/* Avoidable Loss Area */}
            <Area
              yAxisId="loss"
              type="monotone"
              dataKey="noActionLoss"
              stroke="#E11D48"
              strokeWidth={2}
              fill="#F43F5E"
              fillOpacity={0.08}
              name="noActionLoss"
            />

            {/* Cumulative Savings Line */}
            <Line
              yAxisId="cumulative"
              type="monotone"
              dataKey="cumulativeSavings"
              stroke="#059669"
              strokeWidth={3}
              dot={{ r: 3, fill: '#059669' }}
              name="cumulativeSavings"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* ─── Graph 2 & No-Action Impact Grid ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Ore Blend Cost Distribution (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Pickaxe size={16} className="text-[#70132B]" />
            <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
              Ore Blend Hourly Spend Comparison
            </h3>
          </div>

          <ResponsiveContainer width="100%" height={210}>
            <BarChart
              data={oreSpendBreakdown}
              layout="vertical"
              margin={{ top: 5, right: 20, left: 30, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F1F5F9" />
              <XAxis
                type="number"
                tick={{ fontSize: 9, fill: '#64748B' }}
                tickFormatter={(v) => `₹${v / 1000}k`}
                axisLine={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fontSize: 10, fill: '#334155' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(val, name) => [
                  `₹${val.toLocaleString()}/hr`,
                  name === 'baselineSpend' ? 'Baseline Spend' : 'Optimized Spend'
                ]}
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '8px',
                  fontSize: '11px',
                }}
              />
              <Bar dataKey="baselineSpend" fill="#94A3B8" name="baselineSpend" radius={[0, 4, 4, 0]} />
              <Bar dataKey="optimizedSpend" fill="#70132B" name="optimizedSpend" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>

          <div className="text-[10px] text-slate-500 font-medium bg-[#FAF7F7] border border-[#E5D7D9] p-2.5 rounded-lg">
            Ramping pellet proportion from 30% to 45% reduces overall Specific Ore Consumption by <strong className="text-emerald-700">0.06 t/t</strong>, delivering a net <strong className="text-emerald-700">₹6,739 / hr</strong> margin boost.
          </div>
        </div>

        {/* Right: No-Action Business-as-Usual Penalty (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-rose-200 p-5 shadow-2xs space-y-3.5">
          <div className="flex items-center gap-2 border-b border-rose-100 pb-3">
            <AlertOctagon size={16} className="text-rose-600" />
            <h3 className="text-xs font-bold text-rose-900 uppercase tracking-wider">
              No-Action Impact / Business-as-Usual Penalties (Iron Ore)
            </h3>
          </div>

          <div className="space-y-3">
            {oreNoActionPenalties.map((penalty, idx) => (
              <div
                key={idx}
                className="bg-rose-50/50 border border-rose-200/70 rounded-lg p-3 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-rose-950 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
                    <span>{penalty.title}</span>
                  </h4>
                  <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-300 font-mono">
                    {penalty.severity}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
                  {penalty.description}
                </p>
                <div className="pt-1 text-[10px] font-bold text-rose-800">
                  Impact Metric: {penalty.metric}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

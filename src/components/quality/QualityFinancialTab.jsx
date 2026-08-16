import React from 'react';
import {
  IndianRupee,
  TrendingUp,
  AlertOctagon,
  ShieldCheck,
  Zap,
  BarChart3,
  Scale,
  Sparkles,
  Activity,
  Layers,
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
  qualityFinancialSummary,
  qualityHourlyRevenueTrajectory,
  qualityNoActionPenalties,
} from '../../data/mockData';

const qualityRevenueComparison = [
  { name: 'Grade A (Met ≥ 80%)', baselineGross: 413820, optimizedGross: 682296, diff: '+₹2,68,476/d' },
  { name: 'Grade B (76-79.9%)', baselineGross: 227040, optimizedGross: 85272, diff: '-₹1,41,768/d' },
  { name: 'Off-Grade (< 76%)', baselineGross: 26040, optimizedGross: 7632, diff: '-₹18,408/d' },
];

export default function QualityFinancialTab() {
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
                DRI QUALITY & THROUGHPUT REVENUE ENGINE
              </h2>
              <p className="text-[10px] text-slate-500 font-medium">
                Calibrated against current DRI market benchmark of <strong className="text-slate-700">₹28,500 / metric ton</strong>.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-[#FAF7F7] border border-[#E5D7D9] px-3.5 py-1.5 rounded-lg text-right">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">
              Market DRI Benchmark
            </span>
            <span className="text-xs font-black font-mono text-[#70132B]">
              ₹28,500 / t
            </span>
          </div>
        </div>
      </div>

      {/* ─── Key Metrics (3 Cards Grid) ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Card 1: Daily Revenue Uplift */}
        <div className="bg-gradient-to-br from-emerald-50 to-white rounded-xl border border-emerald-200 p-4 shadow-2xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">
              Daily Revenue / EBITDA Uplift
            </span>
            <div className="w-6 h-6 rounded-md bg-emerald-100 flex items-center justify-center text-emerald-700">
              <IndianRupee size={13} />
            </div>
          </div>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-black font-mono text-emerald-700">
              +₹{qualityFinancialSummary.dailyRevenueUpliftInr.toLocaleString()}
            </span>
            <span className="text-xs font-semibold text-slate-500">/ day</span>
          </div>
          <p className="text-[10px] text-emerald-700 font-medium">
            From +3.8 t/h volume expansion & Grade A premium
          </p>
        </div>

        {/* Card 2: Additional Daily Output */}
        <div className="bg-gradient-to-br from-rose-50/50 to-white rounded-xl border border-rose-200 p-4 shadow-2xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#70132B]">
              Surplus Daily Output
            </span>
            <div className="w-6 h-6 rounded-md bg-rose-100 flex items-center justify-center text-[#70132B]">
              <Activity size={13} />
            </div>
          </div>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-black font-mono text-[#70132B]">
              +{qualityFinancialSummary.additionalDailyDriTon}
            </span>
            <span className="text-xs font-semibold text-slate-500">TPD</span>
          </div>
          <p className="text-[10px] text-[#70132B] font-medium">
            27.2 t/h (652.8 TPD) vs 561.6 TPD current
          </p>
        </div>

        {/* Card 3: SMS Downstream Power Saving */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
              SMS Melting Energy Saving
            </span>
            <div className="w-6 h-6 rounded-md bg-slate-100 flex items-center justify-center text-slate-700">
              <Zap size={13} />
            </div>
          </div>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-black font-mono text-slate-800">
              -25 kWh
            </span>
            <span className="text-xs font-semibold text-emerald-600 font-bold">/ t steel</span>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">
            In SMS-1/2 induction furnaces at 80.6% Met
          </p>
        </div>

      </div>

      {/* ─── Graph 1: 12-Hour Revenue Trajectory Chart ─── */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <BarChart3 size={16} className="text-[#70132B]" />
            <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
              12-Hour Gross Revenue Trajectory (Baseline vs. AI-Optimized)
            </h3>
          </div>
          <div className="flex items-center gap-4 text-[10px] font-medium text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1.5 bg-slate-400 rounded-xs"></span> Baseline Gross (23.4 t/h)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1.5 bg-emerald-600 rounded-xs"></span> AI-Optimized (27.2 t/h @ Grade A)
            </span>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={260}>
          <ComposedChart data={qualityHourlyRevenueTrajectory} margin={{ top: 10, right: 20, bottom: 0, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis
              dataKey="hour"
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={{ stroke: '#E2E8F0' }}
            />
            <YAxis
              yAxisId="rev"
              domain={[600000, 850000]}
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              label={{ value: 'Hourly Gross Revenue (₹)', angle: -90, position: 'insideLeft', style: { fontSize: 10, fill: '#64748B' } }}
            />
            <YAxis
              yAxisId="grade"
              orientation="right"
              domain={[50, 100]}
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${v}%`}
              label={{ value: 'Grade A Share (%)', angle: 90, position: 'insideRight', style: { fontSize: 10, fill: '#64748B' } }}
            />
            <Tooltip
              formatter={(val, name) => [
                name === 'gradeAPercent' ? `${val}%` : `₹${Number(val).toLocaleString()}`,
                name === 'baselineRevenue' ? 'Baseline Gross' : name === 'optimizedRevenue' ? 'AI-Optimized Gross' : 'Grade A Batch Share'
              ]}
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                fontSize: '11px',
              }}
            />
            
            {/* Baseline Revenue Area */}
            <Area
              yAxisId="rev"
              type="monotone"
              dataKey="baselineRevenue"
              stroke="#94A3B8"
              strokeWidth={1.5}
              fill="#94A3B8"
              fillOpacity={0.08}
              name="baselineRevenue"
            />

            {/* Optimized Revenue Line */}
            <Line
              yAxisId="rev"
              type="monotone"
              dataKey="optimizedRevenue"
              stroke="#059669"
              strokeWidth={3}
              dot={{ r: 3, fill: '#059669' }}
              name="optimizedRevenue"
            />

            {/* Grade A Share Line */}
            <Line
              yAxisId="grade"
              type="monotone"
              dataKey="gradeAPercent"
              stroke="#70132B"
              strokeWidth={2}
              strokeDasharray="4 4"
              dot={false}
              name="gradeAPercent"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* ─── Graph 2 & No-Action Impact Grid ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Product Grade Revenue Realization (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Layers size={16} className="text-[#70132B]" />
            <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
              Quality Grade Revenue Shift
            </h3>
          </div>

          <ResponsiveContainer width="100%" height={210}>
            <BarChart
              data={qualityRevenueComparison}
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
                  `₹${Number(val).toLocaleString()}`,
                  name === 'baselineGross' ? 'Baseline Gross' : 'Optimized Gross'
                ]}
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '8px',
                  fontSize: '11px',
                }}
              />
              <Bar dataKey="baselineGross" fill="#94A3B8" name="baselineGross" radius={[0, 4, 4, 0]} />
              <Bar dataKey="optimizedGross" fill="#059669" name="optimizedGross" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>

          <div className="text-[10px] text-slate-500 font-medium bg-[#FAF7F7] border border-[#E5D7D9] p-2.5 rounded-lg">
            Shifting batch quality from 62% Grade A to 88% Grade A delivers an immediate <strong className="text-emerald-700">+₹2,68,476 / day</strong> uplift in premium product sales.
          </div>
        </div>

        {/* Right: No-Action Business-as-Usual Penalties (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-rose-200 p-5 shadow-2xs space-y-3.5">
          <div className="flex items-center gap-2 border-b border-rose-100 pb-3">
            <AlertOctagon size={16} className="text-rose-600" />
            <h3 className="text-xs font-bold text-rose-900 uppercase tracking-wider">
              No-Action Impact / Business-as-Usual Penalties (DRI Quality)
            </h3>
          </div>

          <div className="space-y-3">
            {qualityNoActionPenalties.map((penalty, idx) => (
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

import React from 'react';
import {
  IndianRupee,
  Flame,
  TrendingUp,
  AlertOctagon,
  ShieldCheck,
  Zap,
  BarChart3,
  PieChart as PieIcon,
  ArrowRight,
  TrendingDown,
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
  Legend,
} from 'recharts';
import {
  financialSummary,
  hourlyCostTrajectory,
  noActionPenalties,
} from '../data/mockData';

const feederCostBreakdown = [
  { name: 'Injection Fines', baselineCost: 40920, optimizedCost: 40920, rate: '6.85 t/h' },
  { name: 'Coarse Coal', baselineCost: 42060, optimizedCost: 42060, rate: '7.01 t/h' },
  { name: 'Feed 1', baselineCost: 26880, optimizedCost: 26940, rate: '4.50 t/h' },
  { name: 'Feed 2 (Aux)', baselineCost: 20520, optimizedCost: 18060, rate: '3.42 → 3.01 t/h' },
];

export default function FinancialImpactTab() {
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
                FINANCIAL SAVINGS ENGINE & HOURLY COST ANALYTICS
              </h2>
              <p className="text-[10px] text-slate-500 font-medium">
                Fuel economics model calibrated at baseline coal cost of <strong className="text-slate-700">₹6,000 / metric ton</strong>.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-[#FAF7F7] border border-[#E5D7D9] px-3.5 py-1.5 rounded-lg text-right">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">
              Base Coal Benchmark
            </span>
            <span className="text-xs font-black font-mono text-[#70132B]">
              ₹6,000 / t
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
              Hourly Cost Savings
            </span>
            <div className="w-6 h-6 rounded-md bg-emerald-100 flex items-center justify-center text-emerald-700">
              <IndianRupee size={13} />
            </div>
          </div>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-black font-mono text-emerald-700">
              ₹{financialSummary.hourlyCostSavingsInr.toLocaleString()}
            </span>
            <span className="text-xs font-semibold text-slate-500">/ hr</span>
          </div>
          <p className="text-[10px] text-emerald-700 font-medium">
            Realized upon capping RPM & correcting Feed 2 deviation
          </p>
        </div>

        {/* Card 2: Hourly Coal Saved */}
        <div className="bg-gradient-to-br from-rose-50/50 to-white rounded-xl border border-rose-200 p-4 shadow-2xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#70132B]">
              Hourly Coal Saved
            </span>
            <div className="w-6 h-6 rounded-md bg-rose-100 flex items-center justify-center text-[#70132B]">
              <Flame size={13} />
            </div>
          </div>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-black font-mono text-[#70132B]">
              {financialSummary.hourlyCoalSavedTon}
            </span>
            <span className="text-xs font-semibold text-slate-500">t / hr</span>
          </div>
          <p className="text-[10px] text-[#70132B] font-medium">
            SCC reduction of <strong>0.07 t/t</strong> (0.95 → 0.88)
          </p>
        </div>

        {/* Card 3: Quality Efficiency Yield */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
              DRI Quality Improvement
            </span>
            <div className="w-6 h-6 rounded-md bg-slate-100 flex items-center justify-center text-slate-700">
              <Zap size={13} />
            </div>
          </div>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-black font-mono text-slate-800">
              +1.4%
            </span>
            <span className="text-xs font-semibold text-emerald-600 font-bold">Fe Met</span>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">
            Restores metallisation to <strong>77.2%</strong> (safe &gt; 76.0%)
          </p>
        </div>

      </div>

      {/* ─── Graph 1: 12-Hour Hourly Cost Trajectory (No Action vs Optimized) ─── */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <BarChart3 size={16} className="text-[#70132B]" />
            <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
              12-Hour Hourly Fuel Cost Trajectory (No-Action vs AI-Optimized)
            </h3>
          </div>
          <div className="flex items-center gap-4 text-[10px] font-medium text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1.5 bg-rose-500 rounded-xs"></span> No-Action Burn Cost
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1.5 bg-emerald-500 rounded-xs"></span> AI-Optimized Spend
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1.5 bg-[#70132B] rounded-xs"></span> Hourly Savings (₹)
            </span>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={260}>
          <ComposedChart data={hourlyCostTrajectory} margin={{ top: 10, right: 20, bottom: 0, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis
              dataKey="hour"
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={{ stroke: '#E2E8F0' }}
            />
            <YAxis
              yAxisId="cost"
              domain={[115000, 140000]}
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              label={{ value: 'Hourly Fuel Cost (₹)', angle: -90, position: 'insideLeft', style: { fontSize: 10, fill: '#64748B' } }}
            />
            <YAxis
              yAxisId="savings"
              orientation="right"
              domain={[0, 16000]}
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(1)}k`}
              label={{ value: 'Savings (₹/hr)', angle: 90, position: 'insideRight', style: { fontSize: 10, fill: '#64748B' } }}
            />
            <Tooltip
              formatter={(val, name) => [
                typeof val === 'number' ? `₹${val.toLocaleString()}` : val,
                name === 'noActionCost' ? 'No-Action Cost (₹/hr)' : name === 'optimizedCost' ? 'Optimized Cost (₹/hr)' : 'Hourly Savings (₹/hr)'
              ]}
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                fontSize: '11px',
              }}
            />
            
            {/* No Action Cost Area */}
            <Area
              yAxisId="cost"
              type="monotone"
              dataKey="noActionCost"
              stroke="#E11D48"
              strokeWidth={2}
              fill="#F43F5E"
              fillOpacity={0.08}
              name="noActionCost"
            />

            {/* Optimized Cost Line */}
            <Line
              yAxisId="cost"
              type="monotone"
              dataKey="optimizedCost"
              stroke="#059669"
              strokeWidth={2.5}
              dot={false}
              name="optimizedCost"
            />

            {/* Savings Bar */}
            <Bar
              yAxisId="savings"
              dataKey="savings"
              fill="#70132B"
              radius={[4, 4, 0, 0]}
              name="savings"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* ─── Graph 2 & No-Action Impact Grid ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Weighfeeder Hourly Spend Breakdown (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <PieIcon size={16} className="text-[#70132B]" />
            <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
              Hourly Spend per Weighfeeder Line
            </h3>
          </div>

          <ResponsiveContainer width="100%" height={210}>
            <BarChart
              data={feederCostBreakdown}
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
                  name === 'baselineCost' ? 'Baseline Spend' : 'Optimized Spend'
                ]}
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '8px',
                  fontSize: '11px',
                }}
              />
              <Bar dataKey="baselineCost" fill="#94A3B8" name="baselineCost" radius={[0, 4, 4, 0]} />
              <Bar dataKey="optimizedCost" fill="#70132B" name="optimizedCost" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>

          <div className="text-[10px] text-slate-500 font-medium bg-[#FAF7F7] border border-[#E5D7D9] p-2.5 rounded-lg">
            Feed 2 auxiliary line overfeeding (+14%) alone causes <strong className="text-rose-700">₹2,460 / hr</strong> in unnecessary fuel burn.
          </div>
        </div>

        {/* Right: No-Action Business-as-Usual Penalty (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-rose-200 p-5 shadow-2xs space-y-3.5">
          <div className="flex items-center gap-2 border-b border-rose-100 pb-3">
            <AlertOctagon size={16} className="text-rose-600" />
            <h3 className="text-xs font-bold text-rose-900 uppercase tracking-wider">
              No-Action Impact / Business-as-Usual Penalties
            </h3>
          </div>

          <div className="space-y-3">
            {noActionPenalties.map((penalty, idx) => (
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

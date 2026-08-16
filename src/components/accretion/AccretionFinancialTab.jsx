import React from 'react';
import {
  IndianRupee,
  ShieldAlert,
  Calendar,
  AlertOctagon,
  ShieldCheck,
  Zap,
  BarChart3,
  Scale,
  Flame,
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
  accretionFinancialSummary,
  accretionHourlyRiskTrajectory,
  accretionNoActionPenalties,
} from '../../data/mockData';

const accretionCostBreakdown = [
  { name: '4-Day Forced Shutdown Loss', baselineCost: 4200000, optimizedCost: 0, benefit: '₹42.0 Lakhs Avoided' },
  { name: 'Zone 4 Castable Relining', baselineCost: 1850000, optimizedCost: 0, benefit: '₹18.5 Lakhs Preserved' },
  { name: 'Monthly Thermal Fuel Penalty', baselineCost: 2160000, optimizedCost: 0, benefit: '₹21.6 Lakhs Saved' },
];

export default function AccretionFinancialTab() {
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
                ACCRETION MITIGATION & CAMPAIGN PRESERVATION ECONOMICS
              </h2>
              <p className="text-[10px] text-slate-500 font-medium">
                Quantifying financial value of avoiding forced 4-day kiln shutdown and thermal fuel waste.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-[#FAF7F7] border border-[#E5D7D9] px-3.5 py-1.5 rounded-lg text-right">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">
              Forced Outage Cost
            </span>
            <span className="text-xs font-black font-mono text-[#70132B]">
              ₹42.0 Lakhs / Event
            </span>
          </div>
        </div>
      </div>

      {/* ─── Key Metrics (3 Cards Grid) ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Card 1: Avoided Shutdown Cost */}
        <div className="bg-gradient-to-br from-emerald-50 to-white rounded-xl border border-emerald-200 p-4 shadow-2xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">
              Avoided Forced Outage Cost
            </span>
            <div className="w-6 h-6 rounded-md bg-emerald-100 flex items-center justify-center text-emerald-700">
              <ShieldCheck size={13} />
            </div>
          </div>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-black font-mono text-emerald-700">
              ₹42.0 Lakhs
            </span>
          </div>
          <p className="text-[10px] text-emerald-700 font-medium">
            Prevents 4-day emergency cooling & relining
          </p>
        </div>

        {/* Card 2: Daily Thermal Coal Waste Saved */}
        <div className="bg-gradient-to-br from-rose-50/50 to-white rounded-xl border border-rose-200 p-4 shadow-2xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#70132B]">
              Daily Fuel Drag Saved
            </span>
            <div className="w-6 h-6 rounded-md bg-rose-100 flex items-center justify-center text-[#70132B]">
              <Flame size={13} />
            </div>
          </div>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-black font-mono text-[#70132B]">
              ₹{accretionFinancialSummary.dailyThermalCoalSavedInr.toLocaleString()}
            </span>
            <span className="text-xs font-semibold text-slate-500">/ day</span>
          </div>
          <p className="text-[10px] text-[#70132B] font-medium">
            Eliminates +0.02 t/t thermal degradation penalty
          </p>
        </div>

        {/* Card 3: Campaign Life Extension */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
              Campaign Extension
            </span>
            <div className="w-6 h-6 rounded-md bg-slate-100 flex items-center justify-center text-slate-700">
              <Calendar size={13} />
            </div>
          </div>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-black font-mono text-slate-800">
              +{accretionFinancialSummary.campaignLifeExtensionDays}
            </span>
            <span className="text-xs font-semibold text-emerald-600 font-bold">Days</span>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">
            Continuous campaign extended to 70+ days
          </p>
        </div>

      </div>

      {/* ─── Graph 1: 12-Hour Accretion Risk Trajectory Chart ─── */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <BarChart3 size={16} className="text-[#70132B]" />
            <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
              12-Hour Accretion Severity Trajectory (No-Action vs. Thermal Descaling)
            </h3>
          </div>
          <div className="flex items-center gap-4 text-[10px] font-medium text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1.5 bg-rose-500 rounded-xs"></span> No-Action ASI Escalation (%)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1.5 bg-emerald-600 rounded-xs"></span> Descaled ASI Trajectory (%)
            </span>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={260}>
          <ComposedChart data={accretionHourlyRiskTrajectory} margin={{ top: 10, right: 20, bottom: 0, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis
              dataKey="hour"
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={{ stroke: '#E2E8F0' }}
            />
            <YAxis
              yAxisId="risk"
              domain={[20, 100]}
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${v}%`}
              label={{ value: 'ASI Risk Severity (%)', angle: -90, position: 'insideLeft', style: { fontSize: 10, fill: '#64748B' } }}
            />
            <YAxis
              yAxisId="loss"
              orientation="right"
              domain={[0, 160000]}
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              label={{ value: 'Cumulative Thermal Waste (₹)', angle: 90, position: 'insideRight', style: { fontSize: 10, fill: '#64748B' } }}
            />
            <Tooltip
              formatter={(val, name) => [
                name === 'avoidedLoss' ? `₹${Number(val).toLocaleString()}` : `${val}%`,
                name === 'noActionRisk' ? 'No-Action ASI Severity' : name === 'descalingRisk' ? 'Descaled ASI' : 'Avoidable Thermal Loss'
              ]}
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                fontSize: '11px',
              }}
            />
            
            {/* No-Action Risk Area */}
            <Area
              yAxisId="risk"
              type="monotone"
              dataKey="noActionRisk"
              stroke="#DC2626"
              strokeWidth={2}
              fill="#F87171"
              fillOpacity={0.12}
              name="noActionRisk"
            />

            {/* Descaling Risk Line */}
            <Line
              yAxisId="risk"
              type="monotone"
              dataKey="descalingRisk"
              stroke="#059669"
              strokeWidth={3}
              dot={{ r: 3, fill: '#059669' }}
              name="descalingRisk"
            />

            {/* Cumulative Thermal Loss Line */}
            <Line
              yAxisId="loss"
              type="monotone"
              dataKey="avoidedLoss"
              stroke="#70132B"
              strokeWidth={2}
              strokeDasharray="4 4"
              dot={false}
              name="avoidedLoss"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* ─── Graph 2 & No-Action Impact Grid ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Financial Impact Breakdown (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Layers size={16} className="text-[#70132B]" />
            <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
              Accretion Damage & Loss Breakdown
            </h3>
          </div>

          <ResponsiveContainer width="100%" height={210}>
            <BarChart
              data={accretionCostBreakdown}
              layout="vertical"
              margin={{ top: 5, right: 20, left: 30, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F1F5F9" />
              <XAxis
                type="number"
                tick={{ fontSize: 9, fill: '#64748B' }}
                tickFormatter={(v) => `₹${v / 100000}L`}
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
                formatter={(val) => [
                  `₹${(Number(val) / 100000).toFixed(1)} Lakhs`,
                  'Cost / Risk Exposure'
                ]}
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '8px',
                  fontSize: '11px',
                }}
              />
              <Bar dataKey="baselineCost" fill="#E11D48" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>

          <div className="text-[10px] text-slate-500 font-medium bg-[#FAF7F7] border border-[#E5D7D9] p-2.5 rounded-lg">
            Proactive thermal shock descaling eliminates a potential <strong className="text-emerald-700">₹42 Lakh</strong> forced outage event while preserving <strong className="text-emerald-700">2,600 Tonnes</strong> of DRI output.
          </div>
        </div>

        {/* Right: No-Action Business-as-Usual Penalties (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-rose-200 p-5 shadow-2xs space-y-3.5">
          <div className="flex items-center gap-2 border-b border-rose-100 pb-3">
            <AlertOctagon size={16} className="text-rose-600" />
            <h3 className="text-xs font-bold text-rose-900 uppercase tracking-wider">
              No-Action Impact / Business-as-Usual Penalties (Accretion)
            </h3>
          </div>

          <div className="space-y-3">
            {accretionNoActionPenalties.map((penalty, idx) => (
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

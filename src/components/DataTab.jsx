import React from 'react';
import {
  Gauge,
  ArrowUpRight,
  BarChart3,
  Activity,
  Percent,
  Layers,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Minus,
  Sparkles,
  Radio,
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
  metricsPreAlert,
  metricsAccepted,
  coalProximateAnalysis,
  compositeCoalMix,
  feederScadaPreAlert,
  feederScadaAccepted,
  chartDataPreAlert,
  chartDataAccepted,
} from '../data/mockData';

import {
  TrendingUp,
} from 'lucide-react';

const metricIcons = {
  scc: BarChart3,
  throughput: Activity,
  ore_feed: TrendingUp,
  rpm: Gauge,
  metallisation: Percent,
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
    neutral: 'bg-slate-100 text-slate-600 ring-slate-200',
    normal: 'bg-slate-50 text-slate-600 ring-slate-200',
  };

  const icons = {
    success: CheckCircle2,
    warning: AlertTriangle,
    neutral: Minus,
    normal: Minus,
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

function MetricCard({ metric, accepted }) {
  const Icon = metricIcons[metric.id] || BarChart3;
  const isChanged = accepted && metric.changed;

  return (
    <div
      className={`
        bg-white rounded-xl border p-4 transition-all duration-300 animate-fade-in
        ${
          isChanged
            ? 'border-emerald-400 shadow-md shadow-emerald-500/10 ring-2 ring-emerald-400/20'
            : 'border-slate-200 shadow-2xs hover:border-slate-300'
        }
      `}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <div
            className={`w-7 h-7 rounded-lg flex items-center justify-center ${
              isChanged ? 'bg-emerald-100 text-emerald-700' : 'bg-[#FAF7F7] text-[#70132B]'
            }`}
          >
            <Icon size={15} />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
              {metric.label}
            </p>
          </div>
        </div>
        <StatusBadge status={metric.status} note={metric.note} changed={isChanged} />
      </div>

      <div className="flex items-end justify-between mt-1">
        <div>
          <span
            className={`text-2xl font-black tabular-nums tracking-tight ${
              isChanged ? 'text-emerald-600' : 'text-slate-800'
            }`}
          >
            {metric.value}
          </span>
          <span className="text-xs text-slate-400 ml-1 font-semibold">{metric.unit}</span>
        </div>
        {metric.target && (
          <p className="text-[10px] text-slate-500 font-medium">
            Target:{' '}
            <span className="font-bold text-slate-700">
              {metric.id === 'metallisation' ? '≥ ' : ''}
              {metric.target} {metric.unit}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}

function CoalProximateAnalysisTable() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden animate-fade-in">
      <div className="bg-[#FAF7F7] border-b border-slate-200 px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Layers size={15} className="text-[#70132B]" />
          <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
            Coal Inventory & Proximate Analysis
          </h3>
        </div>
        <span className="text-[10px] text-[#70132B] bg-[#FDF2F4] border border-[#F5D0D6] px-2.5 py-0.5 rounded-full font-bold">
          Active Stock: 23,400 t
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-600">
              <th className="text-left px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Coal Grade / Source
              </th>
              <th className="text-right px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Stock (t)
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Blend %
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                VM %
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Ash %
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Moist %
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                FC %
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Quality Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {coalProximateAnalysis.map((coal) => (
              <tr key={coal.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-4 py-2.5 text-xs font-bold text-slate-800">
                  {coal.name}
                  <span className="block text-[9px] font-medium text-slate-400">
                    {coal.type}
                  </span>
                </td>
                <td className="px-3 py-2.5 text-xs text-right font-mono font-bold text-slate-700">
                  {coal.stock.toLocaleString()} t
                </td>
                <td className="px-3 py-2.5 text-xs text-center font-mono font-bold text-[#70132B]">
                  {coal.blend}%
                </td>
                <td className="px-3 py-2.5 text-xs text-center font-mono text-slate-700">
                  {coal.vm}%
                </td>
                <td className="px-3 py-2.5 text-xs text-center font-mono text-slate-700">
                  {coal.ash}%
                </td>
                <td className="px-3 py-2.5 text-xs text-center font-mono text-slate-700">
                  {coal.moisture}%
                </td>
                <td className="px-3 py-2.5 text-xs text-center font-mono text-slate-700 font-semibold">
                  {coal.fc}%
                </td>
                <td className="px-3 py-2.5 text-center">
                  <span
                    className={`inline-block text-[9px] font-bold px-2 py-0.5 rounded-full ${
                      coal.id === 'coal_c'
                        ? 'bg-amber-50 text-amber-800 border border-amber-200'
                        : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    }`}
                  >
                    {coal.status}
                  </span>
                </td>
              </tr>
            ))}

            {/* Composite Mix Summary Row */}
            <tr className="bg-[#FAF4F5] border-t-2 border-[#E5D2D5] font-bold">
              <td className="px-4 py-3 text-xs text-[#5C0D22]">
                <div className="flex items-center gap-1.5">
                  <Sparkles size={13} className="text-[#70132B]" />
                  <span>{compositeCoalMix.name}</span>
                </div>
                <span className="block text-[9px] text-[#8E1B38] font-semibold">
                  Weighted Average Blend Feed
                </span>
              </td>
              <td className="px-3 py-3 text-xs text-right font-mono font-black text-[#5C0D22]">
                {compositeCoalMix.stock.toLocaleString()} t
              </td>
              <td className="px-3 py-3 text-xs text-center font-mono font-black text-[#70132B]">
                {compositeCoalMix.blend}%
              </td>
              <td className="px-3 py-3 text-xs text-center font-mono font-black text-[#70132B]">
                {compositeCoalMix.vm}%
              </td>
              <td className="px-3 py-3 text-xs text-center font-mono font-black text-[#70132B]">
                {compositeCoalMix.ash}%
              </td>
              <td className="px-3 py-3 text-xs text-center font-mono font-black text-[#70132B]">
                {compositeCoalMix.moisture}%
              </td>
              <td className="px-3 py-3 text-xs text-center font-mono font-black text-[#70132B]">
                {compositeCoalMix.fc}%
              </td>
              <td className="px-3 py-3 text-center">
                <span className="inline-block text-[9px] font-bold px-2.5 py-0.5 rounded-full bg-[#70132B] text-white shadow-2xs">
                  Optimal Blend Target
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function FeederScadaGrid({ data, accepted }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden animate-fade-in">
      <div className="bg-[#FAF7F7] border-b border-slate-200 px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Gauge size={15} className="text-[#70132B]" />
          <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
            Feeder SCADA Streams
          </h3>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono">
          <Radio size={11} className="text-emerald-500" />
          <span>Real-time Weighfeeder Telemetry</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-600">
              <th className="text-left px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Weighfeeder Line
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Setpoint (t/h)
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Actual Flow (t/h)
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Deviation
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Stream Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((row) => (
              <tr
                key={row.feeder}
                className={`transition-colors ${
                  row.isDeviation ? 'bg-rose-50/70' : 'hover:bg-slate-50/50'
                }`}
              >
                <td className="px-4 py-2.5 text-xs font-bold text-slate-800">
                  {row.feeder}
                  <span className="block text-[9px] font-medium text-slate-400">
                    {row.feedType}
                  </span>
                </td>
                <td className="px-3 py-2.5 text-xs text-center font-mono text-slate-700 font-semibold">
                  {row.setpoint.toFixed(2)}
                </td>
                <td
                  className={`px-3 py-2.5 text-xs text-center font-mono font-black ${
                    row.isDeviation ? 'text-rose-600' : 'text-slate-800'
                  }`}
                >
                  {row.actual.toFixed(2)}
                </td>
                <td
                  className={`px-3 py-2.5 text-xs text-center font-mono font-bold ${
                    row.isDeviation ? 'text-rose-600' : 'text-emerald-700'
                  }`}
                >
                  {row.deviation}
                </td>
                <td className="px-3 py-2.5 text-center">
                  {row.isDeviation ? (
                    <span className="inline-flex items-center gap-1 text-[9px] font-extrabold px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 border border-rose-300 animate-pulse">
                      <AlertTriangle size={10} />
                      {row.deviationLabel || '+14% Overfeeding'}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle2 size={10} />
                      Normal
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

function TrendChart({ data }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-5 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Activity size={16} className="text-[#70132B]" />
          <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
            Historical Trends & 2-Hour Prediction Band
          </h3>
        </div>
        <span className="text-[10px] text-slate-400 font-mono font-medium">
          24h History • 2h Shaded Horizon
        </span>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <ComposedChart data={data} margin={{ top: 10, right: 20, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 10, fill: '#64748B' }}
            tickLine={false}
            axisLine={{ stroke: '#E2E8F0' }}
          />
          <YAxis
            yAxisId="left"
            tick={{ fontSize: 10, fill: '#64748B' }}
            tickLine={false}
            axisLine={false}
            label={{
              value: 'Feed Rate (t/h)',
              angle: -90,
              position: 'insideLeft',
              style: { fontSize: 10, fill: '#64748B', fontWeight: 600 },
            }}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            tick={{ fontSize: 10, fill: '#64748B' }}
            tickLine={false}
            axisLine={false}
            label={{
              value: 'Kiln RPM',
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

          {/* Prediction Band Area */}
          <Area
            yAxisId="left"
            dataKey="feedRatePredHigh"
            stroke="none"
            fill="#70132B"
            fillOpacity={0.12}
            name="Feed Rate Prediction Horizon"
            dot={false}
          />
          <Area
            yAxisId="left"
            dataKey="feedRatePredLow"
            stroke="none"
            fill="#FFFFFF"
            fillOpacity={1}
            name=" "
            dot={false}
            legendType="none"
          />

          {/* Historical Lines */}
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="feedRate"
            stroke="#70132B"
            strokeWidth={2}
            dot={false}
            name="Feed Rate Actual (t/h)"
            connectNulls={false}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="rpm"
            stroke="#D97706"
            strokeWidth={2}
            dot={false}
            name="Kiln RPM Actual"
            connectNulls={false}
          />

          {/* Predicted Lines */}
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="feedRatePred"
            stroke="#70132B"
            strokeWidth={2}
            strokeDasharray="5 3"
            dot={false}
            name="Feed Rate (Predicted)"
            connectNulls={false}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="rpmPred"
            stroke="#D97706"
            strokeWidth={2}
            strokeDasharray="5 3"
            dot={false}
            name="RPM (Predicted)"
            connectNulls={false}
          />

          <ReferenceLine
            x="00:00"
            yAxisId="left"
            stroke="#94A3B8"
            strokeDasharray="4 4"
            label={{
              value: 'NOW',
              position: 'top',
              style: { fontSize: 9, fill: '#64748B', fontWeight: 700 },
            }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

function ActionFeed() {
  return (
    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 animate-fade-in shadow-2xs">
      <div className="flex items-center gap-2">
        <Clock size={14} className="text-emerald-700" />
        <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
          Action Feed & Audit Log
        </h4>
      </div>
      <p className="text-xs md:text-sm text-emerald-800 mt-1.5 font-medium">
        <span className="font-mono text-xs bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded font-bold mr-2">
          14:02 IST
        </span>
        Recommendations Applied — Kiln RPM set to{' '}
        <span className="font-extrabold text-emerald-950">0.35</span>. Ore Feed set to{' '}
        <span className="font-extrabold text-emerald-950">36.5 t/h</span>. Overfeeding deviation cleared.
      </p>
    </div>
  );
}

export default function DataTab({ demoState }) {
  const accepted = demoState === 'accepted';
  const metrics = accepted ? metricsAccepted : metricsPreAlert;
  const feederData = accepted ? feederScadaAccepted : feederScadaPreAlert;
  const chartData = accepted ? chartDataAccepted : chartDataPreAlert;

  return (
    <div className="space-y-6">
      {/* Action Feed (State 3 Accepted only) */}
      {accepted && <ActionFeed />}

      {/* ─── Row 1: Predictive Metric Cards (Live, 1 Hour Ahead) ─── */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-1 h-4 bg-[#70132B] rounded-full" />
          <h3 className="text-xs font-extrabold text-[#330814] uppercase tracking-wider">
            Predictive Operations Horizon — 1 Hour Ahead
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {metrics.map((m) => (
            <MetricCard key={m.id} metric={m} accepted={accepted} />
          ))}
        </div>
      </div>

      {/* ─── Row 2: Coal Inventory & Proximate Analysis Table ─── */}
      <div>
        <CoalProximateAnalysisTable />
      </div>

      {/* ─── Row 3: Feeder SCADA Streams & Historical Trend Chart ─── */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-6">
          <FeederScadaGrid data={feederData} accepted={accepted} />
        </div>
        <div className="xl:col-span-6">
          <TrendChart data={chartData} />
        </div>
      </div>
    </div>
  );
}

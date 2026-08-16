import React from 'react';
import {
  BarChart3,
  TrendingUp,
  Percent,
  Thermometer,
  Clock,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Minus,
  Sparkles,
  Radio,
  ArrowUpRight,
  Flame,
  Zap,
  Activity,
  Layers,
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
  qualityMetricsPreAlert,
  qualityMetricsAccepted,
  thermalProfileMatrix,
  driQualityGradesPreAlert,
  driQualityGradesAccepted,
  qualityChartDataPreAlert,
  qualityChartDataAccepted,
} from '../../data/mockData';

const qualityMetricIcons = {
  dri_production: Activity,
  metallisation: Percent,
  total_fe: Zap,
  metallic_fe: Sparkles,
  carbon_content: Flame,
  daily_gap: BarChart3,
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

function QualityHeroCard({ metric, accepted }) {
  const Icon = qualityMetricIcons[metric.id] || BarChart3;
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

function ThermalZoningMatrixTable({ accepted }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden animate-fade-in">
      <div className="bg-[#FAF7F7] border-b border-slate-200 px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Thermometer size={15} className="text-[#70132B]" />
          <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
            Kiln Shell & Bed Temperature Profile Matrix (TC-01 to TC-06)
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-500 font-mono">
            Radiation Loss: <strong>14.2 kW/m²</strong>
          </span>
          <span className="text-[10px] text-[#70132B] bg-[#FDF2F4] border border-[#F5D0D6] px-2.5 py-0.5 rounded-full font-bold">
            6 Thermal Zones Active
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-600">
              <th className="text-left px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Kiln Zone & Thermocouple Sensor
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Current Bed Temp
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Optimal Target Envelope
              </th>
              <th className="text-left px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Heat Transfer Mechanism
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Thermal State
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {thermalProfileMatrix.map((zone, idx) => {
              const currentT = accepted && zone.isAlert ? 1035 : zone.currentTemp;
              const isAlerting = !accepted && zone.isAlert;

              return (
                <tr
                  key={idx}
                  className={`transition-colors ${
                    isAlerting ? 'bg-rose-50/70' : 'hover:bg-slate-50/50'
                  }`}
                >
                  <td className="px-4 py-3 text-xs font-bold text-slate-800">
                    {zone.sensor}
                  </td>
                  <td
                    className={`px-3 py-3 text-xs text-center font-mono font-black ${
                      isAlerting
                        ? 'text-rose-600'
                        : accepted && zone.isAlert
                          ? 'text-emerald-700'
                          : 'text-slate-800'
                    }`}
                  >
                    {currentT}°C
                  </td>
                  <td className="px-3 py-3 text-xs text-center font-mono text-slate-600 font-semibold">
                    {zone.targetRange}
                  </td>
                  <td className="px-3 py-3 text-xs text-slate-600 font-medium">
                    {zone.heatTransfer}
                  </td>
                  <td className="px-3 py-3 text-center">
                    {isAlerting ? (
                      <span className="inline-flex items-center gap-1 text-[9px] font-extrabold px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 border border-rose-300 animate-pulse">
                        <AlertTriangle size={10} />
                        COLD REDUCTION ZONE (-40°C)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 size={10} />
                        OPTIMAL (1035°C)
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProductQualityGradeSplit({ accepted }) {
  const grades = accepted ? driQualityGradesAccepted : driQualityGradesPreAlert;

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden animate-fade-in">
      <div className="bg-[#FAF7F7] border-b border-slate-200 px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Layers size={15} className="text-[#70132B]" />
          <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
            DRI Product Quality Grades & Lab Telemetry
          </h3>
        </div>
        <span className="text-[10px] text-slate-500 font-mono">
          Non-Mag Char: <strong>18.5 kg/t DRI</strong>
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-600">
              <th className="text-left px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Product Quality Grade
              </th>
              <th className="text-left px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Application & SMS Specification
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Current Batch %
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Target Share
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Grade Assessment
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {grades.map((g, idx) => (
              <tr
                key={idx}
                className={`hover:bg-slate-50/50 transition-colors ${
                  g.isWarning && !accepted ? 'bg-amber-50/40' : ''
                }`}
              >
                <td className="px-4 py-2.5 text-xs font-bold text-slate-800">
                  {g.grade}
                </td>
                <td className="px-3 py-2.5 text-xs text-slate-600 font-medium">
                  {g.spec}
                </td>
                <td className="px-3 py-2.5 text-xs text-center font-mono font-black text-[#70132B]">
                  {g.share}%
                </td>
                <td className="px-3 py-2.5 text-xs text-center font-mono text-slate-600 font-semibold">
                  {g.targetShare}
                </td>
                <td className="px-3 py-2.5 text-center">
                  <span
                    className={`inline-block text-[9px] font-bold px-2 py-0.5 rounded-full ${
                      g.isWarning && !accepted
                        ? 'bg-amber-50 text-amber-800 border border-amber-200'
                        : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    }`}
                  >
                    {g.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function QualityHistoricalTrendsChart({ data }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-5 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Activity size={16} className="text-[#70132B]" />
          <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
            DRI Production (t/h), Metallisation (%) & Peak Zone Temp (°C) Horizon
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
            yAxisId="prod"
            domain={[18, 32]}
            tick={{ fontSize: 10, fill: '#64748B' }}
            tickLine={false}
            axisLine={false}
            label={{
              value: 'DRI Production (t/h)',
              angle: -90,
              position: 'insideLeft',
              style: { fontSize: 10, fill: '#64748B', fontWeight: 600 },
            }}
          />
          <YAxis
            yAxisId="met"
            orientation="right"
            domain={[72, 86]}
            tick={{ fontSize: 10, fill: '#64748B' }}
            tickLine={false}
            axisLine={false}
            label={{
              value: 'Metallisation (%)',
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

          {/* SMS Grade A Reference Line */}
          <ReferenceLine
            yAxisId="met"
            y={80.0}
            stroke="#059669"
            strokeWidth={2}
            strokeDasharray="4 4"
            label={{
              value: 'SMS Grade A Target: 80.0%',
              position: 'insideTopRight',
              style: { fontSize: 9, fill: '#059669', fontWeight: 700 },
            }}
          />

          <ReferenceLine
            x="00:00"
            yAxisId="prod"
            stroke="#94A3B8"
            strokeDasharray="4 4"
            label={{
              value: 'NOW',
              position: 'top',
              style: { fontSize: 9, fill: '#64748B', fontWeight: 700 },
            }}
          />

          {/* DRI Production Line */}
          <Line
            yAxisId="prod"
            type="monotone"
            dataKey="production"
            stroke="#70132B"
            strokeWidth={2.5}
            dot={false}
            name="DRI Production Actual (t/h)"
          />
          <Line
            yAxisId="prod"
            type="monotone"
            dataKey="productionPred"
            stroke="#70132B"
            strokeWidth={2}
            strokeDasharray="5 3"
            dot={false}
            name="DRI Production (Predicted)"
          />

          {/* Metallisation Line */}
          <Line
            yAxisId="met"
            type="monotone"
            dataKey="metallisation"
            stroke="#059669"
            strokeWidth={2.5}
            dot={false}
            name="Metallisation Actual (%)"
          />
          <Line
            yAxisId="met"
            type="monotone"
            dataKey="metallisationPred"
            stroke="#059669"
            strokeWidth={2}
            strokeDasharray="5 3"
            dot={false}
            name="Metallisation (Predicted)"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

function QualityActionFeed() {
  return (
    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 animate-fade-in shadow-2xs">
      <div className="flex items-center gap-2">
        <Clock size={14} className="text-emerald-700" />
        <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
          Action Feed & Audit Log (DRI Quality & Throughput)
        </h4>
      </div>
      <p className="text-xs md:text-sm text-emerald-800 mt-1.5 font-medium">
        <span className="font-mono text-xs bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded font-bold mr-2">
          14:10 IST
        </span>
        Thermal & Quality Prescriptions Applied — SAF-4 damper set to{' '}
        <span className="font-extrabold text-emerald-950">74%</span>. Peak Reduction Zone raised to{' '}
        <span className="font-extrabold text-emerald-950">1035°C</span>. Ore Throughput ramped to{' '}
        <span className="font-extrabold text-emerald-950">37.0 t/h</span>. SMS Grade A achieved (80.6% Met).
      </p>
    </div>
  );
}

export default function QualityDataTab({ demoState }) {
  const accepted = demoState === 'accepted';
  const metrics = accepted ? qualityMetricsAccepted : qualityMetricsPreAlert;
  const chartData = accepted ? qualityChartDataAccepted : qualityChartDataPreAlert;

  return (
    <div className="space-y-6">
      {/* Action Feed (State 3 Accepted only) */}
      {accepted && <QualityActionFeed />}

      {/* ─── Row 1: Top KPI Metric Hero Cards (6 cards) ─── */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-1 h-4 bg-[#70132B] rounded-full" />
          <h3 className="text-xs font-extrabold text-[#330814] uppercase tracking-wider">
            DRI Quality & Throughput Operational Telemetry
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
          {metrics.map((m) => (
            <QualityHeroCard key={m.id} metric={m} accepted={accepted} />
          ))}
        </div>
      </div>

      {/* ─── Row 2: Thermal Zoning Matrix Table ─── */}
      <div>
        <ThermalZoningMatrixTable accepted={accepted} />
      </div>

      {/* ─── Row 3: Product Quality Grades & Historical Trends Chart ─── */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-5">
          <ProductQualityGradeSplit accepted={accepted} />
        </div>
        <div className="xl:col-span-7">
          <QualityHistoricalTrendsChart data={chartData} />
        </div>
      </div>
    </div>
  );
}

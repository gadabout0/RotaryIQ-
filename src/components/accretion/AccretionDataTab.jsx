import React from 'react';
import {
  ShieldAlert,
  Gauge,
  Thermometer,
  Zap,
  Calendar,
  Flame,
  AlertTriangle,
  CheckCircle2,
  Minus,
  ArrowUpRight,
  Wind,
  Activity,
  Layers,
  Clock,
  Radio,
  Sliders,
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
  accretionMetricsPreAlert,
  accretionMetricsAccepted,
  shellScannerMatrix,
  aerodynamicsTelemetryPreAlert,
  aerodynamicsTelemetryAccepted,
  accretionChartDataPreAlert,
  accretionChartDataAccepted,
} from '../../data/mockData';

const accretionMetricIcons = {
  asi: ShieldAlert,
  ring_location: Layers,
  delta_p: Gauge,
  motor_current: Zap,
  campaign_rul: Calendar,
  scc_degradation: Flame,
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

function AccretionHeroCard({ metric, accepted }) {
  const Icon = accretionMetricIcons[metric.id] || ShieldAlert;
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

function ShellThermalProfileTable({ accepted }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden animate-fade-in">
      <div className="bg-[#FAF7F7] border-b border-slate-200 px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Thermometer size={15} className="text-[#70132B]" />
          <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
            Infrared Kiln Shell Scanner & Pyrometer Thermal Profile (0m to 72m)
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-500 font-mono">
            Scanning Resolution: <strong>0.5m interval</strong>
          </span>
          <span className="text-[10px] text-[#70132B] bg-[#FDF2F4] border border-[#F5D0D6] px-2.5 py-0.5 rounded-full font-bold">
            5 Shell Sectors
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-600">
              <th className="text-left px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Kiln Shell Zone & Coordinates
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Measured Shell Temp
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Refractory Normal Baseline
              </th>
              <th className="text-left px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Digital Twin Shell Diagnosis
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Accretion State
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {shellScannerMatrix.map((item, idx) => {
              const currentT = accepted && item.isAlert ? 270 : item.shellTemp;
              const isAlerting = !accepted && item.isAlert;

              return (
                <tr
                  key={idx}
                  className={`transition-colors ${
                    isAlerting ? 'bg-rose-50/70' : 'hover:bg-slate-50/50'
                  }`}
                >
                  <td className="px-4 py-3 text-xs font-bold text-slate-800">
                    {item.zone}
                  </td>
                  <td
                    className={`px-3 py-3 text-xs text-center font-mono font-black ${
                      isAlerting
                        ? 'text-rose-600'
                        : accepted && item.isAlert
                          ? 'text-emerald-700'
                          : 'text-slate-800'
                    }`}
                  >
                    {currentT}°C
                  </td>
                  <td className="px-3 py-3 text-xs text-center font-mono text-slate-600 font-semibold">
                    {item.refractoryBaseline}
                  </td>
                  <td className="px-3 py-3 text-xs text-slate-600 font-medium">
                    {accepted && item.isAlert
                      ? 'Ring deposit fractured and shed; normal refractory heat transfer restored'
                      : item.diagnosis}
                  </td>
                  <td className="px-3 py-3 text-center">
                    {isAlerting ? (
                      <span className="inline-flex items-center gap-1 text-[9px] font-extrabold px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 border border-rose-300 animate-pulse">
                        <AlertTriangle size={10} />
                        COLD SPOT ALERT (-110°C)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 size={10} />
                        {accepted && item.isAlert ? 'DESCALED & NORMAL' : 'CLEAN'}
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

function AerodynamicsTelemetryTable({ accepted }) {
  const telemetry = accepted ? aerodynamicsTelemetryAccepted : aerodynamicsTelemetryPreAlert;

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden animate-fade-in">
      <div className="bg-[#FAF7F7] border-b border-slate-200 px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Wind size={15} className="text-[#70132B]" />
          <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
            Kiln Aerodynamics & Drive Telemetry
          </h3>
        </div>
        <span className="text-[10px] text-slate-500 font-mono">
          ID Fan & Drive Telemetry
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-600">
              <th className="text-left px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Telemetry Parameter
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Actual Value
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Clean Baseline
              </th>
              <th className="text-left px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Operational Deviation & Notes
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {telemetry.map((t, idx) => (
              <tr
                key={idx}
                className={`hover:bg-slate-50/50 transition-colors ${
                  t.isWarning && !accepted ? 'bg-amber-50/40' : ''
                }`}
              >
                <td className="px-4 py-2.5 text-xs font-bold text-slate-800">
                  {t.parameter}
                </td>
                <td className="px-3 py-2.5 text-xs text-center font-mono font-black text-[#70132B]">
                  {t.value}
                </td>
                <td className="px-3 py-2.5 text-xs text-center font-mono text-slate-600 font-semibold">
                  {t.baseline}
                </td>
                <td className="px-3 py-2.5 text-xs text-slate-600 font-medium">
                  {t.note}
                </td>
                <td className="px-3 py-2.5 text-center">
                  <span
                    className={`inline-block text-[9px] font-bold px-2 py-0.5 rounded-full ${
                      t.isWarning && !accepted
                        ? 'bg-rose-50 text-rose-800 border border-rose-200'
                        : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    }`}
                  >
                    {t.status}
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

function AccretionHistoricalTrendsChart({ data }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-5 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Activity size={16} className="text-[#70132B]" />
          <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
            Accretion Severity Index (ASI %), Differential Pressure (ΔP) & Cold Spot Horizon
          </h3>
        </div>
        <span className="text-[10px] text-slate-400 font-mono font-medium">
          24h History • 2h Horizon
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
            yAxisId="asi"
            domain={[20, 100]}
            tick={{ fontSize: 10, fill: '#64748B' }}
            tickLine={false}
            axisLine={false}
            label={{
              value: 'Accretion Severity Index (%)',
              angle: -90,
              position: 'insideLeft',
              style: { fontSize: 10, fill: '#64748B', fontWeight: 600 },
            }}
          />
          <YAxis
            yAxisId="deltaP"
            orientation="right"
            domain={[1.0, 7.0]}
            tick={{ fontSize: 10, fill: '#64748B' }}
            tickLine={false}
            axisLine={false}
            label={{
              value: 'Differential Pressure ΔP (mbar)',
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

          {/* ASI Alert Threshold Line */}
          <ReferenceLine
            yAxisId="asi"
            y={65}
            stroke="#F59E0B"
            strokeWidth={1.5}
            strokeDasharray="4 4"
            label={{
              value: 'ASI Alert: 65%',
              position: 'insideTopLeft',
              style: { fontSize: 9, fill: '#D97706', fontWeight: 700 },
            }}
          />

          {/* ASI Critical Shutdown Line */}
          <ReferenceLine
            yAxisId="asi"
            y={85}
            stroke="#DC2626"
            strokeWidth={2}
            strokeDasharray="4 4"
            label={{
              value: 'Critical Shutdown: 85%',
              position: 'insideTopLeft',
              style: { fontSize: 9, fill: '#DC2626', fontWeight: 700 },
            }}
          />

          <ReferenceLine
            x="00:00"
            yAxisId="asi"
            stroke="#94A3B8"
            strokeDasharray="4 4"
            label={{
              value: 'NOW',
              position: 'top',
              style: { fontSize: 9, fill: '#64748B', fontWeight: 700 },
            }}
          />

          {/* ASI Severity Line */}
          <Line
            yAxisId="asi"
            type="monotone"
            dataKey="asi"
            stroke="#E11D48"
            strokeWidth={2.5}
            dot={false}
            name="ASI Actual (%)"
          />
          <Line
            yAxisId="asi"
            type="monotone"
            dataKey="asiPred"
            stroke="#E11D48"
            strokeWidth={2}
            strokeDasharray="5 3"
            dot={false}
            name="ASI (Predicted)"
          />

          {/* Differential Pressure Line */}
          <Line
            yAxisId="deltaP"
            type="monotone"
            dataKey="deltaP"
            stroke="#0284C7"
            strokeWidth={2.5}
            dot={false}
            name="ΔP Actual (mbar)"
          />
          <Line
            yAxisId="deltaP"
            type="monotone"
            dataKey="deltaPPred"
            stroke="#0284C7"
            strokeWidth={2}
            strokeDasharray="5 3"
            dot={false}
            name="ΔP (Predicted)"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

function AccretionActionFeed() {
  return (
    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 animate-fade-in shadow-2xs">
      <div className="flex items-center gap-2">
        <Clock size={14} className="text-emerald-700" />
        <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
          Action Feed & Audit Log (Accretion & Descaling)
        </h4>
      </div>
      <p className="text-xs md:text-sm text-emerald-800 mt-1.5 font-medium">
        <span className="font-mono text-xs bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded font-bold mr-2">
          14:15 IST
        </span>
        Controlled Thermal Shock Cycle Initiated — SAF-4 air throttled by{' '}
        <span className="font-extrabold text-emerald-950">-25%</span> for 4h. High-Ash Coal C shifted to{' '}
        <span className="font-extrabold text-emerald-950">10%</span>. Drive speed set to{' '}
        <span className="font-extrabold text-emerald-950">0.36 RPM</span>. Zone 4 ring fractured and discharged. ASI reduced to 38%.
      </p>
    </div>
  );
}

export default function AccretionDataTab({ demoState }) {
  const accepted = demoState === 'accepted';
  const metrics = accepted ? accretionMetricsAccepted : accretionMetricsPreAlert;
  const chartData = accepted ? accretionChartDataAccepted : accretionChartDataPreAlert;

  return (
    <div className="space-y-6">
      {/* Action Feed (State 3 Accepted only) */}
      {accepted && <AccretionActionFeed />}

      {/* ─── Row 1: Top KPI Metric Hero Cards (6 cards) ─── */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-1 h-4 bg-[#70132B] rounded-full" />
          <h3 className="text-xs font-extrabold text-[#330814] uppercase tracking-wider">
            Accretion Prediction & Kiln Integrity Telemetry
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
          {metrics.map((m) => (
            <AccretionHeroCard key={m.id} metric={m} accepted={accepted} />
          ))}
        </div>
      </div>

      {/* ─── Row 2: Infrared Shell Scanner Matrix Table ─── */}
      <div>
        <ShellThermalProfileTable accepted={accepted} />
      </div>

      {/* ─── Row 3: Aerodynamics Telemetry & Historical Trends Chart ─── */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-5">
          <AerodynamicsTelemetryTable accepted={accepted} />
        </div>
        <div className="xl:col-span-7">
          <AccretionHistoricalTrendsChart data={chartData} />
        </div>
      </div>
    </div>
  );
}

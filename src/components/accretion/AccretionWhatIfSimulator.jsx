import React, { useState, useMemo } from 'react';
import {
  Sliders,
  RotateCcw,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Thermometer,
  Flame,
  Wind,
  Layers,
  Calendar,
  IndianRupee,
  Activity,
  ShieldAlert,
  Clock,
} from 'lucide-react';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';

export default function AccretionWhatIfSimulator() {
  // ─── 3 Interactive Sliders State (Prompt 3) ───
  const [coalAst, setCoalAst] = useState(1180); // 1100°C to 1350°C
  const [saf4Ratio, setSaf4Ratio] = useState(65); // 30% to 80%
  const [oreFines, setOreFines] = useState(8.4); // 2% to 15%

  // Reset to default baseline
  const handleReset = () => {
    setCoalAst(1180);
    setSaf4Ratio(65);
    setOreFines(8.4);
  };

  // Apply AI Recommended Optimum
  const handleSetOptimum = () => {
    setCoalAst(1280);
    setSaf4Ratio(45);
    setOreFines(4.2);
  };

  // ─── Dynamic Physics Calculations ───
  const {
    growthRateMmDay,
    daysToCriticalChoke,
    dailyThermalLossInr,
    descalingWindow,
    isCritical,
  } = useMemo(() => {
    // Baseline: AST = 1180°C, SAF-4 = 65%, Fines = 8.4% -> Growth = 12.4 mm/day, Days to Choke = 14 Days
    const baseAst = 1180;
    const baseSaf = 65;
    const baseFines = 8.4;

    const astDelta = coalAst - baseAst; // e.g. +100°C reduces slagging
    const safDelta = saf4Ratio - baseSaf; // e.g. -20% reduces localized flame
    const finesDelta = oreFines - baseFines; // e.g. -4.2% reduces adhesive particles

    // Growth Rate model (mm/day):
    // Drops significantly with higher AST (-0.06 mm/day per +10°C AST)
    // Increases with excess SAF-4 air (+0.18 mm/day per +1% air)
    // Increases with ore fines (+0.8 mm/day per +1% fines)
    const rawGrowth = 12.4 - (astDelta * 0.055) + (safDelta * 0.18) + (finesDelta * 0.85);
    const growth = Math.max(1.2, Number(rawGrowth.toFixed(1)));

    // Days to critical choking (annular dam reaching 60% constriction):
    // Baseline 14 days when growth is 12.4 mm/day
    // When growth drops to 2.5 mm/day, campaign life extends to 50+ days
    const rawDays = Math.round((14 * 12.4) / growth);
    const days = Math.min(90, Math.max(3, rawDays));

    // Daily Thermal Degradation Penalty in wasted coal (₹/day):
    // Direct correlation with annular ring restriction and thermal insulation
    const rawPenalty = Math.round((growth / 12.4) * 72000);
    const penalty = Math.max(0, rawPenalty);

    // Descaling recommendation window
    const windowDate = days <= 14 ? 'IMMEDIATE (Within 24-48 hrs)' : `Scheduled in +${days - 10} Days`;

    return {
      growthRateMmDay: growth,
      daysToCriticalChoke: days,
      dailyThermalLossInr: penalty,
      descalingWindow: windowDate,
      isCritical: days <= 14,
    };
  }, [coalAst, saf4Ratio, oreFines]);

  // Sensitivity Response Curve across Coal AST spectrum (1100°C to 1350°C)
  const astSensitivityCurve = useMemo(() => {
    const points = [];
    for (let t = 1100; t <= 1350; t += 25) {
      const astDelta = t - 1180;
      const safDelta = saf4Ratio - 65;
      const finesDelta = oreFines - 8.4;
      
      const growth = Math.max(1.2, Number((12.4 - (astDelta * 0.055) + (safDelta * 0.18) + (finesDelta * 0.85)).toFixed(1)));
      const days = Math.min(90, Math.max(3, Math.round((14 * 12.4) / growth)));
      
      points.push({
        ast: `${t}°C`,
        growthRate: growth,
        daysToChoke: days,
      });
    }
    return points;
  }, [saf4Ratio, oreFines]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* ─── Header & Mode Controls ─── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#70132B] flex items-center justify-center text-white">
            <Sliders size={18} />
          </div>
          <div>
            <h2 className="text-xs md:text-sm font-extrabold text-[#330814] uppercase tracking-wider">
              ACCRETION GROWTH & DESCALING WHAT-IF SIMULATOR
            </h2>
            <p className="text-[10px] text-slate-500 font-medium">
              Simulate coal ash softening kinetics, air impingement hotspots, and descaling duration.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleSetOptimum}
            className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-[#FDF2F4] text-[#70132B] border border-[#F5D0D6] hover:bg-[#FAE3E7] transition-colors"
          >
            <Sparkles size={13} />
            <span>Apply Recommended Optimum</span>
          </button>
          <button
            onClick={handleReset}
            title="Reset to default baseline"
            className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg text-slate-600 hover:bg-slate-100 border border-slate-200 transition-colors"
          >
            <RotateCcw size={13} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* ─── Main Grid: 3 Sliders on Left, Live Outputs on Right ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* ─── Left Column: 3 Interactive Sliders (7 cols) ─── */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-xs font-extrabold text-[#330814] uppercase tracking-wider flex items-center gap-2">
              <Sliders size={14} className="text-[#70132B]" />
              <span>Mineralogical & Operational Sliders</span>
            </h3>
            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase">Interactive Inputs</span>
          </div>

          {/* Slider 1: Coal Ash Softening Temperature (AST) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Flame size={14} className="text-[#70132B]" />
                <span>Coal Ash Softening Temperature (AST)</span>
              </label>
              <div className="flex items-baseline gap-1 bg-[#FAF7F7] border border-[#E5D7D9] px-2.5 py-1 rounded-lg">
                <span className="text-sm font-black font-mono text-[#70132B]">{coalAst}</span>
                <span className="text-[10px] font-bold text-slate-500">°C</span>
              </div>
            </div>
            <input
              type="range"
              min="1100"
              max="1350"
              step="10"
              value={coalAst}
              onChange={(e) => setCoalAst(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#70132B]"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>1100°C (Slagging Risk)</span>
              <span className="text-[#70132B] font-bold">Default: 1180°C | Opt: 1280°C</span>
              <span>1350°C (Refractory Safe)</span>
            </div>
          </div>

          {/* Slider 2: Shell Air Injection Ratio in Zone 4 */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Wind size={14} className="text-[#70132B]" />
                <span>SAF-4 Shell Air Injection Damper</span>
              </label>
              <div className="flex items-baseline gap-1 bg-[#FAF7F7] border border-[#E5D7D9] px-2.5 py-1 rounded-lg">
                <span className="text-sm font-black font-mono text-[#70132B]">{saf4Ratio}</span>
                <span className="text-[10px] font-bold text-slate-500">%</span>
              </div>
            </div>
            <input
              type="range"
              min="30"
              max="80"
              step="1"
              value={saf4Ratio}
              onChange={(e) => setSaf4Ratio(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#70132B]"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>30% (Low Flame)</span>
              <span className="text-[#70132B] font-bold">Default: 65% | Shock: 45%</span>
              <span>80% (Severe Hotspot)</span>
            </div>
          </div>

          {/* Slider 3: Feed Ore Fines Proportion */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Layers size={14} className="text-[#70132B]" />
                <span>Feed Ore Fines (&lt;3mm) Proportion</span>
              </label>
              <div className="flex items-baseline gap-1 bg-[#FAF7F7] border border-[#E5D7D9] px-2.5 py-1 rounded-lg">
                <span className="text-sm font-black font-mono text-[#70132B]">{oreFines}</span>
                <span className="text-[10px] font-bold text-slate-500">%</span>
              </div>
            </div>
            <input
              type="range"
              min="2.0"
              max="15.0"
              step="0.2"
              value={oreFines}
              onChange={(e) => setOreFines(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#70132B]"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>2.0% (Screened)</span>
              <span className="text-[#70132B] font-bold">Current: 8.4% | Target: &lt;4%</span>
              <span>15.0% (Severe Dust)</span>
            </div>
          </div>

          {/* Physics Note */}
          <div className="bg-[#FAF7F7] border border-[#E8DCDD] rounded-lg p-3 text-[11px] text-slate-600 space-y-1">
            <p className="font-bold text-[#4A0A1A] flex items-center gap-1">
              <Sparkles size={13} className="text-[#70132B]" />
              <span>Eutectic Slag & Ring Fracture Physics:</span>
            </p>
            <p className="text-[10px] leading-relaxed">
              When coal ash has an AST below <strong className="text-slate-800">1200°C</strong>, free iron oxides react to form fayalite (<strong className="text-slate-800">Fe2SiO4</strong>) which melts at ~1177°C. Throttling SAF-4 air creates a thermal contraction gradient, fracturing the ring from the refractory brick face without stopping the kiln.
            </p>
          </div>
        </div>

        {/* ─── Right Column: Dynamic Real-time Output Panel (5 cols) ─── */}
        <div className="lg:col-span-6 space-y-4">
          
          {/* Output 1: Campaign Choking Risk Card */}
          <div
            className={`p-5 rounded-xl border transition-all duration-300 shadow-2xs ${
              isCritical
                ? 'bg-rose-50/90 border-rose-300 ring-2 ring-rose-300/40'
                : 'bg-emerald-50/70 border-emerald-300'
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                  Predicted Campaign Health
                </p>
                <h4 className="text-sm font-bold text-slate-800">
                  Days to Critical Kiln Choking / Shutdown
                </h4>
              </div>
              <span
                className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                  isCritical
                    ? 'bg-rose-100 text-rose-800 border-rose-300 animate-pulse'
                    : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                }`}
              >
                {isCritical ? <AlertTriangle size={11} /> : <CheckCircle2 size={11} />}
                {isCritical ? 'CRITICAL OUTAGE RISK' : 'SAFE CAMPAIGN HORIZON'}
              </span>
            </div>

            <div className="flex items-baseline gap-2 my-1">
              <span
                className={`text-3xl font-black font-mono tracking-tight ${
                  isCritical ? 'text-rose-600' : 'text-emerald-700'
                }`}
              >
                {daysToCriticalChoke} Days
              </span>
              <span className="text-xs font-semibold text-slate-500">
                (Baseline RUL: 14 Days)
              </span>
            </div>

            <p className="text-[11px] text-slate-600 mt-1 font-medium leading-tight">
              {isCritical
                ? '⚠️ Forced Outage Threat: Accretion is growing rapidly at 12.4 mm/day. Kiln will choke within 14 days without thermal shock intervention.'
                : '✓ Campaign Preserved: Ring growth arrested to < 3 mm/day. Campaign extended safely toward 120-day nameplate cycle.'}
            </p>
          </div>

          {/* Output 2: Operational Degradation Grid (2x2 Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            
            {/* Growth Rate */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Predicted Growth Rate
              </p>
              <div className="flex items-baseline gap-1 mt-1">
                <span
                  className={`text-2xl font-black font-mono ${
                    growthRateMmDay > 6 ? 'text-rose-600' : 'text-emerald-700'
                  }`}
                >
                  {growthRateMmDay}
                </span>
                <span className="text-xs text-slate-500 font-semibold">mm / day</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                Baseline: <strong className="text-rose-600">12.4 mm/day</strong>
              </p>
            </div>

            {/* Daily Thermal Loss */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Daily Thermal Loss Penalty
              </p>
              <div className="flex items-baseline gap-1 mt-1">
                <span
                  className={`text-2xl font-black font-mono ${
                    dailyThermalLossInr > 30000 ? 'text-rose-600' : 'text-emerald-700'
                  }`}
                >
                  ₹{dailyThermalLossInr.toLocaleString()}
                </span>
                <span className="text-[10px] text-slate-400 font-semibold">/day</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                Extra coal burn: <strong className="text-slate-700">+0.02 t/t</strong>
              </p>
            </div>

            {/* Optimal Descaling Window */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs sm:col-span-2">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#70132B] uppercase tracking-wider">
                <Clock size={12} />
                <span>Recommended Descaling Window & Duration</span>
              </div>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-base font-black font-mono text-slate-800">
                  {descalingWindow}
                </span>
                <span className="text-xs text-emerald-700 font-bold bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                  4 Hours In-Situ Cycle
                </span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                No plant stoppage required • Throttles SAF-4 air during steady operation.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* ─── Bottom Section: Dynamic Sensitivity Chart ─── */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Activity size={16} className="text-[#70132B]" />
            <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
              Accretion Growth Rate & Days to Choke vs. Coal Ash Softening Temp (AST)
            </h3>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">
            At SAF-4 Air = {saf4Ratio}% | Ore Fines = {oreFines}%
          </span>
        </div>

        <ResponsiveContainer width="100%" height={230}>
          <ComposedChart data={astSensitivityCurve} margin={{ top: 10, right: 20, bottom: 0, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis
              dataKey="ast"
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={{ stroke: '#E2E8F0' }}
              label={{ value: 'Coal Ash Softening Temperature (AST °C)', position: 'insideBottom', offset: -2, style: { fontSize: 10, fill: '#64748B' } }}
            />
            <YAxis
              yAxisId="growth"
              domain={[0, 16]}
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={false}
              label={{ value: 'Growth Rate (mm/day)', angle: -90, position: 'insideLeft', style: { fontSize: 10, fill: '#64748B' } }}
            />
            <YAxis
              yAxisId="days"
              orientation="right"
              domain={[0, 90]}
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={false}
              label={{ value: 'Days to Choke', angle: 90, position: 'insideRight', style: { fontSize: 10, fill: '#64748B' } }}
            />
            <Tooltip
              formatter={(val, name) => [
                name === 'growthRate' ? `${val} mm/day` : `${val} Days`,
                name === 'growthRate' ? 'Accretion Growth Rate' : 'Days to Choke'
              ]}
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                fontSize: '11px',
              }}
            />
            
            {/* Safe Horizon Reference Line */}
            <ReferenceLine
              yAxisId="days"
              y={30}
              stroke="#059669"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              label={{
                value: 'Safe Horizon: > 30 Days',
                position: 'insideTopRight',
                style: { fontSize: 9, fill: '#059669', fontWeight: 700 },
              }}
            />

            <Area
              yAxisId="growth"
              type="monotone"
              dataKey="growthRate"
              stroke="#E11D48"
              strokeWidth={2}
              fill="#F43F5E"
              fillOpacity={0.08}
              name="growthRate"
            />

            <Line
              yAxisId="days"
              type="monotone"
              dataKey="daysToChoke"
              stroke="#0284C7"
              strokeWidth={2.5}
              dot={false}
              name="daysToChoke"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

import React, { useState, useMemo } from 'react';
import {
  Sliders,
  RotateCcw,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Percent,
  Thermometer,
  Wind,
  IndianRupee,
  Activity,
  BarChart3,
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

export default function QualityWhatIfSimulator() {
  // ─── 3 Interactive Sliders State (Prompt 3) ───
  const [airDamper, setAirDamper] = useState(62); // 40% to 90%
  const [bedFill, setBedFill] = useState(21); // 18% to 28%
  const [peakTemp, setPeakTemp] = useState(980); // 950°C to 1100°C

  // Reset to default baseline
  const handleReset = () => {
    setAirDamper(62);
    setBedFill(21);
    setPeakTemp(980);
  };

  // Apply AI Recommended Optimum
  const handleSetOptimum = () => {
    setAirDamper(74);
    setBedFill(24);
    setPeakTemp(1035);
  };

  // ─── Dynamic Physics Calculations ───
  const {
    predictedThroughput,
    predictedMetallisation,
    isGradeA,
    additionalDailyTon,
    dailyRevenueUpliftInr,
  } = useMemo(() => {
    // Baseline: Damper = 62%, Bed Fill = 21%, Peak Temp = 980°C -> Prod = 23.4 t/h, Met = 77.9%
    const baseDamper = 62;
    const baseBedFill = 21;
    const baseTemp = 980;

    const damperDelta = airDamper - baseDamper; // e.g. +12%
    const bedFillDelta = bedFill - baseBedFill; // e.g. +3%
    const tempDelta = peakTemp - baseTemp; // e.g. +55°C

    // Metallisation model (%):
    // Increases with peak reduction temp (+0.045% per °C between 980-1040°C)
    // Increases with air injection damper (+0.08% per +1% damper for complete freeboard CO combustion)
    // Slightly drops if bed is overloaded (>26% bed fill without RPM compensation)
    const overloadPenalty = bedFill > 25 ? (bedFill - 25) * 0.4 : 0;
    const rawMet = 77.9 + (tempDelta * 0.046) + (damperDelta * 0.08) - overloadPenalty;
    const met = Math.min(84.5, Math.max(72.0, Number(rawMet.toFixed(1))));

    // Hourly Throughput model (t/h DRI):
    // Increases with bed loading (+0.7 t/h per +1% bed fill)
    // Increases with thermal kinetics (+0.03 t/h per °C)
    const rawThroughput = 23.4 + (bedFillDelta * 0.72) + (tempDelta * 0.032) + (damperDelta * 0.04);
    const throughput = Math.min(30.0, Math.max(18.0, Number(rawThroughput.toFixed(1))));

    // Daily output (24 hrs) & Delta vs Baseline 23.4 t/h (561.6 TPD)
    const dailyCurrent = throughput * 24;
    const dailyBaseline = 23.4 * 24;
    const addDailyTon = Number((dailyCurrent - dailyBaseline).toFixed(1));

    // Daily Revenue / EBITDA Uplift:
    // Base DRI price = ₹28,500 / t
    // Grade A premium = ₹400 / t when Met >= 80.0%
    const gradeAPremium = met >= 80.0 ? 400 : 0;
    // Revenue from additional output + grade A quality premium
    const revenueFromVolume = Math.max(0, addDailyTon * 28500 * 0.16); // 16% gross margin contribution
    const revenueFromQuality = (throughput * 24) * gradeAPremium;
    const totalDailyUplift = Math.round(revenueFromVolume + revenueFromQuality);

    return {
      predictedThroughput: throughput,
      predictedMetallisation: met,
      isGradeA: met >= 80.0,
      additionalDailyTon: addDailyTon,
      dailyRevenueUpliftInr: totalDailyUplift,
    };
  }, [airDamper, bedFill, peakTemp]);

  // Sensitivity Response Curve across Peak Temperature spectrum (950°C to 1100°C)
  const tempSensitivityCurve = useMemo(() => {
    const points = [];
    for (let t = 950; t <= 1100; t += 25) {
      const tempDelta = t - 980;
      const damperDelta = airDamper - 62;
      const bedFillDelta = bedFill - 21;
      const overloadPenalty = bedFill > 25 ? (bedFill - 25) * 0.4 : 0;
      
      const met = Number((77.9 + (tempDelta * 0.046) + (damperDelta * 0.08) - overloadPenalty).toFixed(1));
      const throughput = Number((23.4 + (bedFillDelta * 0.72) + (tempDelta * 0.032) + (damperDelta * 0.04)).toFixed(1));
      
      points.push({
        temperature: `${t}°C`,
        metallisation: met,
        throughput,
      });
    }
    return points;
  }, [airDamper, bedFill]);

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
              DRI THROUGHPUT & QUALITY WHAT-IF SIMULATOR
            </h2>
            <p className="text-[10px] text-slate-500 font-medium">
              Simulate freeboard air injection, bed loading kinetics, and daily revenue expansion.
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
              <span>Thermal & Injection Variables</span>
            </h3>
            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase">Interactive Inputs</span>
          </div>

          {/* Slider 1: Shell Air Fan Damper */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Wind size={14} className="text-[#70132B]" />
                <span>SAF-4 Air Injection Damper</span>
              </label>
              <div className="flex items-baseline gap-1 bg-[#FAF7F7] border border-[#E5D7D9] px-2.5 py-1 rounded-lg">
                <span className="text-sm font-black font-mono text-[#70132B]">{airDamper}</span>
                <span className="text-[10px] font-bold text-slate-500">%</span>
              </div>
            </div>
            <input
              type="range"
              min="40"
              max="90"
              step="1"
              value={airDamper}
              onChange={(e) => setAirDamper(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#70132B]"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>40% (Starved)</span>
              <span className="text-[#70132B] font-bold">Default: 62% | Opt: 74%</span>
              <span>90% (Max Air)</span>
            </div>
          </div>

          {/* Slider 2: Kiln Bed Fill Degree */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Activity size={14} className="text-[#70132B]" />
                <span>Kiln Bed Fill Degree (% Loading)</span>
              </label>
              <div className="flex items-baseline gap-1 bg-[#FAF7F7] border border-[#E5D7D9] px-2.5 py-1 rounded-lg">
                <span className="text-sm font-black font-mono text-[#70132B]">{bedFill}</span>
                <span className="text-[10px] font-bold text-slate-500">%</span>
              </div>
            </div>
            <input
              type="range"
              min="18"
              max="28"
              step="1"
              value={bedFill}
              onChange={(e) => setBedFill(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#70132B]"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>18% (Light)</span>
              <span className="text-[#70132B] font-bold">Default: 21% | Opt: 24%</span>
              <span>28% (Heavy)</span>
            </div>
          </div>

          {/* Slider 3: Reduction Zone Peak Temperature Setpoint */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Thermometer size={14} className="text-[#70132B]" />
                <span>Peak Reduction Zone Temp Setpoint</span>
              </label>
              <div className="flex items-baseline gap-1 bg-[#FAF7F7] border border-[#E5D7D9] px-2.5 py-1 rounded-lg">
                <span className="text-sm font-black font-mono text-[#70132B]">{peakTemp}</span>
                <span className="text-[10px] font-bold text-slate-500">°C</span>
              </div>
            </div>
            <input
              type="range"
              min="950"
              max="1100"
              step="5"
              value={peakTemp}
              onChange={(e) => setPeakTemp(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#70132B]"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>950°C (Cold)</span>
              <span className="text-[#70132B] font-bold">Current: 980°C | Rec: 1035°C</span>
              <span>1100°C (Hot)</span>
            </div>
          </div>

          {/* Physics Note */}
          <div className="bg-[#FAF7F7] border border-[#E8DCDD] rounded-lg p-3 text-[11px] text-slate-600 space-y-1">
            <p className="font-bold text-[#4A0A1A] flex items-center gap-1">
              <Sparkles size={13} className="text-[#70132B]" />
              <span>Reduction Kinetics & Boudouard Reaction:</span>
            </p>
            <p className="text-[10px] leading-relaxed">
              Elevating Peak Reduction Zone temperature to <strong className="text-slate-800">1035°C</strong> with 74% SAF-4 damper accelerates the endothermic Boudouard reaction, shifting product metallisation past the <strong className="text-emerald-700">80.0% SMS Grade A</strong> threshold.
            </p>
          </div>
        </div>

        {/* ─── Right Column: Dynamic Real-time Output Panel (5 cols) ─── */}
        <div className="lg:col-span-6 space-y-4">
          
          {/* Output 1: Metallisation Grade Card */}
          <div
            className={`p-5 rounded-xl border transition-all duration-300 shadow-2xs ${
              isGradeA
                ? 'bg-emerald-50/70 border-emerald-300'
                : 'bg-rose-50/90 border-rose-300 ring-2 ring-rose-300/40'
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                  Predicted DRI Product Quality
                </p>
                <h4 className="text-sm font-bold text-slate-800">
                  Product Metallisation Rate
                </h4>
              </div>
              <span
                className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                  isGradeA
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                    : 'bg-rose-100 text-rose-800 border-rose-300 animate-pulse'
                }`}
              >
                {isGradeA ? <CheckCircle2 size={11} /> : <AlertTriangle size={11} />}
                {isGradeA ? 'SMS GRADE A ACHIEVED' : 'GRADE B (SUB-80%)'}
              </span>
            </div>

            <div className="flex items-baseline gap-2 my-1">
              <span
                className={`text-3xl font-black font-mono tracking-tight ${
                  isGradeA ? 'text-emerald-700' : 'text-rose-600'
                }`}
              >
                {predictedMetallisation}%
              </span>
              <span className="text-xs font-semibold text-slate-500">
                (SMS Grade A Target: ≥ 80.0%)
              </span>
            </div>

            <p className="text-[11px] text-slate-600 mt-1 font-medium leading-tight">
              {isGradeA
                ? '✓ Premium Sponge Iron: Metallisation passes 80.0%, unlocking downstream SMS melting power savings and premium realization.'
                : '⚠️ Sub-optimal Grade: Operating cold at 980°C suppresses reduction kinetics below SMS Grade A specification.'}
            </p>
          </div>

          {/* Output 2: Throughput & Revenue Grid (2x2 Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            
            {/* Hourly Throughput */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Predicted Throughput
              </p>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-black font-mono text-slate-800">{predictedThroughput}</span>
                <span className="text-xs text-slate-500 font-semibold">t/h</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                Target: <strong className="text-slate-700">≥ 27.0 t/h</strong> | Baseline: 23.4
              </p>
            </div>

            {/* Daily Output Gain */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Daily DRI Output Delta
              </p>
              <div className="flex items-baseline gap-1 mt-1">
                <span
                  className={`text-2xl font-black font-mono ${
                    additionalDailyTon >= 0 ? 'text-emerald-700' : 'text-rose-600'
                  }`}
                >
                  {additionalDailyTon > 0 ? `+${additionalDailyTon}` : additionalDailyTon}
                </span>
                <span className="text-xs text-slate-500 font-semibold">TPD</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                vs 561.6 TPD current run-rate
              </p>
            </div>

            {/* Total Daily Output */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <div className="flex items-center gap-1 text-[10px] font-bold text-[#70132B] uppercase tracking-wider">
                <BarChart3 size={12} />
                <span>Estimated Daily Run</span>
              </div>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-black font-mono text-slate-800">
                  {(predictedThroughput * 24).toFixed(0)}
                </span>
                <span className="text-xs text-slate-500 font-semibold">TPD</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                Nameplate: <strong className="text-slate-700">650 TPD</strong>
              </p>
            </div>

            {/* Daily Revenue Uplift */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-800 uppercase tracking-wider">
                <IndianRupee size={12} />
                <span>Daily EBITDA / Revenue Uplift</span>
              </div>
              <div className="flex items-baseline gap-1 mt-1">
                <span
                  className={`text-2xl font-black font-mono ${
                    dailyRevenueUpliftInr >= 0 ? 'text-emerald-700' : 'text-rose-600'
                  }`}
                >
                  {dailyRevenueUpliftInr >= 0 ? `+₹${dailyRevenueUpliftInr.toLocaleString()}` : `₹${dailyRevenueUpliftInr.toLocaleString()}`}
                </span>
                <span className="text-[10px] text-slate-400 font-semibold">/day</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                Base price: <strong className="text-slate-700">₹28,500/t</strong>
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* ─── Bottom Section: Dynamic Sensitivity Chart (Throughput & Met vs Peak Temp) ─── */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Activity size={16} className="text-[#70132B]" />
            <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
              Simulated Throughput & Metallisation vs. Reduction Zone Temperature
            </h3>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">
            At SAF-4 Damper = {airDamper}% | Bed Fill = {bedFill}%
          </span>
        </div>

        <ResponsiveContainer width="100%" height={230}>
          <ComposedChart data={tempSensitivityCurve} margin={{ top: 10, right: 20, bottom: 0, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis
              dataKey="temperature"
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={{ stroke: '#E2E8F0' }}
              label={{ value: 'Peak Reduction Zone Temperature (°C)', position: 'insideBottom', offset: -2, style: { fontSize: 10, fill: '#64748B' } }}
            />
            <YAxis
              yAxisId="prod"
              domain={[20, 30]}
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={false}
              label={{ value: 'Throughput (t/h)', angle: -90, position: 'insideLeft', style: { fontSize: 10, fill: '#64748B' } }}
            />
            <YAxis
              yAxisId="met"
              orientation="right"
              domain={[74, 85]}
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={false}
              label={{ value: 'Metallisation (%)', angle: 90, position: 'insideRight', style: { fontSize: 10, fill: '#64748B' } }}
            />
            <Tooltip
              formatter={(val, name) => [
                name === 'throughput' ? `${val} t/h` : `${val}%`,
                name === 'throughput' ? 'Hourly DRI Output' : 'Product Metallisation'
              ]}
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                fontSize: '11px',
              }}
            />
            
            {/* SMS Grade A Reference Line */}
            <ReferenceLine
              yAxisId="met"
              y={80.0}
              stroke="#059669"
              strokeWidth={2}
              strokeDasharray="4 4"
              label={{
                value: 'SMS Grade A: 80.0%',
                position: 'insideTopRight',
                style: { fontSize: 9, fill: '#059669', fontWeight: 700 },
              }}
            />

            <Area
              yAxisId="prod"
              type="monotone"
              dataKey="throughput"
              stroke="#70132B"
              strokeWidth={2}
              fill="#70132B"
              fillOpacity={0.08}
              name="throughput"
            />

            <Line
              yAxisId="met"
              type="monotone"
              dataKey="metallisation"
              stroke="#059669"
              strokeWidth={2.5}
              dot={false}
              name="metallisation"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

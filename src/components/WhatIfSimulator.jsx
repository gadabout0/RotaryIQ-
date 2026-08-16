import React, { useState, useMemo } from 'react';
import {
  Sliders,
  RotateCcw,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Gauge,
  Layers,
  IndianRupee,
  Flame,
  Activity,
  ArrowRight,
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

export default function WhatIfSimulator() {
  // ─── 3 Interactive Sliders State ───
  const [oreFeed, setOreFeed] = useState(32.9); // 25.0 to 40.0 t/h
  const [kilnSpeed, setKilnSpeed] = useState(0.40); // 0.30 to 0.45 RPM
  const [coalBRatio, setCoalBRatio] = useState(30); // 10% to 50%

  // Reset to default baseline
  const handleReset = () => {
    setOreFeed(32.9);
    setKilnSpeed(0.40);
    setCoalBRatio(30);
  };

  // Set to AI Recommended Optimum
  const handleSetOptimum = () => {
    setOreFeed(36.5);
    setKilnSpeed(0.35);
    setCoalBRatio(32);
  };

  // ─── Dynamic Physics-Informed Calculations ───
  const {
    predictedScc,
    predictedMet,
    isMetSafe,
    hourlyCoalSavedTon,
    hourlySavingsInr,
    hourlyProduction,
  } = useMemo(() => {
    // Baseline conditions: Ore = 32.9, RPM = 0.40, Coal B = 30% -> SCC = 0.95, Met = 75.8%
    const baseOre = 32.9;
    const baseRpm = 0.40;
    const baseCoalB = 30;

    // Bed retention factor: lower RPM = longer bed residence time in reducing atmosphere
    const rpmDelta = kilnSpeed - baseRpm; // e.g. 0.35 - 0.40 = -0.05
    const oreDelta = oreFeed - baseOre; // e.g. 36.5 - 32.9 = +3.6
    const coalBDelta = coalBRatio - baseCoalB; // e.g. +2%

    // Metallisation model (%):
    // Decreases with high RPM (-18% per +0.1 RPM)
    // Increases with proper ore feed burden (+0.25% per +1.0 t/h ore)
    // Increases with higher volatile/caloric imported coal (+0.08% per +1% Coal B)
    const rawMet = 75.8 - (rpmDelta * 22) + (oreDelta * 0.32) + (coalBDelta * 0.06);
    const met = Math.min(84.0, Math.max(68.0, Number(rawMet.toFixed(1))));

    // Specific Coal Consumption model (t/t):
    // Increases with high RPM (+0.8 per +0.1 RPM)
    // Decreases with higher ore feed utilization (-0.015 per +1.0 t/h ore)
    // Decreases with higher calorie Coal B (-0.003 per +1% Coal B)
    const rawScc = 0.95 + (rpmDelta * 1.1) - (oreDelta * 0.016) - (coalBDelta * 0.003);
    const scc = Math.min(1.20, Math.max(0.75, Number(rawScc.toFixed(2))));

    // Estimated DRI production = oreFeed / 1.45 (iron yield ratio)
    const prod = Number((oreFeed / 1.45).toFixed(1));

    // Coal burned per hour = prod * scc
    // Baseline coal burned = 22.7 t/h * 0.95 = 21.56 t/h
    const baselineBurned = (32.9 / 1.45) * 0.95;
    const currentBurned = prod * scc;
    
    // Normalized coal efficiency savings: (0.95 - scc) * prod
    const coalSaved = Math.max(-2.5, Number(((0.95 - scc) * prod).toFixed(2)));
    const savingsInr = Math.round(coalSaved * 6000); // ₹6,000 / t base coal price

    return {
      predictedScc: scc,
      predictedMet: met,
      isMetSafe: met >= 76.0,
      hourlyCoalSavedTon: coalSaved,
      hourlySavingsInr: savingsInr,
      hourlyProduction: prod,
    };
  }, [oreFeed, kilnSpeed, coalBRatio]);

  // Dynamic simulation sensitivity curve (Met % across ore feed spectrum at current RPM & Coal B)
  const simulationCurve = useMemo(() => {
    const points = [];
    for (let f = 25.0; f <= 40.0; f += 2.5) {
      const oreDelta = f - 32.9;
      const rpmDelta = kilnSpeed - 0.40;
      const coalBDelta = coalBRatio - 30;
      const met = Number((75.8 - (rpmDelta * 22) + (oreDelta * 0.32) + (coalBDelta * 0.06)).toFixed(1));
      points.push({
        feedRate: f.toFixed(1),
        metallisation: met,
        isCurrent: Math.abs(f - oreFeed) < 1.3,
      });
    }
    return points;
  }, [oreFeed, kilnSpeed, coalBRatio]);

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
              WHAT-IF KILN PARAMETER SIMULATOR & SAVINGS ENGINE
            </h2>
            <p className="text-[10px] text-slate-500 font-medium">
              Simulate real-time thermal bed response, quality guardrails, and hourly fuel economics.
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

      {/* ─── Main Grid: Sliders on Left, Live Outputs on Right ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* ─── Left Column: 3 Interactive Sliders (7 cols) ─── */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-xs font-extrabold text-[#330814] uppercase tracking-wider flex items-center gap-2">
              <Sliders size={14} className="text-[#70132B]" />
              <span>Manipulated Operating Variables</span>
            </h3>
            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase">Interactive Inputs</span>
          </div>

          {/* Slider 1: Iron Ore Feed Rate */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <TrendingUp size={14} className="text-[#70132B]" />
                <span>Iron Ore Feed Rate</span>
              </label>
              <div className="flex items-baseline gap-1 bg-[#FAF7F7] border border-[#E5D7D9] px-2.5 py-1 rounded-lg">
                <span className="text-sm font-black font-mono text-[#70132B]">{oreFeed.toFixed(1)}</span>
                <span className="text-[10px] font-bold text-slate-500">t/h</span>
              </div>
            </div>
            <input
              type="range"
              min="25.0"
              max="40.0"
              step="0.1"
              value={oreFeed}
              onChange={(e) => setOreFeed(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#70132B]"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>25.0 t/h (Min)</span>
              <span className="text-[#70132B] font-bold">Default: 32.9 | Opt: 36.5</span>
              <span>40.0 t/h (Max)</span>
            </div>
          </div>

          {/* Slider 2: Kiln Drive Speed (RPM) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Gauge size={14} className="text-[#70132B]" />
                <span>Kiln Drive Speed (Operator Setpoint)</span>
              </label>
              <div className="flex items-baseline gap-1 bg-[#FAF7F7] border border-[#E5D7D9] px-2.5 py-1 rounded-lg">
                <span className="text-sm font-black font-mono text-[#70132B]">{kilnSpeed.toFixed(2)}</span>
                <span className="text-[10px] font-bold text-slate-500">RPM</span>
              </div>
            </div>
            <input
              type="range"
              min="0.30"
              max="0.45"
              step="0.01"
              value={kilnSpeed}
              onChange={(e) => setKilnSpeed(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#70132B]"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>0.30 RPM (Slow)</span>
              <span className="text-[#70132B] font-bold">Current: 0.40 | Rec Cap: 0.35</span>
              <span>0.45 RPM (Fast)</span>
            </div>
          </div>

          {/* Slider 3: Coal B (Imported) Ratio */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Layers size={14} className="text-[#70132B]" />
                <span>Coal B (Imported High-Cal) Blend Ratio</span>
              </label>
              <div className="flex items-baseline gap-1 bg-[#FAF7F7] border border-[#E5D7D9] px-2.5 py-1 rounded-lg">
                <span className="text-sm font-black font-mono text-[#70132B]">{coalBRatio}</span>
                <span className="text-[10px] font-bold text-slate-500">%</span>
              </div>
            </div>
            <input
              type="range"
              min="10"
              max="50"
              step="1"
              value={coalBRatio}
              onChange={(e) => setCoalBRatio(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#70132B]"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>10% (Min)</span>
              <span className="text-[#70132B] font-bold">Default: 30% Blend</span>
              <span>50% (Max)</span>
            </div>
          </div>

          {/* Slider Info Box */}
          <div className="bg-[#FAF7F7] border border-[#E8DCDD] rounded-lg p-3 text-[11px] text-slate-600 space-y-1">
            <p className="font-bold text-[#4A0A1A] flex items-center gap-1">
              <Flame size={13} className="text-[#70132B]" />
              <span>Simulated Physics Dynamics:</span>
            </p>
            <p className="text-[10px] leading-relaxed">
              Capping Kiln Drive Speed to <strong className="text-slate-800">0.35 RPM</strong> increases ore bed residence time from 165 min to 192 min, unlocking complete solid-state Fe2O3 reduction and dropping SCC.
            </p>
          </div>
        </div>

        {/* ─── Right Column: Dynamic Real-time Output Panel (5 cols) ─── */}
        <div className="lg:col-span-6 space-y-4">
          
          {/* Output 1: Metallisation Guardrail Card */}
          <div
            className={`p-5 rounded-xl border transition-all duration-300 shadow-2xs ${
              isMetSafe
                ? 'bg-emerald-50/70 border-emerald-300'
                : 'bg-rose-50/90 border-rose-300 ring-2 ring-rose-300/40'
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                  Predicted DRI Quality (Unmeasured KPI)
                </p>
                <h4 className="text-sm font-bold text-slate-800">
                  DRI Metallisation Rate
                </h4>
              </div>
              <span
                className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                  isMetSafe
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                    : 'bg-rose-100 text-rose-800 border-rose-300 animate-pulse'
                }`}
              >
                {isMetSafe ? <CheckCircle2 size={11} /> : <AlertTriangle size={11} />}
                {isMetSafe ? 'PASSES GUARDRAIL' : 'BREACHES GUARDRAIL'}
              </span>
            </div>

            <div className="flex items-baseline gap-2 my-1">
              <span
                className={`text-3xl font-black font-mono tracking-tight ${
                  isMetSafe ? 'text-emerald-700' : 'text-rose-600'
                }`}
              >
                {predictedMet}%
              </span>
              <span className="text-xs font-semibold text-slate-500">
                (Min Guardrail: ≥ 76.0%)
              </span>
            </div>

            <p className="text-[11px] text-slate-600 mt-1 font-medium leading-tight">
              {isMetSafe
                ? '✓ High reduction efficiency: Metallisation is in the optimal 77%+ target envelope for SMS-1 induction furnaces.'
                : '⚠️ Alert: Short retention time and insufficient thermal depth cause unreduced FeO carryover.'}
            </p>
          </div>

          {/* Output 2: Predicted SCC & Hourly Economics (2x2 Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            
            {/* Specific Coal Consumption (SCC) */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Predicted SCC
              </p>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-black font-mono text-slate-800">{predictedScc}</span>
                <span className="text-xs text-slate-500 font-semibold">t/t</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                Target: <strong className="text-slate-700">0.85 t/t</strong> | Baseline: 0.95
              </p>
            </div>

            {/* Estimated DRI Production */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Hourly DRI Output
              </p>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-black font-mono text-slate-800">{hourlyProduction}</span>
                <span className="text-xs text-slate-500 font-semibold">t/h</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                Kiln 1 Capacity: <strong className="text-slate-700">27.0 t/h max</strong>
              </p>
            </div>

            {/* Hourly Coal Saved */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <div className="flex items-center gap-1 text-[10px] font-bold text-[#70132B] uppercase tracking-wider">
                <Flame size={12} />
                <span>Hourly Coal Saved</span>
              </div>
              <div className="flex items-baseline gap-1 mt-1">
                <span
                  className={`text-2xl font-black font-mono ${
                    hourlyCoalSavedTon >= 0 ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  {hourlyCoalSavedTon > 0 ? `+${hourlyCoalSavedTon}` : hourlyCoalSavedTon}
                </span>
                <span className="text-xs text-slate-500 font-semibold">t/h</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                vs Baseline 0.95 t/t burn
              </p>
            </div>

            {/* Hourly Cost Savings */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-800 uppercase tracking-wider">
                <IndianRupee size={12} />
                <span>Hourly Cost Savings</span>
              </div>
              <div className="flex items-baseline gap-1 mt-1">
                <span
                  className={`text-2xl font-black font-mono ${
                    hourlySavingsInr >= 0 ? 'text-emerald-700' : 'text-rose-600'
                  }`}
                >
                  {hourlySavingsInr >= 0 ? `₹${hourlySavingsInr.toLocaleString()}` : `-₹${Math.abs(hourlySavingsInr).toLocaleString()}`}
                </span>
                <span className="text-[10px] text-slate-400 font-semibold">/hr</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                Base price: <strong className="text-slate-700">₹6,000/t</strong>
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
              Real-Time Simulated DRI Metallisation Response Curve
            </h3>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">
            At RPM = {kilnSpeed.toFixed(2)} | Coal B = {coalBRatio}%
          </span>
        </div>

        <ResponsiveContainer width="100%" height={220}>
          <ComposedChart data={simulationCurve} margin={{ top: 10, right: 20, bottom: 0, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis
              dataKey="feedRate"
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={{ stroke: '#E2E8F0' }}
              label={{ value: 'Iron Ore Feed Rate (t/h)', position: 'insideBottom', offset: -2, style: { fontSize: 10, fill: '#64748B' } }}
            />
            <YAxis
              domain={[70, 82]}
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={false}
              label={{ value: 'Met %', angle: -90, position: 'insideLeft', style: { fontSize: 10, fill: '#64748B', fontWeight: 600 } }}
            />
            <Tooltip
              formatter={(val) => [`${val}%`, 'Predicted Metallisation']}
              labelFormatter={(label) => `Ore Feed: ${label} t/h`}
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                fontSize: '11px',
              }}
            />
            
            {/* Guardrail Reference Line */}
            <ReferenceLine
              y={76.0}
              stroke="#EF4444"
              strokeWidth={2}
              strokeDasharray="4 4"
              label={{
                value: 'Min Guardrail: 76.0%',
                position: 'insideBottomRight',
                style: { fontSize: 10, fill: '#EF4444', fontWeight: 700 },
              }}
            />

            <Area
              type="monotone"
              dataKey="metallisation"
              stroke="#70132B"
              strokeWidth={2.5}
              fill="#70132B"
              fillOpacity={0.08}
              name="Simulated Metallisation"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

import React, { useState, useMemo } from 'react';
import {
  Sliders,
  RotateCcw,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Percent,
  Layers,
  Thermometer,
  IndianRupee,
  Scale,
  Activity,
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

export default function OreWhatIfSimulator() {
  // ─── 3 Interactive Sliders State (Prompt 3) ───
  const [throughput, setThroughput] = useState(32.9); // 25.0 to 40.0 t/h
  const [pelletBlend, setPelletBlend] = useState(30); // 10% to 60%
  const [preheatTemp, setPreheatTemp] = useState(860); // 800°C to 1000°C

  // Reset to default baseline
  const handleReset = () => {
    setThroughput(32.9);
    setPelletBlend(30);
    setPreheatTemp(860);
  };

  // Apply AI Recommended Optimum
  const handleSetOptimum = () => {
    setThroughput(36.5);
    setPelletBlend(45);
    setPreheatTemp(920);
  };

  // ─── Dynamic Physics Calculations ───
  const {
    predictedSoc,
    predictedFeRecovery,
    dischargeFines,
    isFinesSafe,
    hourlyOreSavedTon,
    hourlySavingsInr,
  } = useMemo(() => {
    // Baseline: Throughput = 32.9, Pellet = 30%, Temp = 860°C -> SOC = 1.41, Fe Rec = 88.2%, Fines = 16.2%
    const baseThroughput = 32.9;
    const basePellet = 30;
    const baseTemp = 860;

    const tDelta = throughput - baseThroughput; // e.g. +3.6
    const pDelta = pelletBlend - basePellet; // e.g. +15%
    const tempDelta = preheatTemp - baseTemp; // e.g. +60°C

    // Discharge fines model (%):
    // Decreases strongly with higher pellet blend (-0.25% per +1% pellet) due to high CCS (240kg)
    // Increases if temp is too low (<850°C) or too high (>960°C thermal shock)
    const tempFinesFactor = Math.pow((preheatTemp - 900) / 100, 2) * 1.5;
    const rawFines = 16.2 - (pDelta * 0.28) - (tDelta * 0.12) + tempFinesFactor;
    const fines = Math.min(24.0, Math.max(8.0, Number(rawFines.toFixed(1))));

    // Fe Recovery Yield model (%):
    // Increases with higher pellet reducibility (+0.22% per +1% pellet)
    // Increases with optimal pre-heating kinetics up to 920°C
    const rawFeRecovery = 88.2 + (pDelta * 0.22) + (tDelta * 0.15) + (tempDelta * 0.015);
    const feRec = Math.min(95.0, Math.max(82.0, Number(rawFeRecovery.toFixed(1))));

    // Specific Ore Consumption (t ore / t DRI):
    // Baseline = 1.41 t/t. Optimum target = 1.35 t/t
    const rawSoc = 1.41 - (pDelta * 0.0038) - (tDelta * 0.0025) - (tempDelta * 0.0002);
    const soc = Math.min(1.55, Math.max(1.30, Number(rawSoc.toFixed(2))));

    // Estimated DRI production = throughput / soc
    const driProd = throughput / soc;

    // Ore saved compared to baseline SOC (1.41): (1.41 - soc) * driProd
    const oreSaved = Math.max(-2.0, Number(((1.41 - soc) * driProd).toFixed(2)));
    const savingsInr = Math.round(oreSaved * 4800); // ₹4,800 / t base ore price

    return {
      predictedSoc: soc,
      predictedFeRecovery: feRec,
      dischargeFines: fines,
      isFinesSafe: fines <= 14.0,
      hourlyOreSavedTon: oreSaved,
      hourlySavingsInr: savingsInr,
    };
  }, [throughput, pelletBlend, preheatTemp]);

  // Sensitivity Response Curve across Pellet Blend spectrum (10% to 60%)
  const pelletSensitivityCurve = useMemo(() => {
    const points = [];
    for (let p = 10; p <= 60; p += 5) {
      const pDelta = p - 30;
      const tDelta = throughput - 32.9;
      const tempFinesFactor = Math.pow((preheatTemp - 900) / 100, 2) * 1.5;
      const fines = Number((16.2 - (pDelta * 0.28) - (tDelta * 0.12) + tempFinesFactor).toFixed(1));
      const feRec = Number((88.2 + (pDelta * 0.22) + (tDelta * 0.15)).toFixed(1));
      points.push({
        pelletPct: `${p}%`,
        fines,
        feRecovery: feRec,
      });
    }
    return points;
  }, [throughput, preheatTemp]);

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
              IRON ORE WHAT-IF SIMULATOR & YIELD CALCULATOR
            </h2>
            <p className="text-[10px] text-slate-500 font-medium">
              Simulate burden physical strength, pellet blend kinetics, and raw material hourly savings.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleSetOptimum}
            className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-[#FDF2F4] text-[#70132B] border border-[#F5D0D6] hover:bg-[#FAE3E7] transition-colors"
          >
            <Sparkles size={13} />
            <span>Apply Recommended Blend</span>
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
              <span>Manipulated Burden Variables</span>
            </h3>
            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase">Interactive Inputs</span>
          </div>

          {/* Slider 1: Ore Feed Throughput */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <TrendingUp size={14} className="text-[#70132B]" />
                <span>Ore Feed Throughput</span>
              </label>
              <div className="flex items-baseline gap-1 bg-[#FAF7F7] border border-[#E5D7D9] px-2.5 py-1 rounded-lg">
                <span className="text-sm font-black font-mono text-[#70132B]">{throughput.toFixed(1)}</span>
                <span className="text-[10px] font-bold text-slate-500">t/h</span>
              </div>
            </div>
            <input
              type="range"
              min="25.0"
              max="40.0"
              step="0.1"
              value={throughput}
              onChange={(e) => setThroughput(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#70132B]"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>25.0 t/h (Min)</span>
              <span className="text-[#70132B] font-bold">Default: 32.9 | Opt: 36.5</span>
              <span>40.0 t/h (Max)</span>
            </div>
          </div>

          {/* Slider 2: Pellet Proportion in Blend */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Layers size={14} className="text-[#70132B]" />
                <span>Pellet Proportion in Blend</span>
              </label>
              <div className="flex items-baseline gap-1 bg-[#FAF7F7] border border-[#E5D7D9] px-2.5 py-1 rounded-lg">
                <span className="text-sm font-black font-mono text-[#70132B]">{pelletBlend}</span>
                <span className="text-[10px] font-bold text-slate-500">%</span>
              </div>
            </div>
            <input
              type="range"
              min="10"
              max="60"
              step="1"
              value={pelletBlend}
              onChange={(e) => setPelletBlend(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#70132B]"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>10% (Low)</span>
              <span className="text-[#70132B] font-bold">Default: 30% | Rec: 45%</span>
              <span>60% (High Flux)</span>
            </div>
          </div>

          {/* Slider 3: Ore Pre-Heating Zone Temperature */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Thermometer size={14} className="text-[#70132B]" />
                <span>Ore Pre-Heating Zone Temperature</span>
              </label>
              <div className="flex items-baseline gap-1 bg-[#FAF7F7] border border-[#E5D7D9] px-2.5 py-1 rounded-lg">
                <span className="text-sm font-black font-mono text-[#70132B]">{preheatTemp}</span>
                <span className="text-[10px] font-bold text-slate-500">°C</span>
              </div>
            </div>
            <input
              type="range"
              min="800"
              max="1000"
              step="5"
              value={preheatTemp}
              onChange={(e) => setPreheatTemp(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#70132B]"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>800°C (Cold)</span>
              <span className="text-[#70132B] font-bold">Default: 860°C | Opt: 920°C</span>
              <span>1000°C (Hot)</span>
            </div>
          </div>

          {/* Physics Note */}
          <div className="bg-[#FAF7F7] border border-[#E8DCDD] rounded-lg p-3 text-[11px] text-slate-600 space-y-1">
            <p className="font-bold text-[#4A0A1A] flex items-center gap-1">
              <Sparkles size={13} className="text-[#70132B]" />
              <span>Burden Physics & Decrepitation Dynamics:</span>
            </p>
            <p className="text-[10px] leading-relaxed">
              Replacing 15% friable lump with high CCS (240kg) pellets eliminates thermal shock spalling at 860°C–920°C, lowering fines generation from <strong className="text-rose-700">16.2%</strong> to <strong className="text-emerald-700">11.8%</strong>.
            </p>
          </div>
        </div>

        {/* ─── Right Column: Dynamic Real-time Output Panel (5 cols) ─── */}
        <div className="lg:col-span-6 space-y-4">
          
          {/* Output 1: Discharge Fines Guardrail Card */}
          <div
            className={`p-5 rounded-xl border transition-all duration-300 shadow-2xs ${
              isFinesSafe
                ? 'bg-emerald-50/70 border-emerald-300'
                : 'bg-rose-50/90 border-rose-300 ring-2 ring-rose-300/40'
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                  Cooler Physical Degradation (Critical Guardrail)
                </p>
                <h4 className="text-sm font-bold text-slate-800">
                  Cooler Discharge Fines (&lt;5mm)
                </h4>
              </div>
              <span
                className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                  isFinesSafe
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                    : 'bg-rose-100 text-rose-800 border-rose-300 animate-pulse'
                }`}
              >
                {isFinesSafe ? <CheckCircle2 size={11} /> : <AlertTriangle size={11} />}
                {isFinesSafe ? 'PASSES GUARDRAIL' : 'GUARDRAIL BREACH'}
              </span>
            </div>

            <div className="flex items-baseline gap-2 my-1">
              <span
                className={`text-3xl font-black font-mono tracking-tight ${
                  isFinesSafe ? 'text-emerald-700' : 'text-rose-600'
                }`}
              >
                {dischargeFines}%
              </span>
              <span className="text-xs font-semibold text-slate-500">
                (Max Guardrail: ≤ 14.0%)
              </span>
            </div>

            <p className="text-[11px] text-slate-600 mt-1 font-medium leading-tight">
              {isFinesSafe
                ? '✓ High bed permeability: Fines generation is suppressed, allowing clean magnetic separation at cooler discharge.'
                : '⚠️ Alert: Friable lump thermal decrepitation produces excess fines, blinding bed gas passages and dropping yield.'}
            </p>
          </div>

          {/* Output 2: Fe Recovery, SOC & Hourly Economics (2x2 Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            
            {/* Fe Recovery Yield */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Predicted Fe Recovery
              </p>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-black font-mono text-slate-800">{predictedFeRecovery}%</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                Target: <strong className="text-slate-700">≥ 91.5%</strong> | Baseline: 88.2%
              </p>
            </div>

            {/* Specific Ore Consumption (SOC) */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Specific Ore Cons. (SOC)
              </p>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-black font-mono text-slate-800">{predictedSoc}</span>
                <span className="text-xs text-slate-500 font-semibold">t/t</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                P25 Target: <strong className="text-slate-700">1.35 t/t</strong> | Baseline: 1.41
              </p>
            </div>

            {/* Hourly Ore Saved */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <div className="flex items-center gap-1 text-[10px] font-bold text-[#70132B] uppercase tracking-wider">
                <Scale size={12} />
                <span>Hourly Ore Saved</span>
              </div>
              <div className="flex items-baseline gap-1 mt-1">
                <span
                  className={`text-2xl font-black font-mono ${
                    hourlyOreSavedTon >= 0 ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  {hourlyOreSavedTon > 0 ? `+${hourlyOreSavedTon}` : hourlyOreSavedTon}
                </span>
                <span className="text-xs text-slate-500 font-semibold">t/h</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                vs Baseline 1.41 t/t SOC
              </p>
            </div>

            {/* Hourly Ore Cost Savings */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-800 uppercase tracking-wider">
                <IndianRupee size={12} />
                <span>Hourly Ore Savings</span>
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
                Base price: <strong className="text-slate-700">₹4,800/t</strong>
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* ─── Bottom Section: Dynamic Sensitivity Chart (Fines & Fe Recovery vs Pellet Blend) ─── */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Activity size={16} className="text-[#70132B]" />
            <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
              Simulated Fines Generation & Fe Recovery vs. Pellet Proportion Curve
            </h3>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">
            At Throughput = {throughput.toFixed(1)} t/h | Temp = {preheatTemp}°C
          </span>
        </div>

        <ResponsiveContainer width="100%" height={230}>
          <ComposedChart data={pelletSensitivityCurve} margin={{ top: 10, right: 20, bottom: 0, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis
              dataKey="pelletPct"
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={{ stroke: '#E2E8F0' }}
              label={{ value: 'Pellet Proportion in Blend (%)', position: 'insideBottom', offset: -2, style: { fontSize: 10, fill: '#64748B' } }}
            />
            <YAxis
              yAxisId="fines"
              domain={[6, 22]}
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={false}
              label={{ value: 'Fines % (<5mm)', angle: -90, position: 'insideLeft', style: { fontSize: 10, fill: '#64748B' } }}
            />
            <YAxis
              yAxisId="yield"
              orientation="right"
              domain={[84, 96]}
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={false}
              label={{ value: 'Fe Recovery (%)', angle: 90, position: 'insideRight', style: { fontSize: 10, fill: '#64748B' } }}
            />
            <Tooltip
              formatter={(val, name) => [
                `${val}%`,
                name === 'fines' ? 'Discharge Fines %' : 'Fe Recovery %'
              ]}
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                fontSize: '11px',
              }}
            />
            
            {/* Guardrail Reference Line */}
            <ReferenceLine
              yAxisId="fines"
              y={14.0}
              stroke="#EF4444"
              strokeWidth={2}
              strokeDasharray="4 4"
              label={{
                value: 'Max Guardrail: 14.0% Fines',
                position: 'insideTopLeft',
                style: { fontSize: 10, fill: '#EF4444', fontWeight: 700 },
              }}
            />

            <Area
              yAxisId="fines"
              type="monotone"
              dataKey="fines"
              stroke="#E11D48"
              strokeWidth={2}
              fill="#F43F5E"
              fillOpacity={0.1}
              name="fines"
            />

            <Line
              yAxisId="yield"
              type="monotone"
              dataKey="feRecovery"
              stroke="#059669"
              strokeWidth={2.5}
              dot={false}
              name="feRecovery"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

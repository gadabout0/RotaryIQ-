import React from 'react';
import {
  AlertTriangle,
  ShieldAlert,
  Search,
  Wrench,
  TrendingUp,
  Gauge,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  Sliders,
} from 'lucide-react';
import { rootCause, recommendations } from '../data/mockData';

export default function RecommendationsTab({ onAccept, onDecline }) {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* ─── Header ─── */}
      <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#70132B] flex items-center justify-center text-white">
            <Sparkles size={16} />
          </div>
          <div>
            <h2 className="text-xs md:text-sm font-extrabold text-[#330814] uppercase tracking-wider">
              PREDICTIVE AI INSIGHTS & ROOT CAUSE WORKFLOW
            </h2>
            <p className="text-[10px] text-slate-500 font-medium">
              Real-time physics-guided operational correction for Kiln 1.
            </p>
          </div>
        </div>
      </div>

      {/* ─── Alert Banner: Guardrail Breach ─── */}
      <div className="bg-rose-50 border-2 border-rose-200 rounded-xl p-5 shadow-2xs animate-fade-in">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-lg bg-rose-100 flex items-center justify-center flex-shrink-0 text-rose-700">
            <ShieldAlert size={20} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-rose-900 uppercase tracking-wide">
              PREDICTION ALERT: QUALITY GUARDRAIL BREACH DETECTED
            </h3>
            <p className="text-xs text-rose-700 mt-0.5 font-medium">
              Ahead-of-time sensor telemetry model detects reduction deficit in next 1-hour cycle.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-rose-200 p-4 mt-3">
          <div className="flex items-center gap-3">
            <AlertTriangle size={20} className="text-rose-600 flex-shrink-0" />
            <div>
              <p className="text-xs md:text-sm text-slate-700">
                <span className="font-bold">Next Hour Predicted DRI Metallisation:</span>{' '}
                <span className="text-2xl font-black text-rose-600 font-mono mx-1">75.8%</span>
              </p>
              <p className="text-xs text-rose-600 mt-0.5 font-bold uppercase tracking-wider">
                Minimum Quality Guardrail: ≥ 76.0% Fe Met — <span className="underline">FAILING SPEC</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Root Cause Analysis Card ─── */}
      <div className="bg-white rounded-xl border-l-4 border-l-amber-500 border border-slate-200 shadow-2xs p-5 animate-fade-in stagger-1">
        <div className="flex items-center gap-2 mb-2">
          <Search size={15} className="text-amber-700" />
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            Root Cause Diagnosis
          </h3>
        </div>
        <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium">
          {rootCause}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
          <div className="flex items-center gap-3 bg-[#FAF7F7] border border-[#E5D7D9] rounded-lg p-3">
            <div className="w-7 h-7 rounded-md bg-amber-100 flex items-center justify-center text-amber-700">
              <Gauge size={15} />
            </div>
            <div>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Operator Setpoint</p>
              <p className="text-xs font-bold text-slate-800">Kiln Drive Speed: <span className="text-rose-600 font-mono">0.40 RPM</span> (Excessive)</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-[#FAF7F7] border border-[#E5D7D9] rounded-lg p-3">
            <div className="w-7 h-7 rounded-md bg-amber-100 flex items-center justify-center text-amber-700">
              <TrendingUp size={15} />
            </div>
            <div>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Ore Burden Flow</p>
              <p className="text-xs font-bold text-slate-800">Ore Feed Rate: <span className="text-amber-700 font-mono">32.9 t/h</span> (Below Target)</p>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Actionable Recommendations ─── */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-5 animate-fade-in stagger-2">
        <div className="flex items-center gap-2 mb-4">
          <Wrench size={15} className="text-[#70132B]" />
          <h3 className="text-xs font-bold text-[#330814] uppercase tracking-wider">
            Prescriptive Corrective Actions
          </h3>
        </div>

        <div className="space-y-3">
          {recommendations.map((rec) => (
            <div
              key={rec.step}
              className="flex items-center gap-3.5 bg-slate-50/80 rounded-lg p-3.5 border border-slate-200/80 hover:border-slate-300 transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-[#70132B] text-white flex items-center justify-center text-xs font-black flex-shrink-0 shadow-2xs">
                {rec.step}
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-slate-800">{rec.action}</p>
                <p className="text-[10px] text-slate-500 font-medium mt-0.5">
                  Target Setpoint: <strong className="text-[#70132B]">{rec.target}</strong>
                </p>
              </div>
              <ArrowRight size={14} className="text-slate-300" />
            </div>
          ))}
        </div>
      </div>

      {/* ─── Impact on Metallisation Card ─── */}
      <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-5 shadow-2xs animate-fade-in stagger-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700 flex-shrink-0">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <p className="text-xs md:text-sm font-bold text-emerald-950">
              Validated Simulation Result: Predicted DRI Metallisation{' '}
              <span className="text-xl font-black font-mono text-emerald-800 mx-1">77.2%</span>
            </p>
            <p className="text-[10px] text-emerald-700 font-extrabold uppercase tracking-wider mt-0.5">
              ✓ Passes Guardrail (≥ 76.0% Target Envelope) • Quality Restored
            </p>
          </div>
        </div>
      </div>

      {/* ─── Accept & Apply / Decline Buttons ─── */}
      <div className="flex items-center gap-4 pt-1 animate-fade-in stagger-4">
        <button
          onClick={onAccept}
          className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700
                     text-white font-bold text-xs md:text-sm py-3.5 px-6 rounded-xl
                     shadow-md shadow-emerald-600/20 hover:shadow-lg hover:shadow-emerald-600/30
                     transition-all duration-200 active:scale-[0.99]"
        >
          <CheckCircle2 size={16} />
          Accept & Apply Recommendations
        </button>
        <button
          onClick={onDecline}
          className="flex items-center justify-center gap-2 bg-white hover:bg-slate-50
                     text-slate-600 font-semibold text-xs md:text-sm py-3.5 px-6 rounded-xl
                     border border-slate-300 hover:border-slate-400
                     transition-all duration-200 active:scale-[0.99]"
        >
          <XCircle size={16} />
          Decline
        </button>
      </div>
    </div>
  );
}

import React from 'react';
import {
  AlertTriangle,
  ShieldAlert,
  Search,
  Wrench,
  TrendingUp,
  Thermometer,
  Wind,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  Activity,
} from 'lucide-react';
import { qualityRootCause, qualityRecommendations } from '../../data/mockData';

export default function QualityRecommendationsTab({ onAccept, onDecline }) {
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
              DRI QUALITY & THROUGHPUT AI PRESCRIPTIVE WORKFLOW
            </h2>
            <p className="text-[10px] text-slate-500 font-medium">
              Freeboard CO combustion balancing, peak zone thermal recovery, and SMS Grade A attainment.
            </p>
          </div>
        </div>
      </div>

      {/* ─── Alert Banner: Sub-Optimal Met & Throughput Deficit ─── */}
      <div className="bg-rose-50 border-2 border-rose-200 rounded-xl p-5 shadow-2xs animate-fade-in">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-lg bg-rose-100 flex items-center justify-center flex-shrink-0 text-rose-700">
            <ShieldAlert size={20} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-rose-900 uppercase tracking-wide">
              PREDICTION ALERT: SUB-OPTIMAL METALLISATION & THROUGHPUT DEFICIT (77.9% Met | 23.4 t/h vs 27.0 t/h Target)
            </h3>
            <p className="text-xs text-rose-700 mt-0.5 font-medium">
              Kiln 1 is operating 40°C cold in the reduction zone, causing unreduced FeO drag and leaving 86.4 TPD unproduced.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
          <div className="bg-white rounded-lg border border-rose-200 p-3.5 flex items-center gap-3">
            <AlertTriangle size={20} className="text-rose-600 flex-shrink-0" />
            <div>
              <p className="text-xs font-bold text-slate-700">
                Product Metallisation: <span className="text-xl font-black text-rose-600 font-mono">77.9%</span>
              </p>
              <p className="text-[10px] text-rose-600 font-bold uppercase tracking-wider mt-0.5">
                SMS Grade A Target: ≥ 80.0% — <span className="underline">-2.1% QUALITY GAP</span>
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-rose-200 p-3.5 flex items-center gap-3">
            <AlertTriangle size={20} className="text-rose-600 flex-shrink-0" />
            <div>
              <p className="text-xs font-bold text-slate-700">
                Hourly Output: <span className="text-xl font-black text-rose-600 font-mono">23.4 t/h</span>
              </p>
              <p className="text-[10px] text-rose-600 font-bold uppercase tracking-wider mt-0.5">
                Nameplate Target: ≥ 27.0 t/h — <span className="underline">-3.6 t/h THROUGHPUT DEFICIT</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Root Cause Diagnostics Card ─── */}
      <div className="bg-white rounded-xl border-l-4 border-l-amber-500 border border-slate-200 shadow-2xs p-5 animate-fade-in stagger-1">
        <div className="flex items-center gap-2 mb-2">
          <Search size={15} className="text-amber-700" />
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            Root Cause Diagnosis
          </h3>
        </div>
        
        <div className="space-y-2.5 mt-2">
          {qualityRootCause.map((cause, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-xs md:text-sm text-slate-600 leading-relaxed font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600 flex-shrink-0 mt-2" />
              <span>{cause}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
          <div className="flex items-center gap-3 bg-[#FAF7F7] border border-[#E5D7D9] rounded-lg p-3">
            <div className="w-7 h-7 rounded-md bg-amber-100 flex items-center justify-center text-amber-700">
              <Thermometer size={15} />
            </div>
            <div>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Peak Reduction Zone</p>
              <p className="text-xs font-bold text-slate-800">TC-04/05 Temp: <span className="text-rose-600 font-mono">980°C</span> (Target: 1020–1060°C)</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-[#FAF7F7] border border-[#E5D7D9] rounded-lg p-3">
            <div className="w-7 h-7 rounded-md bg-amber-100 flex items-center justify-center text-amber-700">
              <Wind size={15} />
            </div>
            <div>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Shell Air Injection</p>
              <p className="text-xs font-bold text-slate-800">SAF-4 Damper: <span className="text-amber-700 font-mono">62%</span> (Incomplete Freeboard Combustion)</p>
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
          {qualityRecommendations.map((rec) => (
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
                  Target Parameter: <strong className="text-[#70132B]">{rec.target}</strong>
                </p>
              </div>
              <ArrowRight size={14} className="text-slate-300" />
            </div>
          ))}
        </div>
      </div>

      {/* ─── Validated Results Card ─── */}
      <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-5 shadow-2xs animate-fade-in stagger-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700 flex-shrink-0">
            <CheckCircle2 size={22} />
          </div>
          <div className="space-y-1">
            <p className="text-xs md:text-sm font-bold text-emerald-950">
              Validated Simulation Result: Hourly Output{' '}
              <span className="text-xl font-black font-mono text-emerald-800 mx-1">27.2 t/h</span> & Metallisation{' '}
              <span className="text-xl font-black font-mono text-emerald-800 mx-1">80.6%</span>
            </p>
            <p className="text-[10px] text-emerald-700 font-extrabold uppercase tracking-wider">
              ✓ SMS Grade A Achieved (≥ 80.0%) • Metallic Fe at 72.4% • +₹1,08,300 / day Revenue Uplift Unlocked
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
          Accept & Apply Quality & Throughput Prescriptions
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

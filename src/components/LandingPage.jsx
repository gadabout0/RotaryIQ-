import React from 'react';
import {
  Pickaxe,
  Circle,
  Flame,
  Zap,
  Box,
  Scissors,
  ChevronRight,
  CheckCircle2,
  ArrowRight,
  Building2,
  MousePointerClick,
} from 'lucide-react';

const valueChainSteps = [
  {
    id: 1,
    title: 'BENEFICIATION PLANT (BNFC)',
    subtitle: 'Travelling Grate Technology',
    output: 'Iron Ore Fines to\nBeneficiated Iron Ore',
    benefit: 'Improves Fe content, removes impurities',
    icon: Pickaxe,
    clickable: false,
  },
  {
    id: 2,
    title: 'PELLET PLANT 1 & 2',
    subtitle: 'High Grade Feed',
    output: 'Iron Ore Pellets',
    benefit: 'High quality pellets ensure better reduction efficiency',
    icon: Circle,
    clickable: false,
  },
  {
    id: 3,
    title: 'DRI / SPONGE IRON PLANT',
    subtitle: '(Rotary Kiln – Coal Based)',
    details: '100 TPD × 3\n650 TPD × 2',
    output: 'Sponge Iron (DRI)\nDRI, Scrap Steel, Ferro Alloys',
    benefit: 'Coal based reduction in rotary kilns to produce DRI',
    icon: Flame,
    clickable: true,
  },
  {
    id: 4,
    title: 'STEEL MELTING SHOP',
    subtitle: '(SMS-1 & SMS-2)',
    details: 'Induction Furnaces',
    output: 'Liquid Steel',
    benefit: 'Melting of DRI, Scrap & Ferro Alloys in Induction Furnaces',
    icon: Zap,
    clickable: false,
  },
  {
    id: 5,
    title: 'CASTING / BILLET PRODUCTION',
    subtitle: 'Continuous Casting',
    output: 'Billets\nContinuous Casting',
    benefit: 'High quality billets for rolling and downstream use',
    icon: Box,
    clickable: false,
  },
  {
    id: 6,
    title: 'TMT PRODUCTION (RE-ROLLING)',
    subtitle: 'Final Product',
    output: 'TMT Bars\nRe-Rolling',
    benefit: 'High quality billets for rolling and downstream use',
    icon: Scissors,
    clickable: false,
  },
];

// Industrial SVG Icon renderer with Maroon & Steel palette
function StepIcon({ step, isHovered }) {
  const baseClass = `w-14 h-14 transition-transform duration-300 ${isHovered ? 'scale-110' : ''}`;

  switch (step.id) {
    case 1: // Beneficiation - conveyor/grate
      return (
        <svg className={baseClass} viewBox="0 0 64 64" fill="none">
          <rect x="8" y="28" width="48" height="4" rx="2" fill="#70132B" />
          <rect x="12" y="20" width="8" height="8" rx="1" fill="#8E1B38" opacity="0.85" />
          <rect x="24" y="18" width="8" height="10" rx="1" fill="#8E1B38" opacity="0.65" />
          <rect x="36" y="22" width="8" height="6" rx="1" fill="#8E1B38" opacity="0.75" />
          <circle cx="16" cy="38" r="4" fill="#64748B" stroke="#475569" strokeWidth="1.5" />
          <circle cx="48" cy="38" r="4" fill="#64748B" stroke="#475569" strokeWidth="1.5" />
          <line x1="16" y1="34" x2="16" y2="32" stroke="#475569" strokeWidth="1.5" />
          <line x1="48" y1="34" x2="48" y2="32" stroke="#475569" strokeWidth="1.5" />
          <path d="M8 44 L16 38 M48 38 L56 44" stroke="#475569" strokeWidth="1.5" />
        </svg>
      );
    case 2: // Pellet plant - industrial furnace/chimney
      return (
        <svg className={baseClass} viewBox="0 0 64 64" fill="none">
          <rect x="10" y="24" width="44" height="24" rx="2" fill="#64748B" />
          <rect x="14" y="28" width="8" height="6" rx="1" fill="#FCE7F3" opacity="0.85" />
          <rect x="26" y="28" width="8" height="6" rx="1" fill="#FCE7F3" opacity="0.85" />
          <rect x="38" y="28" width="8" height="6" rx="1" fill="#FCE7F3" opacity="0.85" />
          <rect x="16" y="8" width="6" height="16" rx="1" fill="#475569" />
          <rect x="30" y="12" width="6" height="12" rx="1" fill="#475569" />
          <ellipse cx="19" cy="8" rx="4" ry="3" fill="#CBD5E1" opacity="0.7" />
          <ellipse cx="33" cy="11" rx="3" ry="2.5" fill="#CBD5E1" opacity="0.6" />
          <rect x="10" y="46" width="10" height="4" rx="1" fill="#334155" />
          <rect x="44" y="46" width="10" height="4" rx="1" fill="#334155" />
        </svg>
      );
    case 3: // Rotary Kiln - kiln with maroon flames
      return (
        <svg className={baseClass} viewBox="0 0 64 64" fill="none">
          <rect x="6" y="22" width="52" height="16" rx="8" fill="#475569" stroke="#334155" strokeWidth="1.5" />
          <rect x="6" y="22" width="52" height="16" rx="8" fill="url(#kilnMaroonGrad)" />
          <ellipse cx="10" cy="30" rx="4" ry="8" fill="#334155" />
          <ellipse cx="54" cy="30" rx="4" ry="8" fill="#334155" />
          {/* Flames at discharge/firing end */}
          <path d="M12 22 Q14 13 16 17 Q18 11 20 16 Q22 9 24 15 Q23 22 20 22 Z" fill="#8E1B38" opacity="0.95" />
          <path d="M14 22 Q16 15 18 18 Q20 13 22 17 Q21 22 18 22 Z" fill="#D97706" opacity="0.9" />
          <path d="M16 22 Q17 17 18 19 Q19 16 20 19 L19 22 Z" fill="#FDE68A" opacity="0.95" />
          {/* Kiln rollers & foundation */}
          <rect x="18" y="38" width="3" height="10" rx="1" fill="#475569" />
          <rect x="43" y="38" width="3" height="10" rx="1" fill="#475569" />
          <rect x="14" y="46" width="12" height="3" rx="1" fill="#1E293B" />
          <rect x="38" y="46" width="12" height="3" rx="1" fill="#1E293B" />
          <defs>
            <linearGradient id="kilnMaroonGrad" x1="6" y1="22" x2="6" y2="38">
              <stop offset="0%" stopColor="#70132B" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#475569" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 4: // Steel Melting Shop - induction furnace
      return (
        <svg className={baseClass} viewBox="0 0 64 64" fill="none">
          <path d="M16 48 L16 20 Q16 16 20 16 L44 16 Q48 16 48 20 L48 48 Z" fill="#64748B" />
          <rect x="22" y="20" width="20" height="14" rx="2" fill="#1E293B" />
          <path d="M26 26 L30 22 L28 26 L32 22 L30 28" stroke="#F59E0B" strokeWidth="1.5" fill="none" />
          <path d="M34 26 L38 22 L36 26 L40 22 L38 28" stroke="#8E1B38" strokeWidth="1.5" fill="none" />
          <rect x="28" y="36" width="8" height="6" rx="1" fill="#F59E0B" opacity="0.75" />
          <path d="M30 42 L34 42 L33 48 L31 48 Z" fill="#8E1B38" opacity="0.65" />
          <rect x="12" y="46" width="40" height="4" rx="1" fill="#334155" />
        </svg>
      );
    case 5: // Casting - continuous billet casting
      return (
        <svg className={baseClass} viewBox="0 0 64 64" fill="none">
          <rect x="24" y="8" width="16" height="12" rx="2" fill="#64748B" />
          <rect x="28" y="12" width="8" height="4" rx="1" fill="#F59E0B" opacity="0.7" />
          <rect x="30" y="20" width="4" height="16" fill="#8E1B38" opacity="0.7" />
          <rect x="20" y="36" width="24" height="8" rx="2" fill="#475569" />
          <rect x="24" y="38" width="16" height="4" rx="1" fill="#64748B" />
          <rect x="30" y="44" width="4" height="8" fill="#70132B" opacity="0.6" />
          <rect x="26" y="52" width="12" height="4" rx="1" fill="#334155" />
        </svg>
      );
    case 6: // TMT Re-Rolling Mill
      return (
        <svg className={baseClass} viewBox="0 0 64 64" fill="none">
          <circle cx="20" cy="28" r="10" fill="#64748B" stroke="#475569" strokeWidth="1.5" />
          <circle cx="20" cy="28" r="4" fill="#334155" />
          <circle cx="44" cy="28" r="10" fill="#64748B" stroke="#475569" strokeWidth="1.5" />
          <circle cx="44" cy="28" r="4" fill="#334155" />
          <line x1="10" y1="28" x2="54" y2="28" stroke="#8E1B38" strokeWidth="3" opacity="0.8" />
          <line x1="4" y1="28" x2="10" y2="28" stroke="#70132B" strokeWidth="2" />
          <line x1="54" y1="28" x2="60" y2="28" stroke="#70132B" strokeWidth="2" />
          <rect x="12" y="42" width="40" height="4" rx="1" fill="#334155" />
          <rect x="16" y="38" width="4" height="4" fill="#475569" />
          <rect x="44" y="38" width="4" height="4" fill="#475569" />
        </svg>
      );
    default:
      return null;
  }
}

export default function LandingPage({ onNavigateToKiln }) {
  const [hoveredId, setHoveredId] = React.useState(null);

  return (
    <div className="flex-1 bg-[#F9FAFB] flex flex-col overflow-y-auto">
      {/* ─── Top Bar: Value Chain Title ─── */}
      <div className="bg-white border-b border-[#E5E7EB] px-8 py-3.5 shadow-2xs">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-6 bg-[#70132B] rounded-full" />
            <h2 className="text-sm md:text-base font-extrabold text-[#330814] tracking-wide uppercase">
              INTEGRATED STEEL MANUFACTURING VALUE CHAIN
            </h2>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-[#70132B] font-semibold bg-[#FDF2F4] border border-[#F5D0D6] px-3 py-1 rounded-full">
            <MousePointerClick size={13} />
            <span>Interactive Digital Twin Explorer</span>
          </div>
        </div>
      </div>

      {/* ─── Main Content ─── */}
      <main className="flex-1 px-8 py-6">
        <div className="max-w-[1400px] mx-auto w-full space-y-8">
          
          {/* Instruction banner */}
          <div className="text-center">
            <p className="text-xs md:text-sm text-slate-600 font-medium inline-flex items-center gap-1.5 bg-white border border-[#E5E7EB] px-4 py-1.5 rounded-full shadow-2xs">
              <span>Click on</span>
              <span className="text-[#70132B] font-extrabold bg-[#FDF2F4] px-2 py-0.5 rounded border border-[#F5D0D6]">
                Step 3: DRI / Sponge Iron Plant
              </span>
              <span>to launch Kiln 1 Predictive Operations Twin</span>
            </p>
          </div>

          {/* ─── Value Chain Cards ─── */}
          <div className="flex items-stretch justify-center gap-2">
            {valueChainSteps.map((step, index) => (
              <React.Fragment key={step.id}>
                <div
                  className={`
                    relative flex flex-col w-[205px] rounded-xl overflow-hidden
                    bg-white shadow-sm border transition-all duration-300
                    ${
                      step.clickable
                        ? 'cursor-pointer border-[#8E1B38] ring-2 ring-[#70132B]/20 hover:ring-[#70132B]/50 hover:shadow-xl hover:shadow-[#70132B]/10 hover:-translate-y-1.5 bg-gradient-to-b from-white to-[#FDF8F9]'
                        : 'border-slate-200 opacity-90'
                    }
                    ${hoveredId === step.id && step.clickable ? 'shadow-xl shadow-[#70132B]/15 border-[#70132B] -translate-y-1.5' : ''}
                  `}
                  onClick={() => step.clickable && onNavigateToKiln()}
                  onMouseEnter={() => setHoveredId(step.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  {/* Step Header (Maroon) */}
                  <div className={`px-3 py-2.5 relative ${step.clickable ? 'bg-[#70132B]' : 'bg-[#5A0F23]'}`}>
                    <div className="flex items-start gap-2">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-white text-[#70132B] flex items-center justify-center text-xs font-black shadow-xs">
                        {step.id}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-[10px] font-extrabold text-white leading-tight tracking-wide">
                          {step.title}
                        </h3>
                        {step.subtitle && (
                          <p className="text-[9px] font-medium text-rose-200 mt-0.5 leading-tight">
                            {step.subtitle}
                          </p>
                        )}
                      </div>
                    </div>
                    {step.clickable && (
                      <div className="absolute top-2 right-2">
                        <ChevronRight size={14} className="text-white/80 animate-pulse" />
                      </div>
                    )}
                  </div>

                  {/* Icon & Details */}
                  <div className="px-3 py-3.5 flex flex-col items-center text-center flex-1">
                    {step.details && (
                      <p className="text-[9px] text-[#70132B] font-bold mb-1.5 whitespace-pre-line leading-tight bg-[#FDF2F4] px-2 py-0.5 rounded border border-[#F5D0D6]">
                        {step.details}
                      </p>
                    )}

                    <div className="my-1.5">
                      <StepIcon step={step} isHovered={hoveredId === step.id} />
                    </div>

                    <div className="my-1">
                      <ArrowRight size={11} className="text-slate-300 rotate-90" />
                    </div>

                    <p className="text-[10px] text-slate-700 font-semibold whitespace-pre-line leading-relaxed">
                      {step.output}
                    </p>
                  </div>

                  {/* Benefit Badge */}
                  <div className="px-3 py-2 border-t border-slate-100 bg-slate-50/80">
                    <div className="flex items-start gap-1.5">
                      <CheckCircle2
                        size={12}
                        className="text-emerald-600 flex-shrink-0 mt-0.5"
                      />
                      <p className="text-[9px] text-slate-600 leading-relaxed font-medium">
                        {step.benefit}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Arrow Connector */}
                {index < valueChainSteps.length - 1 && (
                  <div className="flex items-center self-center px-0.5">
                    <svg width="22" height="16" viewBox="0 0 24 16" className="text-[#8E1B38]">
                      <path
                        d="M0 8 H18 M12 2 L18 8 L12 14"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* ─── Plant Overview & Installed Capacity Table ─── */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden animate-fade-in">
            <div className="bg-[#70132B] px-5 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Building2 size={16} className="text-rose-200" />
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  Plant Overview & Installed Capacity
                </h3>
              </div>
              <span className="text-[10px] text-rose-200 font-semibold uppercase tracking-wider">
                Integrated Facility Infrastructure
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left px-5 py-2.5 text-[10px] font-bold text-slate-600 uppercase tracking-wider w-[30%]">
                      Facility / Plant Unit
                    </th>
                    <th className="text-left px-5 py-2.5 text-[10px] font-bold text-slate-600 uppercase tracking-wider w-[38%]">
                      Technology / Type
                    </th>
                    <th className="text-left px-5 py-2.5 text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                      Installed Capacity
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="hover:bg-[#FDF6F7] transition-colors">
                    <td className="px-5 py-3 text-xs font-bold text-[#4A0A1A]">
                      Sponge Iron / DRI Plant
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-700">
                      Rotary Kiln (Coal-based)
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-800 font-mono">
                      <span className="font-bold text-[#70132B]">100 TPD × 3</span> and <span className="font-bold text-[#70132B]">650 TPD × 2</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-[#FDF6F7] transition-colors">
                    <td className="px-5 py-3 text-xs font-bold text-[#4A0A1A]">
                      Pellet Plant 1 & 2
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-700">
                      Travelling Grate with Captive Coal Gasifier
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-800 font-mono font-bold text-[#70132B]">
                      1.9 MTPA
                    </td>
                  </tr>
                  <tr className="hover:bg-[#FDF6F7] transition-colors">
                    <td className="px-5 py-3 text-xs font-bold text-[#4A0A1A]">
                      Steel Melting Shop (SMS-1 & SMS-2)
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-700">
                      Induction Furnace
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-800 font-mono font-bold text-[#70132B]">
                      12 Ton × 2
                    </td>
                  </tr>
                  <tr className="hover:bg-[#FDF6F7] transition-colors">
                    <td className="px-5 py-3 text-xs font-bold text-[#4A0A1A]">
                      Captive Power Plant (CPP)
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-700">
                      Thermal + WHRPP + Solar
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-800 font-mono font-bold text-[#70132B]">
                      ~58 MW total
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>

      {/* ─── Footer ─── */}
      <footer className="py-2.5 text-center text-[10px] text-slate-500 border-t border-slate-200 bg-white flex-shrink-0">
        RotaryIQ • Digital Twin Platform • Coal DRI Plant Operations
      </footer>
    </div>
  );
}

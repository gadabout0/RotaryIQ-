import React, { useState } from 'react';
import {
  Search,
  ArrowLeft,
  Home,
  LogOut,
  User,
  Flame,
} from 'lucide-react';
import LandingPage from './components/LandingPage';
import KilnModule from './components/KilnModule';

function TopHeader({ currentPage, onBack, onHome }) {
  return (
    <header className="bg-[#FAF7F7] border-b border-[#E8DCDD] shadow-sm relative z-30 flex-shrink-0">
      <div className="px-6 py-2.5 flex items-center gap-3">
        {/* ─── Left: Brand ─── */}
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-[#70132B] flex items-center justify-center shadow-sm">
            <Flame size={18} className="text-white" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <h1 className="text-lg font-black tracking-tight text-[#4A0A1A]">
              Rotary<span className="text-[#8E1B38]">IQ</span>
            </h1>
          </div>
        </div>

        {/* ─── Separator ─── */}
        <div className="h-5 w-px bg-[#D9C4C7] mx-1 flex-shrink-0" />

        {/* ─── Home Button ─── */}
        <button
          onClick={onHome}
          title="Home - Value Chain"
          className={`flex items-center gap-1.5 text-xs font-semibold rounded-lg px-3 py-1.5
                     transition-all duration-200 flex-shrink-0
                     ${currentPage === 'landing'
                       ? 'bg-[#70132B] text-white shadow-sm'
                       : 'text-[#5A1424] hover:text-[#70132B] hover:bg-[#F3E8EA] border border-[#E0CFD2]'
                     }`}
        >
          <Home size={14} />
          <span>Home</span>
        </button>

        {/* ─── Back to Value Chain (Icon-only as requested) ─── */}
        {currentPage === 'kiln' && (
          <button
            onClick={onBack}
            title="Back to Value Chain"
            className="w-8 h-8 flex items-center justify-center rounded-lg text-[#5A1424] hover:text-[#70132B]
                       hover:bg-[#F3E8EA] border border-[#E0CFD2] transition-all duration-200 flex-shrink-0"
          >
            <ArrowLeft size={16} />
          </button>
        )}

        {/* ─── Center: Search Tab ─── */}
        <div className="w-72 md:w-80 ml-2">
          <div className="relative">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8C6D75] pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-white border border-[#DAC4C8] rounded-lg
                         pl-9 pr-3 py-1.5 text-xs text-slate-800 placeholder-[#9C7D85]
                         focus:outline-none focus:ring-1 focus:ring-[#70132B] focus:border-[#70132B]
                         transition-all duration-200 shadow-2xs"
            />
          </div>
        </div>

        {/* ─── Spacer: pushes all status and profile info to the far right end ─── */}
        <div className="flex-1" />

        {/* ─── Right End: Live Status Pill + Profile ─── */}
        <div className="flex items-center gap-4 flex-shrink-0">
          {/* Live Status Pill */}
          <div className="flex items-center gap-2 bg-white border border-[#DAC4C8] rounded-full px-3.5 py-1 shadow-2xs">
            <div className="relative flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <div className="absolute w-2 h-2 rounded-full bg-emerald-500 animate-ping opacity-75" />
            </div>
            <span className="text-[11px] font-bold text-slate-700 whitespace-nowrap">
              Kiln 1: <span className="text-emerald-600 font-extrabold">RUNNING</span>
            </span>
            <span className="text-[10px] text-slate-400 font-mono font-medium">(1,521 hrs)</span>
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-3 pl-2 border-l border-[#E2D2D4]">
            <div className="w-8 h-8 rounded-full bg-[#70132B] text-white font-bold flex items-center justify-center shadow-xs text-xs">
              <User size={15} className="text-rose-100" />
            </div>
            <div className="hidden lg:block text-left">
              <p className="text-xs font-bold text-slate-800 leading-tight">
                Ramesh Chandra
              </p>
              <p className="text-[10px] font-medium text-[#70132B] leading-tight">
                Plant Operations Head
              </p>
            </div>
            <button
              className="p-1.5 rounded-lg text-slate-400 hover:text-[#70132B] hover:bg-[#F3E8EA] transition-colors"
              title="Logout"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing'); // 'landing' | 'kiln'
  const [demoState, setDemoState] = useState('pre-alert');   // 'pre-alert' | 'reveal' | 'accepted'

  const navigateToKiln = () => {
    setCurrentPage('kiln');
    setDemoState('pre-alert');
  };

  const navigateToLanding = () => {
    setCurrentPage('landing');
    setDemoState('pre-alert');
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col font-sans">
      <TopHeader
        currentPage={currentPage}
        onBack={navigateToLanding}
        onHome={navigateToLanding}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        {currentPage === 'kiln' ? (
          <KilnModule
            onBack={navigateToLanding}
            demoState={demoState}
            setDemoState={setDemoState}
          />
        ) : (
          <LandingPage onNavigateToKiln={navigateToKiln} />
        )}
      </div>
    </div>
  );
}

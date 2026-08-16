import React, { useState } from 'react';
import {
  Flame,
  Pickaxe,
  BarChart3,
  ShieldAlert,
  Database,
  Lightbulb,
  Radio,
  Sliders,
  IndianRupee,
} from 'lucide-react';
import DataTab from './DataTab';
import RecommendationsTab from './RecommendationsTab';
import WhatIfSimulator from './WhatIfSimulator';
import FinancialImpactTab from './FinancialImpactTab';
import OreDataTab from './ore/OreDataTab';
import OreRecommendationsTab from './ore/OreRecommendationsTab';
import OreWhatIfSimulator from './ore/OreWhatIfSimulator';
import OreFinancialTab from './ore/OreFinancialTab';
import QualityDataTab from './quality/QualityDataTab';
import QualityRecommendationsTab from './quality/QualityRecommendationsTab';
import QualityWhatIfSimulator from './quality/QualityWhatIfSimulator';
import QualityFinancialTab from './quality/QualityFinancialTab';
import AccretionDataTab from './accretion/AccretionDataTab';
import AccretionRecommendationsTab from './accretion/AccretionRecommendationsTab';
import AccretionWhatIfSimulator from './accretion/AccretionWhatIfSimulator';
import AccretionFinancialTab from './accretion/AccretionFinancialTab';
import WipOverlay from './WipOverlay';

const leftNavItems = [
  { id: 'coal', label: 'Coal Usage Optimization', icon: Flame, active: true },
  { id: 'ore', label: 'Iron Ore Usage Optimization', icon: Pickaxe, active: true },
  { id: 'quality', label: 'DRI Quality and Throughput', icon: BarChart3, active: true },
  { id: 'accretion', label: 'Accretion Prediction & Descaling', icon: ShieldAlert, active: true },
];

export default function KilnModule({ onBack, demoState, setDemoState }) {
  const [selectedNav, setSelectedNav] = useState('coal'); // 'coal' | 'ore' | 'quality' | 'accretion'
  const [innerTab, setInnerTab] = useState('data'); // 'data' | 'recommendations' | 'whatif' | 'financial'
  const [wipFeature, setWipFeature] = useState(null);

  // Maintain module-specific demo states
  const [coalDemoState, setCoalDemoState] = useState(demoState);
  const [oreDemoState, setOreDemoState] = useState('pre-alert');
  const [qualityDemoState, setQualityDemoState] = useState('pre-alert');
  const [accretionDemoState, setAccretionDemoState] = useState('pre-alert');

  const currentModuleState =
    selectedNav === 'coal'
      ? coalDemoState
      : selectedNav === 'ore'
        ? oreDemoState
        : selectedNav === 'quality'
          ? qualityDemoState
          : accretionDemoState;

  const setCurrentModuleState = (state) => {
    if (selectedNav === 'coal') {
      setCoalDemoState(state);
      setDemoState(state);
    } else if (selectedNav === 'ore') {
      setOreDemoState(state);
    } else if (selectedNav === 'quality') {
      setQualityDemoState(state);
    } else if (selectedNav === 'accretion') {
      setAccretionDemoState(state);
    }
  };

  const handleNavClick = (item) => {
    if (item.active) {
      setSelectedNav(item.id);
      setInnerTab('data'); // reset to data view on module switch
    } else {
      setWipFeature(item.label);
    }
  };

  const handleAccept = () => {
    setCurrentModuleState('accepted');
    setInnerTab('data');
  };

  const handleDecline = () => {
    setCurrentModuleState('pre-alert');
    setInnerTab('data');
  };

  const handleInnerTabClick = (tab) => {
    if (tab === 'recommendations' && currentModuleState === 'accepted') {
      return;
    }
    setInnerTab(tab);
    if (tab === 'recommendations' && currentModuleState === 'pre-alert') {
      setCurrentModuleState('reveal');
    }
  };

  const getModuleTitle = () => {
    switch (selectedNav) {
      case 'coal':
        return 'COAL USAGE OPTIMIZATION';
      case 'ore':
        return 'IRON ORE OPTIMIZATION';
      case 'quality':
        return 'DRI QUALITY & THROUGHPUT';
      case 'accretion':
        return 'ACCRETION PREDICTION & DESCALING';
      default:
        return 'PREDICTIVE OPERATIONS';
    }
  };

  return (
    <div className="flex-1 bg-[#F8F9FA] flex flex-col overflow-hidden">
      {/* Sub-header: Kiln 1 context bar */}
      <div className="bg-white border-b border-[#E5E7EB] px-6 py-2.5 flex items-center justify-between flex-shrink-0 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-5 bg-[#70132B] rounded-full" />
          <h2 className="text-xs md:text-sm font-extrabold text-[#330814] tracking-wide uppercase">
            KILN 1 DIGITAL TWIN
          </h2>
          <span className="text-slate-300 font-light">|</span>
          <span className="text-[11px] font-bold text-[#70132B] tracking-wider uppercase bg-[#FDF2F4] px-2 py-0.5 rounded border border-[#F5D0D6]">
            {getModuleTitle()}
          </span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
          <Radio size={12} className="text-emerald-500" />
          <span>{new Date().toLocaleTimeString('en-IN', { hour12: false })} IST</span>
        </div>
      </div>

      {/* Body layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar Navigation */}
        <aside className="w-60 bg-white border-r border-[#E5E7EB] flex flex-col shadow-2xs flex-shrink-0">
          <div className="px-4 py-3 border-b border-[#F1F3F5] bg-[#FAF7F7]">
            <p className="text-[9px] font-extrabold text-[#70132B] uppercase tracking-widest">
              Optimization Modules
            </p>
          </div>
          <nav className="flex-1 py-2 space-y-0.5">
            {leftNavItems.map((item) => {
              const Icon = item.icon;
              const isSelected = selectedNav === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  className={`
                    w-full flex items-center gap-3 px-4 py-2.5 text-left transition-all duration-150
                    ${
                      isSelected
                        ? 'bg-[#FDF2F4] border-r-3 border-r-[#70132B] text-[#70132B] font-bold'
                        : item.active
                          ? 'text-slate-700 hover:bg-slate-50 font-medium'
                          : 'text-slate-400 hover:bg-slate-50 cursor-pointer font-medium'
                    }
                  `}
                >
                  <Icon
                    size={16}
                    className={isSelected ? 'text-[#70132B]' : item.active ? 'text-slate-500' : 'text-slate-300'}
                  />
                  <span className="text-xs leading-tight flex-1">{item.label}</span>
                  {!item.active && (
                    <span className="text-[8px] font-bold bg-amber-50 text-amber-700 border border-amber-200 px-1.5 py-0.5 rounded uppercase">
                      WIP
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Demo State Controller Indicator */}
          <div className="px-4 py-3 border-t border-[#F1F3F5] bg-[#FAF7F7]">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[9px] font-extrabold text-[#70132B] uppercase tracking-widest">
                Twin State ({selectedNav.toUpperCase()})
              </p>
              <span className="text-[8px] font-bold text-slate-400 font-mono">Demo Mode</span>
            </div>
            <div className="space-y-1">
              {[
                { key: 'pre-alert', label: '1. Pre-Alert (Standard View)', color: 'bg-slate-400' },
                { key: 'reveal', label: '2. Alert & Root Cause', color: 'bg-rose-600' },
                { key: 'accepted', label: '3. Optimized & Confirmed', color: 'bg-emerald-500' },
              ].map((s) => (
                <div
                  key={s.key}
                  className={`flex items-center gap-2 text-[10px] px-2 py-1 rounded transition-all ${
                    currentModuleState === s.key
                      ? 'bg-white shadow-2xs font-bold text-[#70132B] border border-[#F5D0D6]'
                      : 'text-slate-400 font-medium'
                  }`}
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${s.color} ${currentModuleState === s.key ? 'animate-pulse' : 'opacity-40'}`} />
                  <span className="truncate">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          {/* Inner Tab Bar */}
          <div className="bg-white border-b border-[#E5E7EB] px-6 pt-3 sticky top-0 z-10 shadow-2xs">
            <div className="flex items-center gap-2 overflow-x-auto">
              
              {/* Tab 1: Data & Telemetry */}
              <button
                onClick={() => handleInnerTabClick('data')}
                className={`
                  flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-t-lg whitespace-nowrap
                  transition-all duration-200 border-b-2
                  ${
                    innerTab === 'data'
                      ? 'border-b-[#70132B] text-[#70132B] bg-[#FDF2F4]'
                      : 'border-b-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                  }
                `}
              >
                <Database size={13} />
                <span>Data & Telemetry</span>
              </button>

              {/* Tab 2: Recommendations */}
              <button
                onClick={() => handleInnerTabClick('recommendations')}
                className={`
                  flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-t-lg whitespace-nowrap
                  transition-all duration-200 border-b-2
                  ${
                    innerTab === 'recommendations'
                      ? 'border-b-[#70132B] text-[#70132B] bg-[#FDF2F4]'
                      : 'border-b-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                  }
                  ${currentModuleState === 'accepted' ? 'opacity-40 cursor-not-allowed' : ''}
                `}
                disabled={currentModuleState === 'accepted'}
              >
                <Lightbulb size={13} />
                <span>AI Recommendations</span>
                {currentModuleState === 'pre-alert' && (
                  <span className="flex h-2 w-2 relative ml-1">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-600"></span>
                  </span>
                )}
              </button>

              {/* Tab 3: What-If Simulator */}
              <button
                onClick={() => handleInnerTabClick('whatif')}
                className={`
                  flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-t-lg whitespace-nowrap
                  transition-all duration-200 border-b-2
                  ${
                    innerTab === 'whatif'
                      ? 'border-b-[#70132B] text-[#70132B] bg-[#FDF2F4]'
                      : 'border-b-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                  }
                `}
              >
                <Sliders size={13} />
                <span>What-If Simulator</span>
              </button>

              {/* Tab 4: Financial & Economics */}
              <button
                onClick={() => handleInnerTabClick('financial')}
                className={`
                  flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-t-lg whitespace-nowrap
                  transition-all duration-200 border-b-2
                  ${
                    innerTab === 'financial'
                      ? 'border-b-[#70132B] text-[#70132B] bg-[#FDF2F4]'
                      : 'border-b-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                  }
                `}
              >
                <IndianRupee size={13} />
                <span>Financial & Economics</span>
              </button>

            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* ─── COAL USAGE OPTIMIZATION MODULE ─── */}
            {selectedNav === 'coal' && (
              <>
                {innerTab === 'data' && <DataTab demoState={coalDemoState} />}
                {innerTab === 'recommendations' && (
                  <RecommendationsTab onAccept={handleAccept} onDecline={handleDecline} />
                )}
                {innerTab === 'whatif' && <WhatIfSimulator />}
                {innerTab === 'financial' && <FinancialImpactTab />}
              </>
            )}

            {/* ─── IRON ORE USAGE OPTIMIZATION MODULE ─── */}
            {selectedNav === 'ore' && (
              <>
                {innerTab === 'data' && <OreDataTab demoState={oreDemoState} />}
                {innerTab === 'recommendations' && (
                  <OreRecommendationsTab onAccept={handleAccept} onDecline={handleDecline} />
                )}
                {innerTab === 'whatif' && <OreWhatIfSimulator />}
                {innerTab === 'financial' && <OreFinancialTab />}
              </>
            )}

            {/* ─── DRI QUALITY & THROUGHPUT MODULE ─── */}
            {selectedNav === 'quality' && (
              <>
                {innerTab === 'data' && <QualityDataTab demoState={qualityDemoState} />}
                {innerTab === 'recommendations' && (
                  <QualityRecommendationsTab onAccept={handleAccept} onDecline={handleDecline} />
                )}
                {innerTab === 'whatif' && <QualityWhatIfSimulator />}
                {innerTab === 'financial' && <QualityFinancialTab />}
              </>
            )}

            {/* ─── ACCRETION PREDICTION & DESCALING MODULE ─── */}
            {selectedNav === 'accretion' && (
              <>
                {innerTab === 'data' && <AccretionDataTab demoState={accretionDemoState} />}
                {innerTab === 'recommendations' && (
                  <AccretionRecommendationsTab onAccept={handleAccept} onDecline={handleDecline} />
                )}
                {innerTab === 'whatif' && <AccretionWhatIfSimulator />}
                {innerTab === 'financial' && <AccretionFinancialTab />}
              </>
            )}
          </div>
        </main>
      </div>

      {/* WIP Overlay */}
      {wipFeature && (
        <WipOverlay feature={wipFeature} onClose={() => setWipFeature(null)} />
      )}
    </div>
  );
}

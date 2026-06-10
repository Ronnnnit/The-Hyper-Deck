import React from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle, Navigation, Radio, Compass, ArrowRight } from 'lucide-react';
import { DisruptionEvent } from '../types';

interface RiskCenterProps {
  activeDisruptions: DisruptionEvent[];
  shanghaiCongestion: number;
  suezSuezRouteActive: boolean;
  onMitigateDisruption: (id: string) => void;
  onNavigate: (tab: string) => void;
}

export default function RiskCenter({
  activeDisruptions,
  shanghaiCongestion,
  suezSuezRouteActive,
  onMitigateDisruption,
  onNavigate,
}: RiskCenterProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* 3-Column main feed */}
      <div className="lg:col-span-3 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 border-b border-[#1A1A1A]/10 pb-5">
          <div>
            <span className="text-[9px] uppercase tracking-[0.25em] font-bold opacity-40 block mb-1">Global Security Terminal</span>
            <h1 className="font-serif text-3xl font-light text-[#1A1A1A]">
              Risk & Disruptions.
            </h1>
            <p className="text-xs text-[#1A1A1A]/60 mt-1">
              Active global disruptions logs, congestion monitoring, weather alerts, and autonomous bypass tracking.
            </p>
          </div>
          <span className="font-mono text-[9px] text-[#1A1A1A]/65 bg-[#FAF9F5] border border-[#1A1A1A]/10 px-3 py-1 font-bold">
            RISK INTEGRITY MONITORING ● LIVE
          </span>
        </div>

        {/* Global Risk Radar Diagram */}
        <div className="p-6 bg-white border border-[#1A1A1A]/10 shadow-sm">
          <div className="flex justify-between items-center mb-4 border-b border-[#1A1A1A]/5 pb-3">
            <h3 className="font-serif text-lg text-[#1A1A1A]">
              Global Risk Radar Plotter
            </h3>
            <span className="font-mono text-[9px] text-[#1A1A1A]/40 font-bold">LIVE SENSORY SYSTEM SCAN</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Visual vector radar schematic */}
            <div className="relative aspect-square max-w-[245px] mx-auto bg-[#FAF9F5] rounded-full border border-[#1A1A1A]/10 flex items-center justify-center p-3 overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_60%,#FAF9F5_100%)]" />
              <div className="absolute h-full w-[1px] bg-[#1A1A1A]/10" />
              <div className="absolute w-full h-[1px] bg-[#1A1A1A]/10" />
              <circle cx="50%" cy="50%" r="35%" className="fill-none stroke-[#1A1A1A]/10 stroke-dasharray-[2 2]" />
              <circle cx="50%" cy="50%" r="20%" className="fill-none stroke-[#1A1A1A]/10" />
              
              {/* Radar rotating slice */}
              <div className="absolute h-[120px] w-[120px] bg-gradient-to-tr from-[#E94E33]/5 to-transparent rounded-full origin-bottom-left animate-spin-slow" />

              {/* Ping indicators */}
              {/* Shanghai Port */}
              <div className="absolute top-[30%] right-[25%] flex flex-col items-center">
                <span className={`w-3 h-3 rounded-full ${shanghaiCongestion > 50 ? 'bg-[#E94E33] animate-ping' : 'bg-[#3F5E4D]'}`} />
                <span className="font-mono font-bold text-[7px] text-[#1A1A1A]/50 mt-1">SHG</span>
              </div>

              {/* Suez Canal */}
              <div className="absolute top-[20%] left-[45%] flex flex-col items-center">
                <span className={`w-2.5 h-2.5 rounded-full ${suezSuezRouteActive ? 'bg-[#E94E33] animate-pulse' : 'bg-[#3F5E4D]'}`} />
                <span className="font-mono font-bold text-[7px] text-[#1A1A1A]/50 mt-1">SUEZ</span>
              </div>

              {/* Panama Canal */}
              <div className="absolute top-[50%] left-[15%] flex flex-col items-center">
                <span className="w-2 h-2 bg-[#3F5E4D] rounded-full" />
                <span className="font-mono font-bold text-[7px] text-[#1A1A1A]/50 mt-1">PAN</span>
              </div>
            </div>

            {/* Explanatory text block */}
            <div className="space-y-3 font-mono text-[11px] text-[#1A1A1A]">
              <span className="text-[10px] text-[#1A1A1A]/40 block uppercase tracking-widest font-bold font-mono">RADAR RISK INTEGRITY STATUS</span>
              
              <div className="p-4 bg-[#FAF9F5] border border-[#1A1A1A]/10 space-y-2.5 text-xs text-[#1A1A1A]/80">
                <div className="flex justify-between items-baseline">
                  <span className="opacity-70">Shanghai Port Hub:</span>
                  <span className={shanghaiCongestion > 50 ? 'text-[#E94E33] font-bold' : 'text-[#3F5E4D] font-bold'}>
                    {shanghaiCongestion}% Congested
                  </span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="opacity-70">Suez Maritime Risk:</span>
                  <span className={suezSuezRouteActive ? 'text-[#E94E33] font-bold' : 'text-[#3F5E4D] font-bold'}>
                    {suezSuezRouteActive ? 'Active lane hazards' : 'Safety bypass enabled'}
                  </span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="opacity-70">Panama Lock Status:</span>
                  <span className="text-[#3F5E4D] font-bold">Standard Passage</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live list of incident cards */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <Radio className="w-4 h-4 text-[#E94E33] animate-pulse" />
            <h3 className="font-serif text-lg text-[#1A1A1A]">Active Incident Incident Log</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeDisruptions.map((dis) => (
              <div
                key={dis.id}
                className={`p-5 bg-white border rounded-none flex flex-col justify-between hover:bg-[#FAF9F5] transition-colors ${
                  dis.status === 'active'
                    ? dis.severity === 'critical'
                      ? 'border-[#E94E33]'
                      : 'border-[#1A1A1A]/30'
                    : 'border-[#1A1A1A]/10'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex flex-col">
                      <span className="font-sans font-bold text-sm text-[#1A1A1A] uppercase tracking-wide">{dis.title}</span>
                      <span className="font-mono text-[9px] text-[#1A1A1A]/50 mt-0.5">{dis.location}</span>
                    </div>
                    <span className={`px-2.5 py-1 text-[8px] font-mono tracking-widest uppercase font-bold border ${
                      dis.status === 'active'
                        ? dis.severity === 'critical'
                          ? 'bg-[#E94E33]/5 text-[#E94E33] border-[#E94E33]/25'
                          : 'bg-[#FAF9F5] text-[#1A1A1A]/80 border-[#1A1A1A]/15'
                        : 'bg-[#3F5E4D]/5 text-[#3F5E4D] border-[#3F5E4D]/25'
                    }`}>
                      {dis.status === 'active' ? dis.severity : 'Mitigated'}
                    </span>
                  </div>
                  <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-sans mb-5">
                    {dis.description}
                  </p>
                </div>

                {dis.status === 'active' ? (
                  <button
                    onClick={() => {
                      onMitigateDisruption(dis.id);
                    }}
                    className="w-full text-center py-2.5 bg-[#1A1A1A] hover:bg-[#333] text-white font-mono text-[10px] uppercase tracking-wider transition-all cursor-pointer"
                  >
                    DEPLOY INTERVENTION SCHEDULING
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5 p-3 bg-[#3F5E4D]/5 border border-[#3F5E4D]/15 text-[#3F5E4D] text-[10px] font-mono rounded-none">
                    <CheckCircle className="w-4 h-4 text-[#3F5E4D]" />
                    <span className="font-semibold uppercase tracking-wider">PASSAGE SECURED. BYPASS PIPELINE ONLINE.</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Key risk stats metrics - solid black page slab */}
      <div className="lg:col-span-1 bg-[#1A1A1A] text-white p-6 shadow-md flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex items-center gap-2 border-b border-white/10 pb-4">
            <ShieldAlert className="w-4 h-4 text-[#E94E33]" />
            <h3 className="font-serif text-sm font-light tracking-wide text-white">Risk statistics</h3>
          </div>

          <div className="space-y-5 text-[11px] font-sans">
            <div className="p-4 bg-white/5 border border-white/10 space-y-1.5">
              <span className="font-mono text-[9px] text-white/40 uppercase block tracking-widest font-bold">AVERAGE PACIFIC DELAY TIME</span>
              <span className="text-2xl font-serif font-light text-white block">
                {shanghaiCongestion > 60 ? '6.4 Days' : '1.8 Days'}
              </span>
              <span className="font-mono text-[8.5px] text-white/40 leading-normal block">Real-time oceanic delays calculation</span>
            </div>

            <div className="p-4 bg-white/5 border border-white/10 space-y-2.5">
              <span className="font-mono text-[9px] text-[#E94E33] uppercase block tracking-widest font-bold">AUTONOMOUS LIMITS TRIGGER</span>
              <div className="flex justify-between text-[10px] font-mono opacity-80">
                <span>Reroute point:</span>
                <span className="text-white font-semibold">65% Congestion</span>
              </div>
              <div className="flex justify-between text-[10px] font-mono opacity-80">
                <span>Maximum Risk bound:</span>
                <span className="text-white font-semibold">$125,000 / Vessel</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick mitigation link */}
        <div className="pt-6 border-t border-white/10 mt-8">
          <div className="p-4 bg-white/5 border border-white/10 space-y-3">
            <span className="font-mono text-[9px] text-[#FAF9F5] font-bold block uppercase tracking-widest">🚀 DETOUR BYPASS TRIGGER</span>
            <p className="text-[11px] text-white/50 leading-relaxed font-sans mt-1">
              Activating regional bypass channels protects margin pipelines autonomously.
            </p>
            <button
              onClick={() => onNavigate('recommendations')}
              className="mt-3 w-full py-2.5 bg-white text-[#1A1A1A] hover:bg-white/90 font-mono font-bold text-[10px] uppercase tracking-widest transition-colors cursor-pointer"
            >
              RUN DECISION DECK
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

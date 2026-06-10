import React, { useState } from 'react';
import { Ship, Navigation, AlertTriangle, Radio, Sparkles, Plus, CheckCircle, HelpCircle } from 'lucide-react';
import WorldMap from './WorldMap';
import { DisruptionEvent } from '../types';

interface LogisticsTowerProps {
  shanghaiCongestion: number;
  suezSuezRouteActive: boolean;
  activeDisruptions: DisruptionEvent[];
  onNavigate: (tab: string) => void;
}

export default function LogisticsTower({
  shanghaiCongestion,
  suezSuezRouteActive,
  activeDisruptions,
  onNavigate,
}: LogisticsTowerProps) {
  const [selectedVessel, setSelectedVessel] = useState('CoscoShipping-Delta');

  const vesselsDetails: Record<string, {
    name: string;
    route: string;
    cargo: string;
    speed: string;
    origin: string;
    eta: string;
    fuelLevel: string;
    temperatureControlled: boolean;
  }> = {
    'CoscoShipping-Delta': {
      name: 'COSCO DELTA',
      route: suezSuezRouteActive ? 'Shanghai ➔ Suez ➔ Rotterdam' : 'Shanghai ➔ Cape of Good Hope ➔ Rotterdam',
      cargo: 'High Performance Lithium EV Batteries / Electronics',
      speed: '16.2 kts',
      origin: 'Port of Shanghai',
      eta: 'June 18, 2026',
      fuelLevel: '82%',
      temperatureControlled: true,
    },
    'EverGreen-Oasis': {
      name: 'EVER SHIELD',
      route: 'Shanghai ➔ Los Angeles Terminal',
      cargo: 'Premium Microprocessors / Smart Home Apparel',
      speed: '19.5 kts',
      origin: 'Port of Shanghai',
      eta: 'June 14, 2026',
      fuelLevel: '71%',
      temperatureControlled: false,
    },
    'Maersk-Sealand': {
      name: 'MAERSK NEPTUNE',
      route: 'Rotterdam ➔ Suez ➔ Port of Singapore',
      cargo: 'High-precision Industrial Casting Machinery Parts',
      speed: '11.4 kts',
      origin: 'Port of Rotterdam',
      eta: 'June 25, 2026',
      fuelLevel: '94%',
      temperatureControlled: false,
    }
  };

  const currentVessel = vesselsDetails[selectedVessel] || vesselsDetails['CoscoShipping-Delta'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* 3-Column main map focus */}
      <div className="lg:col-span-3 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 border-b border-[#1A1A1A]/10 pb-5">
          <div>
            <span className="text-[9px] uppercase tracking-[0.25em] font-bold opacity-40 block mb-1">Global Routing Dashboard</span>
            <h1 className="font-serif text-3xl font-light text-[#1A1A1A]">
              Logistics Control Tower.
            </h1>
            <p className="text-xs text-[#1A1A1A]/60 mt-1">
              Active ocean coordinates, container telemetry tracking, and digital routing bypass.
            </p>
          </div>
          <div className="flex items-center gap-4 text-[10px] font-mono">
            <div className="bg-white border border-[#1A1A1A]/10 px-3.5 py-1.5 rounded-none flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E94E33] inline-block animate-pulse" />
              <span className="font-bold uppercase tracking-wider">ACTIVE FEED: 3 FLEET VESSELS</span>
            </div>
          </div>
        </div>

        {/* Global World Map Container */}
        <div className="relative bg-white border border-[#1A1A1A]/10 p-4 shadow-sm">
          <WorldMap
            shanghaiCongestion={shanghaiCongestion}
            suezSuezRouteActive={suezSuezRouteActive}
            activeDisruptions={activeDisruptions}
            onVesselClick={(vId) => setSelectedVessel(vId)}
          />
          <div className="absolute bottom-6 right-6 flex items-center gap-1.5 bg-white border border-[#1A1A1A]/10 p-2 shadow-sm">
            <span className="font-mono text-[9px] text-[#1A1A1A]/50 uppercase tracking-widest font-bold mr-1">Vessel Focus:</span>
            <button
              onClick={() => setSelectedVessel('CoscoShipping-Delta')}
              className={`px-3 py-1 font-mono text-[10px] uppercase tracking-wider font-bold transition-colors ${
                selectedVessel === 'CoscoShipping-Delta' ? 'bg-[#1A1A1A] text-white' : 'bg-[#FAF9F5] text-[#1A1A1A]/60 border border-[#1A1A1A]/5 hover:bg-[#F0EEE9]'
              }`}
            >
              COSCO DELTA
            </button>
            <button
              onClick={() => setSelectedVessel('EverGreen-Oasis')}
              className={`px-3 py-1 font-mono text-[10px] uppercase tracking-wider font-bold transition-colors ${
                selectedVessel === 'EverGreen-Oasis' ? 'bg-[#1A1A1A] text-white' : 'bg-[#FAF9F5] text-[#1A1A1A]/60 border border-[#1A1A1A]/5 hover:bg-[#F0EEE9]'
              }`}
            >
              EVER SHIELD
            </button>
          </div>
        </div>

        {/* Bottom Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Selected Vessel Telemetry details card */}
          <div className="p-6 bg-white border border-[#1A1A1A]/10 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <Ship className="w-4 h-4 text-[#1A1A1A]/70" />
                  <h3 className="font-serif text-lg text-[#1A1A1A]">{currentVessel.name} TELEMETRY</h3>
                </div>
                <span className="px-2 py-0.5 border border-[#1A1A1A]/10 text-[#1A1A1A]/50 font-mono text-[8px] uppercase tracking-widest font-bold">ACTIVE TELEMETRY</span>
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-3.5 font-mono text-[11px] pt-4 border-t border-[#1A1A1A]/5">
                <div>
                  <span className="text-[#1A1A1A]/40 block text-[9px] font-bold uppercase tracking-wider">Origin Harbor:</span>
                  <span className="text-[#1A1A1A] font-semibold">{currentVessel.origin}</span>
                </div>
                <div>
                  <span className="text-[#1A1A1A]/40 block text-[9px] font-bold uppercase tracking-wider">Planned ETA:</span>
                  <span className="text-[#E94E33] font-bold">{currentVessel.eta}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-[#1A1A1A]/40 block text-[9px] font-bold uppercase tracking-wider">Continuous Routing:</span>
                  <span className="text-[#1A1A1A] font-bold truncate block">{currentVessel.route}</span>
                </div>
                <div>
                  <span className="text-[#1A1A1A]/40 block text-[9px] font-bold uppercase tracking-wider">Sailing Speed:</span>
                  <span className="text-[#1A1A1A] font-bold">{currentVessel.speed}</span>
                </div>
                <div>
                  <span className="text-[#1A1A1A]/40 block text-[9px] font-bold uppercase tracking-wider">Container Env:</span>
                  <span className={currentVessel.temperatureControlled ? 'text-[#3F5E4D] font-bold' : 'text-[#1A1A1A]/60'}>
                    {currentVessel.temperatureControlled ? '❄️ Temp Control (Opt)' : 'Dry Standard Container'}
                  </span>
                </div>
                <div className="col-span-2 pt-2 border-t border-[#1A1A1A]/5">
                  <span className="text-[#1A1A1A]/40 block text-[9px] font-bold uppercase tracking-wider">Manifest Summary:</span>
                  <span className="text-[#1A1A1A]/80 text-[10px] leading-relaxed block">{currentVessel.cargo}</span>
                </div>
              </div>
            </div>
            
            <div className="absolute top-0 left-0 h-1 w-full bg-[#1A1A1A]" />
          </div>

          {/* Carrier Performance List */}
          <div className="p-6 bg-white border border-[#1A1A1A]/10 shadow-sm">
            <h3 className="font-serif text-lg text-[#1A1A1A] mb-4">Carrier Lane Efficiency</h3>
            
            <div className="space-y-4 text-[11px] font-mono">
              <div className="p-3 bg-[#FAF9F5] border border-[#1A1A1A]/5">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-bold text-[#1A1A1A]">A.P. Moller Maersk</span>
                  <span className="text-[#3F5E4D] font-bold">96.8% SLA</span>
                </div>
                <div className="w-full bg-[#1A1A1A]/10 h-1">
                  <div className="bg-[#3F5E4D] h-full" style={{ width: '96.8%' }} />
                </div>
              </div>

              <div className="p-3 bg-[#FAF9F5] border border-[#1A1A1A]/5">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-bold text-[#1A1A1A]">COSCO Shipping Group</span>
                  <span className="text-[#1A1A1A] font-bold">92.4% SLA</span>
                </div>
                <div className="w-full bg-[#1A1A1A]/10 h-1">
                  <div className="bg-[#1A1A1A] h-full" style={{ width: '92.4%' }} />
                </div>
              </div>

              <div className="p-3 bg-[#FAF9F5] border border-[#1A1A1A]/5">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-bold text-[#1A1A1A]">Hapag-Lloyd Cargo</span>
                  <span className="text-[#3F5E4D] font-bold">94.1% SLA</span>
                </div>
                <div className="w-full bg-[#1A1A1A]/10 h-1">
                  <div className="bg-[#3F5E4D] h-full" style={{ width: '94.1%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Alert Center & AI Insights - solidarity dark page slab */}
      <div className="lg:col-span-1 bg-[#1A1A1A] text-white p-6 shadow-md flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex items-center gap-2 border-b border-white/10 pb-4">
            <Radio className="w-4 h-4 text-[#E94E33] animate-pulse" />
            <h3 className="font-serif text-sm font-light tracking-wide text-white">Incident Deck</h3>
          </div>

          <div className="space-y-4">
            {/* Active alert 1 */}
            <div className="p-4 bg-white/5 border border-white/10 flex gap-2">
              <AlertTriangle className="w-4 h-4 text-[#E94E33] shrink-0 mt-0.5" />
              <div className="flex flex-col text-[10px] font-mono">
                <span className="text-white font-bold uppercase tracking-wider">SHANGHAI PORT BACKLOG</span>
                <span className="text-[#E94E33] font-bold mt-0.5">Dwell Index: 72% (Critical)</span>
                <span className="text-white/50 text-[9px] mt-1.5 leading-relaxed">Feeder delays currently average 6.4 days at Yangtze delta ports.</span>
              </div>
            </div>

            {/* Active alert 2 */}
            <div className={`p-4 bg-white/5 border border-white/10 flex gap-2`}>
              <AlertTriangle className={`w-4 h-4 shrink-0 mt-0.5 ${suezSuezRouteActive ? 'text-[#9C6644]' : 'text-[#3F5E4D]'}`} />
              <div className="flex flex-col text-[10px] font-mono">
                <span className="text-white font-bold uppercase tracking-wider">SUEZ SHIPPING INTEGRITY</span>
                <span className={`font-bold mt-0.5 ${suezSuezRouteActive ? 'text-[#9C6644]' : 'text-[#3F5E4D]'}`}>
                  {suezSuezRouteActive ? 'Passage Hazard Active' : 'Detoured (Cape of Good Hope)'}
                </span>
                <span className="text-white/50 text-[9px] mt-1.5 leading-relaxed">
                  {suezSuezRouteActive 
                    ? 'Ocean insurers require additional passage authorization premiums.' 
                    : 'Passage secure. Alternative route bypass is holding safely.'}
                </span>
              </div>
            </div>

            {/* Alert 3 */}
            <div className="p-4 bg-white/5 border border-white/5 flex gap-2">
              <Radio className="w-4 h-4 text-white/40 shrink-0 mt-0.5" />
              <div className="flex flex-col text-[10px] font-mono">
                <span className="text-white/70 font-semibold uppercase tracking-wider">PANAMA CANAL LIMIT</span>
                <span className="text-white/40 mt-0.5">Passage: Normal flow</span>
                <span className="text-white/40 text-[9px] mt-1 leading-relaxed">Locks operating with steady 32 ship transitions daily.</span>
              </div>
            </div>
          </div>
        </div>

        {/* AI Control Room link */}
        <div className="pt-6 border-t border-white/10 mt-8">
          <div className="p-4 bg-white/5 border border-white/10 space-y-3.5">
            <span className="font-mono text-[9px] text-white font-bold uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-white animate-pulse" /> CO-PILOT ANALYSIS
            </span>
            <p className="text-[10px] text-white/70 leading-relaxed font-sans">
              To resolve the COSCO DELTA's port congestion hazard automatically, enter the AI Advisor Workspace and deploy alternative route models.
            </p>
            <button
              onClick={() => onNavigate('copilot')}
              className="w-full text-center py-2.5 bg-white text-[#1A1A1A] hover:bg-white/90 font-mono font-bold text-[9px] uppercase tracking-wider transition-colors cursor-pointer"
            >
              Consult Co-Pilot Chat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

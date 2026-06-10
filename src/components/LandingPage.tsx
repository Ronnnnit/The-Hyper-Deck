import React from 'react';
import { Compass, Ship, Brain, ShieldAlert, Cpu, Activity, ArrowRight, Layers, LayoutDashboard, Database } from 'lucide-react';
import WorldMap from './WorldMap';
import { DisruptionEvent } from '../types';

interface LandingPageProps {
  onEnterApp: (tab: string) => void;
  activeDisruptions: DisruptionEvent[];
  shanghaiCongestion: number;
  suezSuezRouteActive: boolean;
}

export default function LandingPage({
  onEnterApp,
  activeDisruptions,
  shanghaiCongestion,
  suezSuezRouteActive,
}: LandingPageProps) {
  return (
    <div className="relative min-h-screen bg-[#F9F8F6] text-[#1A1A1A] font-sans overflow-hidden">
      {/* Editorial Decorative Background */}
      <div className="absolute top-24 left-12 text-[120px] font-serif leading-[0.8] tracking-tighter opacity-[0.03] select-none pointer-events-none uppercase">
        ARCHIVAL.04
      </div>

      {/* Hero Section */}
      <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-16 z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#1A1A1A]/20 bg-white/40 backdrop-blur-sm rounded-full mb-8">
          <Activity className="w-3.5 h-3.5 text-[#E94E33] animate-pulse" />
          <span className="font-mono text-[9px] text-[#1A1A1A]/60 uppercase tracking-[0.2em] font-bold">SOVEREIGN SUPPLY CHAINS v3.4 ACTIVE</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8">
            <h1 className="font-serif text-[56px] md:text-[80px] font-light leading-[0.95] tracking-tight text-[#1A1A1A] mb-2">
              Defining the <br />
              <span className="italic ml-12 md:ml-24 text-[#E94E33]">Modern Flow.</span>
            </h1>
            <p className="font-serif text-2xl italic font-light text-[#1A1A1A]/75 mt-4">
              AI-driven sovereign digital twin & control tower.
            </p>
          </div>
          <div className="lg:col-span-4 lg:border-l lg:border-[#1A1A1A]/10 lg:pl-8 pb-3">
            <p className="text-sm leading-relaxed text-[#1A1A1A]/70 font-sans">
              SupplyMind mapping, simulating, and optimizing complex global bulk pipelines in real time. We explore reductive geometric routing to bypass maritime challenges autonomously.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => onEnterApp('executive')}
                className="px-6 py-3 bg-[#1A1A1A] text-white text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-[#333] transition-colors cursor-pointer"
              >
                Enter Workspace
              </button>
              <button
                onClick={() => onEnterApp('copilot')}
                className="px-6 py-3 border border-[#1A1A1A] text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-[#F0EEE9] text-[#1A1A1A] transition-colors cursor-pointer"
              >
                Advisor Chat
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Global Digital Twin Section */}
      <div className="max-w-7xl mx-auto px-6 mb-24 z-10 relative">
        <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-40">Interactive Maritime Coordinates</span>
          </div>
          <span className="font-mono text-[9px] text-[#1A1A1A]/50 bg-white/50 border border-[#1A1A1A]/5 px-2 py-0.5 rounded">REALTIME DATA ENGINE</span>
        </div>
        <div className="bg-white p-6 border border-[#1A1A1A]/10 shadow-sm rounded-none">
          <WorldMap
            shanghaiCongestion={shanghaiCongestion}
            suezSuezRouteActive={suezSuezRouteActive}
            activeDisruptions={activeDisruptions}
          />
        </div>
      </div>

      {/* Bento Grid Capabilities */}
      <div className="max-w-7xl mx-auto px-6 mb-24 z-10 relative">
        <div className="flex items-baseline justify-between border-b border-[#1A1A1A]/10 pb-4 mb-10">
          <h2 className="font-serif text-3xl font-light text-[#1A1A1A]">Capabilities Portfolio</h2>
          <p className="font-mono text-[9px] text-[#1A1A1A]/40 uppercase tracking-widest">Selected Core Modules</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="p-8 bg-white border border-[#1A1A1A]/10 flex flex-col justify-between group transition-colors hover:bg-[#F5F3EC]">
            <div>
              <div className="flex justify-between items-center mb-8">
                <span className="text-[10px] uppercase tracking-[0.2em] opacity-40">Module.01</span>
                <span className="text-[10px] font-mono opacity-50">EVP LEVEL</span>
              </div>
              <h3 className="font-serif text-2xl font-light text-[#1A1A1A] mb-4">Executive Room</h3>
              <p className="text-xs text-[#1A1A1A]/70 leading-relaxed mb-6 font-sans">
                Consolidated operational intelligence. High-fidelity overview of supply chain wellness, active disruptions logs, and cost saving margins designed for leadership.
              </p>
            </div>
            <button
              onClick={() => onEnterApp('executive')}
              className="group-hover:text-[#E94E33] font-mono text-[10px] uppercase tracking-widest opacity-80 hover:opacity-100 flex items-center gap-1.5 transition-all self-start cursor-pointer border-b border-[#1A1A1A]/20 pb-0.5"
            >
              <span>Launch Boardroom</span> <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Card 2 */}
          <div className="p-8 bg-white border border-[#1A1A1A]/10 flex flex-col justify-between group transition-colors hover:bg-[#F5F3EC]">
            <div>
              <div className="flex justify-between items-center mb-8">
                <span className="text-[10px] uppercase tracking-[0.2em] opacity-40">Module.02</span>
                <span className="text-[10px] font-mono opacity-50">PREDICTIVE</span>
              </div>
              <h3 className="font-serif text-2xl font-light text-[#1A1A1A] mb-4">AI Demand Engine</h3>
              <p className="text-xs text-[#1A1A1A]/70 leading-relaxed mb-6 font-sans">
                Harness predictive demand modeling or Gemini-driven forecast parameters. Simulate promotion campaigns and optimize warehouse safety buffers accurately.
              </p>
            </div>
            <button
              onClick={() => onEnterApp('forecast')}
              className="group-hover:text-[#E94E33] font-mono text-[10px] uppercase tracking-widest opacity-80 hover:opacity-100 flex items-center gap-1.5 transition-all self-start cursor-pointer border-b border-[#1A1A1A]/20 pb-0.5"
            >
              <span>Predict Future</span> <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Card 3 */}
          <div className="p-8 bg-white border border-[#1A1A1A]/10 flex flex-col justify-between group transition-colors hover:bg-[#F5F3EC]">
            <div>
              <div className="flex justify-between items-center mb-8">
                <span className="text-[10px] uppercase tracking-[0.2em] opacity-40">Module.03</span>
                <span className="text-[10px] font-mono opacity-50">MITIGATION</span>
              </div>
              <h3 className="font-serif text-2xl font-light text-[#1A1A1A] mb-4">Risk Center</h3>
              <p className="text-xs text-[#1A1A1A]/70 leading-relaxed mb-6 font-sans">
                Real-time tracking of canal status, shipping container dwell times, backups, or maritime hazards. Deploy bypass recommendations to secure transit lanes.
              </p>
            </div>
            <button
              onClick={() => onEnterApp('risk')}
              className="group-hover:text-[#E94E33] font-mono text-[10px] uppercase tracking-widest opacity-80 hover:opacity-100 flex items-center gap-1.5 transition-all self-start cursor-pointer border-b border-[#1A1A1A]/20 pb-0.5"
            >
              <span>Control Risk</span> <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Trust Signatures */}
      <div className="border-t border-[#1A1A1A]/10 bg-white/40 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#1A1A1A]/40 mb-8 font-bold">
            PATRONAGE — TRUSTED BY GLOBAL OCEAN CARRIER ALLIANCES
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60 select-none text-xs md:text-sm font-serif">
            <span className="font-bold tracking-wider">AP-MOLLER MAERSK</span>
            <span className="font-mono font-bold tracking-wider">COSCO GROUP</span>
            <span className="font-extrabold tracking-wider">HAPAG-LLOYD</span>
            <span className="font-mono tracking-wider">DHL EXPRESS</span>
            <span className="font-sans font-semibold tracking-wide">FEDEX CORP</span>
          </div>
        </div>
      </div>

      {/* Bottom Sticky CTA bar */}
      <div className="border-t border-[#1A1A1A]/10 bg-white/20 py-6 text-center">
        <span className="text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/40 font-semibold">
          SECURE LOGISTICS ENCRYPTED ENVIRONMENT ● PORT 3000 ● LICENSE REQA-4019
        </span>
      </div>
    </div>
  );
}

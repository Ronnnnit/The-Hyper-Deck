import React from 'react';
import { TrendingUp, AlertTriangle, Ship, Package, DollarSign, ArrowRight, Brain, CheckCircle } from 'lucide-react';
import { DisruptionEvent, ExecutedAction } from '../types';

interface ExecOverviewProps {
  shanghaiCongestion: number;
  suezSuezRouteActive: boolean;
  activeDisruptions: DisruptionEvent[];
  executedActions: ExecutedAction[];
  onNavigate: (tab: string) => void;
}

export default function ExecOverview({
  shanghaiCongestion,
  suezSuezRouteActive,
  activeDisruptions,
  executedActions,
  onNavigate,
}: ExecOverviewProps) {
  const healthOffset = Math.max(0, (shanghaiCongestion - 20) / 2);
  const supplyHealthRate = suezSuezRouteActive
    ? Math.round(91 - healthOffset)
    : Math.round(95 - (healthOffset / 2.5)); // Rerouting makes Suez safe!

  const totalActiveDisruptions = activeDisruptions.filter((d) => d.status === 'active').length;

  return (
    <div className="space-y-6">
      {/* Top Welcome Title Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-[#1A1A1A]/10 pb-5">
        <div>
          <span className="text-[9px] uppercase tracking-[0.25em] font-bold opacity-40 block mb-1">EVP Command Platform</span>
          <h1 className="font-serif text-3xl font-light text-[#1A1A1A]">
            Executive Command Deck.
          </h1>
          <p className="text-xs text-[#1A1A1A]/60 mt-1">Consolidated organizational intelligence and global supply chain health indicators.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-[#E94E33] animate-pulse" />
          <span className="font-mono text-[9px] text-[#1A1A1A]/60 bg-[#1A1A1A]/5 border border-[#1A1A1A]/10 px-2.5 py-1 rounded font-bold uppercase tracking-widest">
            OPERATIONAL ENGINE ON
          </span>
        </div>
      </div>

      {/* KPI Cards Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Health rate */}
        <div className="p-5 bg-white border border-[#1A1A1A]/10 shadow-sm flex items-center justify-between">
          <div>
            <span className="font-mono text-[9px] text-[#1A1A1A]/50 uppercase tracking-widest block font-bold">Supply Health Indicator</span>
            <span className="text-3xl font-serif font-light text-[#1A1A1A] block mt-1.5">{supplyHealthRate}%</span>
            <span className="text-[10px] font-mono text-[#3F5E4D] flex items-center gap-1 mt-1 font-semibold">
              ● Optimum Condition
            </span>
          </div>
          <div className="p-2.5 bg-[#F9F8F6] border border-[#1A1A1A]/10">
            <Activity className="w-4 h-4 text-[#1A1A1A]/70" />
          </div>
        </div>

        {/* Card 2: Active Risks */}
        <div className="p-5 bg-white border border-[#1A1A1A]/10 shadow-sm flex items-center justify-between cursor-pointer hover:bg-[#F5F3EC] transition-colors" onClick={() => onNavigate('risk')}>
          <div>
            <span className="font-mono text-[9px] text-[#1A1A1A]/50 uppercase tracking-widest block font-bold">Risk Monitor Alerts</span>
            <span className="text-3xl font-serif font-light text-[#1A1A1A] block mt-1.5">
              {totalActiveDisruptions} Active
            </span>
            <span className={`text-[10px] font-mono flex items-center gap-1 mt-1 font-semibold ${totalActiveDisruptions > 0 ? 'text-[#9C6644] animate-pulse' : 'text-[#1A1A1A]/40'}`}>
              ⚠️ {totalActiveDisruptions > 0 ? 'Urgent attention' : 'Systems nominal'}
            </span>
          </div>
          <div className={`p-2.5 border ${totalActiveDisruptions > 0 ? 'bg-[#9C6644]/5 border-[#9C6644]/20' : 'bg-[#F9F8F6] border-[#1A1A1A]/10'}`}>
            <AlertTriangle className={`w-4 h-4 ${totalActiveDisruptions > 0 ? 'text-[#9C6644]' : 'text-[#1A1A1A]/60'}`} />
          </div>
        </div>

        {/* Card 3: Active Shipments */}
        <div className="p-5 bg-white border border-[#1A1A1A]/10 shadow-sm flex items-center justify-between cursor-pointer hover:bg-[#F5F3EC] transition-colors" onClick={() => onNavigate('logistics')}>
          <div>
            <span className="font-mono text-[9px] text-[#1A1A1A]/50 uppercase tracking-widest block font-bold">Active Fleet Vessels</span>
            <span className="text-3xl font-serif font-light text-[#1A1A1A] block mt-1.5">3 Active</span>
            <span className="text-[10px] font-mono text-[#1A1A1A]/70 flex items-center gap-1 mt-1">
              ⚓ Live twin correlated
            </span>
          </div>
          <div className="p-2.5 bg-[#F9F8F6] border border-[#1A1A1A]/10">
            <Ship className="w-4 h-4 text-[#1A1A1A]/70" />
          </div>
        </div>

        {/* Card 4: Safety Stock Value */}
        <div className="p-5 bg-white border border-[#1A1A1A]/10 shadow-sm flex items-center justify-between">
          <div>
            <span className="font-mono text-[9px] text-[#1A1A1A]/50 uppercase tracking-widest block font-bold">Total Pipeline Value</span>
            <span className="text-3xl font-serif font-light text-[#1A1A1A] block mt-1.5">$42.8M</span>
            <span className="text-[10px] font-mono text-[#3F5E4D] flex items-center gap-1 mt-1 font-semibold">
              ⚡ Safe buffers active
            </span>
          </div>
          <div className="p-2.5 bg-[#F9F8F6] border border-[#1A1A1A]/10">
            <DollarSign className="w-4 h-4 text-[#1A1A1A]/70" />
          </div>
        </div>
      </div>

      {/* Main Grid: Left Side charts/tables, Right Side AI Copilot Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Column 1 & 2: Main Dashboard Components */}
        <div className="lg:col-span-2 space-y-6">
          {/* Executive forecast timeline card */}
          <div className="p-6 bg-white border border-[#1A1A1A]/10 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h3 className="font-serif text-lg text-[#1A1A1A]">Demand vs Supplied Trends</h3>
                <p className="text-[10px] text-[#1A1A1A]/50 font-mono">Simulated 6-Month rolling projection forecast</p>
              </div>
              <div className="flex gap-4 items-center">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-[#1A1A1A] inline-block" />
                  <span className="font-mono text-[9px] text-[#1A1A1A]/60">Predicted Demand</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-[#E94E33] inline-block" />
                  <span className="font-mono text-[9px] text-[#1A1A1A]/60">Supplied Volume</span>
                </div>
              </div>
            </div>

            {/* Custom SVG Line Chart styled like an architect's blueprint */}
            <div className="relative aspect-[4/1.5] w-full bg-[#FAF9F5] border border-[#1A1A1A]/10 p-4">
              <svg className="w-full h-full" viewBox="0 0 500 150">
                {/* Horizontal Guide Lines */}
                <line x1="20" y1="30" x2="480" y2="30" stroke="#1A1A1A" strokeOpacity="0.08" />
                <line x1="20" y1="75" x2="480" y2="75" stroke="#1A1A1A" strokeOpacity="0.08" />
                <line x1="20" y1="120" x2="480" y2="120" stroke="#1A1A1A" strokeOpacity="0.08" />

                {/* X Axis Labels */}
                <text x="25" y="140" className="font-mono text-[9px] fill-[#1A1A1A]/40 font-bold">JAN</text>
                <text x="115" y="140" className="font-mono text-[9px] fill-[#1A1A1A]/40 font-bold">FEB</text>
                <text x="205" y="140" className="font-mono text-[9px] fill-[#1A1A1A]/40 font-bold">MAR</text>
                <text x="295" y="140" className="font-mono text-[9px] fill-[#1A1A1A]/40 font-bold">APR</text>
                <text x="385" y="140" className="font-mono text-[9px] fill-[#1A1A1A]/40 font-bold">MAY</text>
                <text x="470" y="140" className="font-mono text-[9px] fill-[#1A1A1A]/40 font-bold">JUN</text>

                {/* Line 1: Demand (Solid Dark Charcoal) */}
                <path d="M 30,110 L 120,105 L 210,95 L 300,75 L 390,60 L 470,45" fill="none" stroke="#1A1A1A" strokeWidth="2" />
                
                {/* Line 2: Supplied Volume (Terracotta Red of the Editorial Look) */}
                <path d="M 30,115 L 120,110 L 210,85 L 300,68 L 390,82 L 470,48" fill="none" stroke="#E94E33" strokeWidth="2" strokeDasharray="3 2" />

                {/* Intersecting data point nodes */}
                <circle cx="300" cy="75" r="4.5" fill="#1A1A1A" stroke="#F9F8F6" strokeWidth="1.5" />
                <circle cx="300" cy="68" r="4.5" fill="#E94E33" stroke="#F9F8F6" strokeWidth="1.5" />
              </svg>
            </div>
            <div className="flex justify-between items-center text-[10px] font-mono text-[#1A1A1A]/60 mt-3 bg-[#F5F3EC] p-3 border border-[#1A1A1A]/5">
              <span>Forecast Accuracy Index: <strong className="text-[#1A1A1A] font-bold">96.8% (Optimal)</strong></span>
              <span>Lead-time Buffer: <strong className="text-[#3F5E4D] font-bold">14 Days</strong></span>
            </div>
          </div>

          {/* Supplier Performance Table */}
          <div className="p-6 bg-white border border-[#1A1A1A]/10 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-serif text-lg text-[#1A1A1A]">Supplier Performance Analytics</h3>
              <span className="font-mono text-[9px] text-[#1A1A1A]/40 font-bold uppercase">AUDITED JOURNAL</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[11px] font-mono">
                <thead>
                  <tr className="border-b border-[#1A1A1A]/15 text-[#1A1A1A]/40 uppercase tracking-widest text-[9px] font-bold">
                    <th className="py-2.5 font-bold">Partner Vendor</th>
                    <th className="py-2.5 font-bold">Fulfill Rate</th>
                    <th className="py-2.5 font-bold">Quality Yield</th>
                    <th className="py-2.5 font-bold">Risk Factor</th>
                    <th className="py-2.5 text-right font-bold">Lead SLA Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A1A1A]/5">
                  <tr className="hover:bg-[#F9F8F6] transition-colors">
                    <td className="py-3 font-sans font-medium text-[#1A1A1A]">TSMC Precision Foundry</td>
                    <td className="py-3 text-[#1A1A1A]/80">98.2%</td>
                    <td className="py-3 text-[#1A1A1A]/80">99.8%</td>
                    <td className="py-3"><span className="text-[#3F5E4D] font-semibold">● Low</span></td>
                    <td className="py-3 text-right text-[#3F5E4D] font-bold">✓ On Time</td>
                  </tr>
                  <tr className="hover:bg-[#F9F8F6] transition-colors">
                    <td className="py-3 font-sans font-medium text-[#1A1A1A]">Samsung SDI Global</td>
                    <td className="py-3 text-[#1A1A1A]/80">95.4%</td>
                    <td className="py-3 text-[#1A1A1A]/80">98.5%</td>
                    <td className="py-3"><span className="text-[#3F5E4D] font-semibold">● Low</span></td>
                    <td className="py-3 text-right text-[#3F5E4D] font-bold">✓ On Time</td>
                  </tr>
                  <tr className="hover:bg-[#F9F8F6] transition-colors">
                    <td className="py-3 font-sans font-medium text-[#1A1A1A]">Guangdong Electronics Hub</td>
                    <td className="py-3 text-[#1A1A1A]/80">81.1%</td>
                    <td className="py-3 text-[#1A1A1A]/80">97.2%</td>
                    <td className="py-3">
                      <span className={shanghaiCongestion > 55 ? 'text-[#A30000] font-bold' : 'text-[#9C6644] font-semibold'}>
                        ● {shanghaiCongestion > 55 ? 'Critical (Port)' : 'Elevated'}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <span className={shanghaiCongestion > 55 ? 'text-[#A30000] font-bold animate-pulse' : 'text-[#1A1A1A]/70'}>
                        ⚠️ {shanghaiCongestion > 55 ? '+8d Delay' : 'On Guard'}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Side Column: AI Copilot Insights card - styled as the strong dark vertical segment */}
        <div className="space-y-6">
          <div className="p-6 bg-[#1A1A1A] text-white flex flex-col h-full grow shadow-md">
            <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
              <div className="w-8 h-8 bg-white/10 flex items-center justify-center border border-white/20">
                <Brain className="w-4 h-4 text-white animate-pulse" />
              </div>
              <div>
                <h3 className="font-serif text-sm font-light text-white tracking-wide">AI Co-Operator</h3>
                <span className="font-mono text-[8px] text-white/40 tracking-[0.2em] block uppercase font-bold">RECOMMENDATION FEED</span>
              </div>
            </div>

            {/* AI Insights narrative highlights */}
            <div className="space-y-4 flex-1">
              <div className="border border-white/10 bg-white/5 p-4 text-[11px] font-sans text-white/90 relative">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-mono text-[9px] text-[#E94E33] font-bold tracking-widest uppercase">CRITICAL BOTTLENECK</span>
                  <span className="font-mono text-[8px] opacity-40">12m ago</span>
                </div>
                <p className="leading-relaxed opacity-80">
                  Shanghai port congestion is at <strong className="text-white">{shanghaiCongestion}%</strong>. 
                  Shipment <span className="font-mono bg-white/10 text-white px-1 py-0.5">COSCO DELTA</span> 
                  experiences risk of lead-time inflation. Alternate routing is recommended.
                </p>
                <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/10">
                  <button
                    onClick={() => onNavigate('copilot')}
                    className="font-mono text-[9px] text-white text-left uppercase tracking-wider font-bold hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Request AI Mitigation Analysis</span> <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <div className="border border-white/10 bg-white/5 p-4 text-[11px] font-sans text-white/90">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-mono text-[9px] text-[#3F5E4D] font-bold tracking-widest uppercase">OPPORTUNISTIC MARGIN</span>
                  <span className="font-mono text-[8px] opacity-40">1h ago</span>
                </div>
                <p className="leading-relaxed opacity-80">
                  Suez bypass rerouting executed. Transition to <strong className="text-white">Cape of Good Hope</strong> has neutralized direct maritime hazard value, guaranteeing steady arrivals with improved risk limits.
                </p>
              </div>

              {/* Executed mitigations summary feed */}
              <div className="border-t border-white/10 pt-4">
                <span className="font-mono text-[8px] opacity-40 block uppercase mb-3 tracking-widest font-bold">Recently Executed Operations</span>
                <div className="space-y-2">
                  {executedActions.length === 0 ? (
                    <div className="p-3 text-center bg-white/5 border border-white/10">
                      <span className="text-[10px] font-mono opacity-40 leading-relaxed block">No mitigation commands fired yet. Click recommendations to take action.</span>
                    </div>
                  ) : (
                    executedActions.slice(0, 2).map((act) => (
                      <div key={act.id} className="flex justify-between items-center p-3 bg-white/5 border border-white/10">
                        <div className="flex flex-col">
                          <span className="text-[10px] font-medium text-white">{act.action}</span>
                          <span className="text-[8px] font-mono text-[#3F5E4D] font-bold">{act.impact}</span>
                        </div>
                        <CheckCircle className="w-4 h-4 text-[#3F5E4D]" />
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Quick Action links */}
            <button
              onClick={() => onNavigate('recommendations')}
              className="mt-6 w-full py-3 bg-white text-[#1A1A1A] hover:bg-white/90 text-center font-mono font-bold text-[10px] uppercase tracking-[0.15em] transition-colors cursor-pointer"
            >
              Examine Recommendations ({executedActions.length === 0 ? '2 Available' : '0 Pending'})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Inline fallback for the activity indicator
function Activity({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M14 12a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  );
}

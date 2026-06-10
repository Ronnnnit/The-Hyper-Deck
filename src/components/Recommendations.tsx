import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, DollarSign, CheckCircle, Navigation } from 'lucide-react';
import { ExecutedAction } from '../types';

interface RecommendationsProps {
  shanghaiCongestion: number;
  suezSuezRouteActive: boolean;
  executedActions: ExecutedAction[];
  onExecuteRecommendation: (actionName: string, cost: string, impact: string) => void;
}

export default function Recommendations({
  shanghaiCongestion,
  suezSuezRouteActive,
  executedActions,
  onExecuteRecommendation,
}: RecommendationsProps) {
  // Available recommendations block based on current simulated parameters!
  const recommendationsList = [
    {
      id: 'rec-1',
      title: 'Redirect LCL cargo from Shanghai to Ningbo harbor',
      impact: 'Avoids +8.2 day ocean queue',
      cost: '$4,200 total administrative fee',
      savings: '$28,400 potential delay loss saved',
      activeCondition: shanghaiCongestion > 50,
      alreadyExecuted: executedActions.some((a) => a.action.includes('Ningbo')),
    },
    {
      id: 'rec-2',
      title: 'Initiate inter-region inventory stock swap',
      impact: 'Supports Rotterdam warehouse safety boundary',
      cost: '$12,500 inter-depot rail transport',
      savings: '$45,000 stock-out penalty saved',
      activeCondition: true,
      alreadyExecuted: executedActions.some((a) => a.action.includes('Inter-region')),
    }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* 3-Column main actions view */}
      <div className="lg:col-span-3 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 border-b border-[#1A1A1A]/10 pb-5">
          <div>
            <span className="text-[9px] uppercase tracking-[0.25em] font-bold opacity-40 block mb-1">Agentic Safe Routing</span>
            <h1 className="font-serif text-3xl font-light text-[#1A1A1A]">
              Mitigations Deck.
            </h1>
            <p className="text-xs text-[#1A1A1A]/60 mt-1">
              Autonomous model recommendations to optimize cost margins and bypass global maritime congestion.
            </p>
          </div>
          <span className="font-mono text-[9px] text-[#1A1A1A]/65 bg-[#FAF9F5] border border-[#1A1A1A]/10 px-3 py-1 font-bold">
            AGENTIC MARGIN SEARCHER ACTIVE
          </span>
        </div>

        {/* Dynamic Potential savings box */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 bg-white border border-[#1A1A1A]/10 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div>
              <span className="font-mono text-[9px] text-[#1A1A1A]/40 block uppercase tracking-wider font-bold">POTENTIAL MONTHLY SAVINGS</span>
              <span className="text-2xl font-serif font-light text-[#1A1A1A] block mt-1.5">$132,400</span>
            </div>
            <span className="text-[10px] font-mono text-[#3F5E4D] mt-4 block font-semibold">⚡ Optimized safety index</span>
            <div className="absolute top-0 right-0 h-full w-1 bg-[#3F5E4D]" />
          </div>

          <div className="p-5 bg-white border border-[#1A1A1A]/10 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div>
              <span className="font-mono text-[9px] text-[#1A1A1A]/40 block uppercase tracking-wider font-bold">ACTIVE MITIGATIONS FITTED</span>
              <span className="text-2xl font-serif font-light text-[#1A1A1A] block mt-1.5">
                {executedActions.length} Executed
              </span>
            </div>
            <span className="text-[10px] font-mono text-[#1A1A1A]/55 mt-4 block">Simulation tracking active</span>
            <div className="absolute top-0 right-0 h-full w-1 bg-[#1A1A1A]" />
          </div>

          <div className="p-5 bg-white border border-[#1A1A1A]/10 shadow-sm flex flex-col justify-between">
            <div>
              <span className="font-mono text-[9px] text-[#1A1A1A]/40 block uppercase tracking-wider font-bold">AUTONOMOUS GAINS RATE</span>
              <span className="text-2xl font-serif font-light text-[#1A1A1A] block mt-1.5">94.8%</span>
            </div>
            <span className="text-[10px] font-mono text-[#3F5E4D] mt-4 block font-semibold">Validation certified</span>
          </div>
        </div>

        {/* List of actionable recommendation cards */}
        <div className="space-y-4">
          <h3 className="font-serif text-lg text-[#1A1A1A]">
            Actionable Optimization Strategies
          </h3>

          <div className="space-y-4">
            {recommendationsList.map((rec) => (
              <div
                key={rec.id}
                className={`p-6 bg-white border border-[#1A1A1A]/10 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:bg-[#FAF9F5] transition-colors rounded-none ${
                  rec.alreadyExecuted ? 'opacity-50' : ''
                }`}
              >
                <div className="space-y-2.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3F5E4D] animate-pulse" />
                    <span className="font-mono text-[9px] text-[#3F5E4D] font-bold uppercase tracking-widest">
                      RECOMMENDED ALIGNMENT
                    </span>
                  </div>
                  <h4 className="font-serif text-xl font-light text-[#1A1A1A]">{rec.title}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-1.5 gap-x-4 text-[11px] font-mono pt-3 text-[#1A1A1A]/60 border-t border-[#1A1A1A]/5">
                    <div>
                      <span className="text-[#1A1A1A]/40 font-bold block uppercase text-[8px] tracking-wider mb-0.5">Logistics Impact:</span>
                      <span className="text-[#1A1A1A] font-semibold">{rec.impact}</span>
                    </div>
                    <div>
                      <span className="text-[#1A1A1A]/40 font-bold block uppercase text-[8px] tracking-wider mb-0.5">Operation Cost:</span>
                      <span className="text-[#1A1A1A] font-semibold">{rec.cost}</span>
                    </div>
                    <div>
                      <span className="text-[#3F5E4D] font-bold block uppercase text-[8px] tracking-wider mb-0.5">Margin saved rate:</span>
                      <span className="text-[#3F5E4D] font-black">{rec.savings}</span>
                    </div>
                  </div>
                </div>

                {!rec.alreadyExecuted ? (
                  <button
                    onClick={() => {
                      onExecuteRecommendation(rec.title, rec.cost, rec.impact);
                      alert("Mitigation strategy sent to the digital twin control grid. View history below!");
                    }}
                    className="w-full md:w-auto px-6 py-3 bg-[#1A1A1A] hover:bg-[#333] text-white font-mono font-bold text-[9px] uppercase tracking-widest transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <span>Execute Mitigation</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </button>
                ) : (
                  <div className="p-2 border border-[#3F5E4D]/20 bg-[#3F5E4D]/5 flex items-center gap-1.5 text-[9px] uppercase tracking-widest font-mono text-[#3F5E4D] font-semibold">
                    <CheckCircle className="w-4 h-4 text-[#3F5E4D]" />
                    <span>Mitigation Active</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Recently Executions History ledger */}
        <div className="p-6 bg-white border border-[#1A1A1A]/10 shadow-sm">
          <div className="flex justify-between items-center mb-4 border-b border-[#1A1A1A]/5 pb-3">
            <h3 className="font-serif text-lg text-[#1A1A1A]">
              Execution History Ledger
            </h3>
            <span className="font-mono text-[9px] text-[#1A1A1A]/40 font-bold">AUDITED ARCHIVE RECORD</span>
          </div>

          <div className="overflow-x-auto text-[11px] font-mono">
            {executedActions.length === 0 ? (
              <div className="p-8 text-center bg-[#FAF9F5] border border-[#1A1A1A]/5 text-[#1A1A1A]/40">
                No mitigation actions fired in this shift yet. Execute cards above to update the digital twin state.
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#1A1A1A]/10 text-[#1A1A1A]/40 uppercase tracking-widest text-[9px] font-bold">
                    <th className="py-2.5">Timestamp</th>
                    <th className="py-2.5">Mitigation Action Name</th>
                    <th className="py-2.5">Financial Cost</th>
                    <th className="py-2.5">Calculated Impact</th>
                    <th className="py-2.5 text-right font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A1A1A]/5">
                  {executedActions.map((act) => (
                    <tr key={act.id} className="hover:bg-[#FAF9F5] transition-colors">
                      <td className="py-3 text-[#1A1A1A]/50">{act.time}</td>
                      <td className="py-3 font-sans font-medium text-[#1A1A1A]">{act.action}</td>
                      <td className="py-3 text-[#1A1A1A]/70">{act.cost}</td>
                      <td className="py-3 text-[#3F5E4D] font-semibold">{act.impact}</td>
                      <td className="py-3 text-right flex items-center justify-end gap-1.5 text-[#3F5E4D] font-bold">
                        <CheckCircle className="w-3.5 h-3.5" /> Synchronized
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {/* Right Column: Optimization controls / Agent state card - solid dark page slab */}
      <div className="lg:col-span-1 bg-[#1A1A1A] text-white p-6 shadow-md flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex items-center gap-2 border-b border-white/10 pb-4">
            <Sparkles className="w-4 h-4 text-[#3F5E4D] animate-pulse" />
            <h3 className="font-serif text-sm font-light tracking-wide text-white">Agent Status</h3>
          </div>

          {/* Core summary statistics */}
          <div className="space-y-5 text-[11px] font-sans">
            <div className="p-4 bg-white/5 border border-white/10 space-y-2">
              <span className="font-mono text-[9px] text-white/40 block uppercase tracking-widest font-bold">SOVEREIGN HEALTH RATE</span>
              <div className="flex justify-between items-baseline mb-1">
                <span className="text-2xl font-serif font-light text-white">96.8%</span>
                <span className="text-[#3F5E4D] font-mono text-[9px] font-bold">OPTIMUM RATE</span>
              </div>
              <div className="w-full bg-white/15 h-1">
                <div className="bg-[#3F5E4D] h-full" style={{ width: '96.8%' }} />
              </div>
            </div>

            <div className="p-4 bg-white/5 border border-white/5 space-y-2 text-[10.5px] font-mono leading-relaxed text-white/60">
              <span className="text-[#FAF9F5]/40 font-bold block uppercase tracking-widest font-bold text-[9px]">MODEL GUARD POLICIES</span>
              <p className="leading-relaxed font-sans text-xs">
                The agent scans alternate ocean rates, warehouse stock-out safety points, and bunker oil metrics in continuous cycles to capture margin values.
              </p>
            </div>
          </div>
        </div>

        {/* Quick action details */}
        <div className="pt-6 border-t border-white/10 mt-8">
          <div className="p-3 bg-white/5 border border-white/10 text-[9px] font-mono tracking-widest text-center flex items-center justify-center gap-1.5 text-white/50 font-bold">
            <ShieldCheck className="w-4 h-4" /> SECURE BLOCKCHAIN LEDGER V2
          </div>
        </div>
      </div>
    </div>
  );
}

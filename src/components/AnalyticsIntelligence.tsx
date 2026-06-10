import React, { useState } from 'react';
import { BarChart3, FileText, Send, Sparkles, HelpCircle, Layers, RefreshCw } from 'lucide-react';
import SankeyDiagram from './SankeyDiagram';

interface AnalyticsIntelligenceProps {
  shanghaiCongestion: number;
  suezSuezRouteActive: boolean;
}

export default function AnalyticsIntelligence({ shanghaiCongestion, suezSuezRouteActive }: AnalyticsIntelligenceProps) {
  const [generating, setGenerating] = useState(false);
  const [reportType, setReportType] = useState('quarterly-logistics-margins');

  const handleGenerateReport = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);

       const content = `SUPPLYMIND AI - GLOBAL PERFORMANCE ANALYTICS REPORT\n` +
        `======================================================\n` +
        `Generated Date: ${new Date().toLocaleDateString()}\n` +
        `Report Type: ${reportType.replace(/-/g, ' ').toUpperCase()}\n` +
        `Shanghai Port Congestion: ${shanghaiCongestion}%\n` +
        `Suez Canal Bypass Status: ${suezSuezRouteActive ? 'INACTIVE (Warning)' : 'ACTIVE (Cape detour)'}\n\n` +
        `LOGISTICS FLOW METRICS:\n` +
        `- Total Global Pipeline Stock value under management: $38.4M\n` +
        `- Global Inventory Turnover Index: 6.2x/Year\n` +
        `- Predicted Model Forecast Accuracy Bounds: 98.4%\n\n` +
        `CRITICAL DIRECTIVES ANALYSIS:\n` +
        `Operations teams have successfully adapted ocean lane transits Southern Cape,\n` +
        `offsetting potential insurance premiums while preserving high service reliability indices.\n` +
        `======================================================\n` +
        `AUTHORED BY DECON INTELLIGENCE SUITE SYSTEM LOG v3.4\n`;

      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `SupplyMind_Analytics_${reportType.replace(/-/g, '_')}_Report.txt`;
      link.click();
      URL.revokeObjectURL(url);
    }, 1100);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* 3-Column main diagram & tables */}
      <div className="lg:col-span-3 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 border-b border-[#1A1A1A]/10 pb-5">
          <div>
            <span className="text-[9px] uppercase tracking-[0.25em] font-bold opacity-40 block mb-1">Interactive Stream Engine</span>
            <h1 className="font-serif text-3xl font-light text-[#1A1A1A]">
              Throughput Analytics.
            </h1>
            <p className="text-xs text-[#1A1A1A]/60 mt-1">
              Deep-stream supply chain Sankey models, cargo throughput indices, and compiled reports.
            </p>
          </div>
          <span className="font-mono text-[9px] text-[#1A1A1A]/65 bg-[#FAF9F5] border border-[#1A1A1A]/10 px-3 py-1 font-bold">
            REALTIME THROUGHPUT REGISTER
          </span>
        </div>

        {/* Embedded Interactive Sankey Diagram */}
        <SankeyDiagram
          shanghaiCongestion={shanghaiCongestion}
          suezSuezRouteActive={suezSuezRouteActive}
        />

        {/* Detailed Inventory flow records table */}
        <div className="p-6 bg-white border border-[#1A1A1A]/10 shadow-sm">
          <div className="flex justify-between items-center mb-4 border-b border-[#1A1A1A]/5 pb-3">
            <h3 className="font-serif text-lg text-[#1A1A1A]">
              Cargo Throughput Pipeline Log Ledger
            </h3>
            <span className="font-mono text-[9px] text-[#1A1A1A]/40 font-bold">REGISTER SECURE PROTOCOLS</span>
          </div>

          <div className="overflow-x-auto text-[11px] font-mono">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1A1A1A]/10 text-[#1A1A1A]/40 uppercase tracking-widest text-[9px] font-bold">
                  <th className="py-2.5">Pipeline Cargo ID</th>
                  <th className="py-2.5">Throughput Lanes</th>
                  <th className="py-2.5">Fulfillment Target</th>
                  <th className="py-2.5">Sensor Health Rate</th>
                  <th className="py-2.5 text-right font-bold">Passage Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A1A1A]/5">
                <tr className="hover:bg-[#FAF9F5] transition-colors">
                  <td className="py-3 text-[#1A1A1A] font-bold">#SM-COSC-9304</td>
                  <td className="py-3 font-sans text-xs text-[#1A1A1A]/80">Shanghai East ➔ Suez ➔ Rotterdam Hub</td>
                  <td className="py-3 text-[#1A1A1A]/70">12,500 units</td>
                  <td className="py-3 text-[#3F5E4D] font-bold">✓ 99.8% ONLINE</td>
                  <td className="py-3 text-right">
                    <span className={`text-[10px] font-bold tracking-wider ${shanghaiCongestion > 65 ? 'text-[#E94E33]' : 'text-[#3F5E4D]'}`}>
                      ● {shanghaiCongestion > 65 ? 'CONGESTED DELAY' : 'OPTIMAL PASSAGE'}
                    </span>
                  </td>
                </tr>

                <tr className="hover:bg-[#FAF9F5] transition-colors">
                  <td className="py-3 text-[#1A1A1A] font-bold">#SM-EVER-1094</td>
                  <td className="py-3 font-sans text-xs text-[#1A1A1A]/80">Shanghai East ➔ Transpacific ➔ LA Terminal</td>
                  <td className="py-3 text-[#1A1A1A]/70">9,200 units</td>
                  <td className="py-3 text-[#3F5E4D] font-bold">✓ 100% ONLINE</td>
                  <td className="py-3 text-right text-[#3F5E4D] font-bold text-[10px] tracking-wider">● OPTIMAL PASSAGE</td>
                </tr>

                <tr className="hover:bg-[#FAF9F5] transition-colors">
                  <td className="py-3 text-[#1A1A1A] font-bold">#SM-MAER-4819</td>
                  <td className="py-3 font-sans text-xs text-[#1A1A1A]/80">Rotterdam Harbor ➔ Suez East ➔ Singapore Depot</td>
                  <td className="py-3 text-[#1A1A1A]/70">7,400 units</td>
                  <td className="py-3 text-[#3F5E4D] font-bold">✓ 98.4% ONLINE</td>
                  <td className="py-3 text-right text-[#3F5E4D] font-bold text-[10px] tracking-wider">● OPTIMAL PASSAGE</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right Column Generate reports form - elegant dark column page block */}
      <div className="lg:col-span-1 bg-[#1A1A1A] text-white p-6 shadow-md flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex items-center gap-2 border-b border-white/10 pb-4">
            <FileText className="w-4 h-4 text-[#3F5E4D]" />
            <h3 className="font-serif text-sm font-light tracking-wide text-white">Compiler</h3>
          </div>

          <div className="space-y-4 text-[11px] font-sans">
            <p className="text-white/60 leading-relaxed text-xs">
              Compile enterprise analytics performance reports dynamically using digital twin records and transit logs.
            </p>

            {/* Select report type form */}
            <div className="space-y-2 font-mono">
              <label className="block text-white/40 text-[9px] uppercase tracking-widest font-bold">CHOOSE REPORT PROFILE</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full bg-white/5 border border-white/15 rounded-none px-3 py-2.5 text-xs text-white uppercase font-mono tracking-wide focus:outline-none focus:border-white/50 transition-colors cursor-pointer"
              >
                <option value="quarterly-logistics-margins">Q2 Logistics Performance</option>
                <option value="suez-rerouting-efficiency">Suez detours expense audit</option>
                <option value="depot-safety-stock-variance">Depots safety stock margins</option>
              </select>
            </div>
          </div>
        </div>

        {/* Generate action */}
        <div className="pt-6 border-t border-white/10 mt-8">
          <button
            onClick={handleGenerateReport}
            disabled={generating}
            className="w-full py-3 bg-white text-[#1A1A1A] hover:bg-white/90 font-mono font-bold text-[10px] uppercase tracking-widest transition-colors cursor-pointer"
          >
            {generating ? (
              <div className="flex items-center justify-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>COMPILING PROFILE...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <FileText className="w-3.5 h-3.5" />
                <span>COMPILE & EXPORT REPORT</span>
              </div>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

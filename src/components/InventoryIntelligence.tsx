import React from 'react';
import { Package, RefreshCw, AlertTriangle, CheckCircle, ArrowRight, ShieldAlert, Thermometer, Layers } from 'lucide-react';

interface InventoryIntelligenceProps {
  shanghaiCongestion: number;
  inventoryBufferDays: number;
}

export default function InventoryIntelligence({ shanghaiCongestion, inventoryBufferDays }: InventoryIntelligenceProps) {
  const stockOutRisk = shanghaiCongestion > 65 ? 'Elevated (8.4%)' : 'Nominal (3.1%)';
  const totalStockValue = 38.4 + (inventoryBufferDays - 14) * 0.85; // buffer days adds total stock carrying value!

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Three Column Main Section */}
      <div className="lg:col-span-3 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 border-b border-[#1A1A1A]/10 pb-5">
          <div>
            <span className="text-[9px] uppercase tracking-[0.25em] font-bold opacity-40 block mb-1">Global Depot Status</span>
            <h1 className="font-serif text-3xl font-light text-[#1A1A1A]">
              Inventory Intelligence.
            </h1>
            <p className="text-xs text-[#1A1A1A]/60 mt-1">
              Global depot stock balances, SKU turnover health indices, and capital optimization.
            </p>
          </div>
          <span className="font-mono text-[9px] text-[#1A1A1A]/65 bg-[#FAF9F5] border border-[#1A1A1A]/10 px-3 py-1 font-bold">
            BUFFER LEVEL TARGET: {inventoryBufferDays} DAYS
          </span>
        </div>

        {/* Dynamic KPI Balances */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="p-5 bg-white border border-[#1A1A1A]/10 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div>
              <span className="font-mono text-[9px] text-[#1A1A1A]/40 block uppercase tracking-wider font-bold">TOTAL CAPITAL CAP</span>
              <span className="text-2xl font-serif font-light text-[#1A1A1A] block mt-1.5">
                ${totalStockValue.toFixed(1)}M
              </span>
            </div>
            <span className="text-[10px] font-mono text-[#1A1A1A]/50 mt-4 block">Carrying expense details</span>
            <div className="absolute top-0 right-0 h-full w-1 bg-[#1A1A1A]" />
          </div>

          <div className="p-5 bg-white border border-[#1A1A1A]/10 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div>
              <span className="font-mono text-[9px] text-[#1A1A1A]/40 block uppercase tracking-wider font-bold">INVENTORY TURNOVER</span>
              <span className="text-2xl font-serif font-light text-[#1A1A1A] block mt-1.5">6.2x/Yr</span>
            </div>
            <span className="text-[10px] font-mono text-[#3F5E4D] mt-4 block font-semibold">✓ Optimum target met</span>
            <div className="absolute top-0 right-0 h-full w-1 bg-[#3F5E4D]" />
          </div>

          <div className="p-5 bg-white border border-[#1A1A1A]/10 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div>
              <span className="font-mono text-[9px] text-[#1A1A1A]/40 block uppercase tracking-wider font-bold">STOCK-OUT RISK CAP</span>
              <span className={`text-2xl font-serif font-light block mt-1.5 ${shanghaiCongestion > 65 ? 'text-[#E94E33]' : 'text-[#1A1A1A]'}`}>
                {stockOutRisk}
              </span>
            </div>
            <span className="text-[10px] font-mono text-[#1A1A1A]/50 mt-4 block">Realtime risk updates</span>
            <div className="absolute top-0 right-0 h-full w-1 bg-[#E94E33]" />
          </div>

          <div className="p-5 bg-white border border-[#1A1A1A]/10 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div>
              <span className="font-mono text-[9px] text-[#1A1A1A]/40 block uppercase tracking-wider font-bold">SKU AVAILABILITY</span>
              <span className="text-2xl font-serif font-light text-[#1A1A1A] block mt-1.5">99.2%</span>
            </div>
            <span className="text-[10px] font-mono text-[#3F5E4D] mt-4 block font-semibold">✓ High fulfillment ready</span>
            <div className="absolute top-0 right-0 h-full w-1 bg-[#9C6644]" />
          </div>
        </div>

        {/* Global Stock Depot Status Table */}
        <div className="p-6 bg-white border border-[#1A1A1A]/10 shadow-sm">
          <div className="flex justify-between items-center mb-4 border-b border-[#1A1A1A]/5 pb-3">
            <h3 className="font-serif text-lg text-[#1A1A1A]">
              Regional Fulfillment Hubs
            </h3>
            <span className="font-mono text-[9px] text-[#1A1A1A]/40 font-bold">AUDITED RECORD JOURNAL</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[11px] font-mono">
              <thead>
                <tr className="border-b border-[#1A1A1A]/10 text-[#1A1A1A]/40 uppercase tracking-widest text-[9px] font-bold">
                  <th className="py-2.5">Warehouse Hub</th>
                  <th className="py-2.5">Active Units</th>
                  <th className="py-2.5">Safe Buffer Range</th>
                  <th className="py-2.5">Capacity Utilization</th>
                  <th className="py-2.5 text-right font-bold">Fulfill State</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A1A1A]/5">
                <tr className="hover:bg-[#F9F8F6] transition-colors">
                  <td className="py-3 font-sans font-medium text-[#1A1A1A] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#1A1A1A] rounded-full inline-block" />
                    Shanghai East Mega-Hub (CN)
                  </td>
                  <td className="py-3 text-[#1A1A1A]/70">420,000 Units</td>
                  <td className="py-3 text-[#3F5E4D] font-bold">✓ {inventoryBufferDays} Days</td>
                  <td className="py-3">
                    <div className="w-24 bg-[#1A1A1A]/10 h-1.5">
                      <div className="bg-[#1A1A1A] h-full" style={{ width: '84%' }} />
                    </div>
                  </td>
                  <td className="py-3 text-right text-[#3F5E4D] font-bold">● OPTIMUM</td>
                </tr>

                <tr className="hover:bg-[#F9F8F6] transition-colors">
                  <td className="py-3 font-sans font-medium text-[#1A1A1A] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#1A1A1A]/45 rounded-full inline-block" />
                    Los Angeles Terminal Gateway (US)
                  </td>
                  <td className="py-3 text-[#1A1A1A]/70">280,000 Units</td>
                  <td className="py-3 text-[#3F5E4D] font-bold">✓ {inventoryBufferDays} Days</td>
                  <td className="py-3">
                    <div className="w-24 bg-[#1A1A1A]/10 h-1.5">
                      <div className="bg-[#1A1A1A] h-full animate-pulse" style={{ width: '62%' }} />
                    </div>
                  </td>
                  <td className="py-3 text-right text-[#3F5E4D] font-bold">● OPTIMUM</td>
                </tr>

                <tr className="hover:bg-[#F9F8F6] transition-colors">
                  <td className="py-3 font-sans font-medium text-[#1A1A1A] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#E94E33] rounded-full inline-block" />
                    Rotterdam Harbor Depot (NL)
                  </td>
                  <td className="py-3 text-[#1A1A1A]/70">190,000 Units</td>
                  <td className="py-3 text-[#E94E33] font-bold">⚠️ {Math.max(5, inventoryBufferDays - 4)} Days (Warning)</td>
                  <td className="py-3">
                    <div className="w-24 bg-[#1A1A1A]/10 h-1.5">
                      <div className="bg-[#E94E33] h-full" style={{ width: '48%' }} />
                    </div>
                  </td>
                  <td className="py-3 text-right text-[#E94E33] font-bold">● MINIMAL</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right Column: Inventory health, Temperature control metrics, Alert tracker - styled as solid black slab */}
      <div className="lg:col-span-1 bg-[#1A1A1A] text-white p-6 shadow-md flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex items-center gap-2 border-b border-white/10 pb-4">
            <Layers className="w-4 h-4 text-[#3F5E4D]" />
            <h3 className="font-serif text-sm font-light tracking-wide text-white">Storage Integrity</h3>
          </div>

          <div className="space-y-5 text-[11px] font-sans">
            {/* Health gauge detail */}
            <div className="p-4 bg-white/5 border border-white/10 space-y-2">
              <span className="font-mono text-[9px] text-white/40 block uppercase tracking-widest font-bold">SPATIAL HEALTH RATE</span>
              <div className="flex justify-between items-baseline mb-1">
                <span className="text-2xl font-serif font-light text-white">94.8%</span>
                <span className="text-[#3F5E4D] font-mono text-[9px] font-bold tracking-widest">OPTIMUM RANGE</span>
              </div>
              <div className="w-full bg-white/10 h-1">
                <div className="bg-[#3F5E4D] h-full" style={{ width: '94.8%' }} />
              </div>
            </div>

            {/* Cold chain / Specialized telemetry */}
            <div className="p-4 bg-white/5 border border-white/10 space-y-2">
              <span className="font-mono text-[9px] text-[#FAF9F5]/40 uppercase block tracking-widest font-bold font-mono">❄️ COLDCHAIN TELEMETRY</span>
              <div className="flex justify-between items-baseline text-[10px] font-mono">
                <span className="opacity-60">Mean Storage Temp:</span>
                <span className="text-white font-bold">-18.4 °C</span>
              </div>
              <div className="flex justify-between items-baseline text-[10px] font-mono">
                <span className="opacity-60">Sensor Online index:</span>
                <span className="text-[#3F5E4D] font-bold">99.8% Online</span>
              </div>
            </div>

            {/* Safety limits warning status */}
            <div className="p-4 bg-white/5 border border-white/5 space-y-2 text-[10px] font-mono">
              <span className="text-[#9C6644] font-bold block uppercase tracking-widest">⚠️ CAUTION BULLETIN</span>
              <p className="text-white/60 leading-relaxed font-sans text-xs">
                Rotterdam warehouse levels remain narrow due to recent ocean sailing delays on the Cape reroutes. Standard safety swaps should be executed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

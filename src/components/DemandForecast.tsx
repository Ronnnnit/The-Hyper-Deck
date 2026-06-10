import React, { useState } from 'react';
import { Sparkles, BarChart3, Sliders, RefreshCw, AlertTriangle, Play, HelpCircle } from 'lucide-react';

interface DemandForecastProps {
  promoSpend: number;
  setPromoSpend: (v: number) => void;
  inventoryBufferDays: number;
  setInventoryBufferDays: (v: number) => void;
  leadTimeFactor: number;
  setLeadTimeFactor: (v: number) => void;
}

export default function DemandForecast({
  promoSpend,
  setPromoSpend,
  inventoryBufferDays,
  setInventoryBufferDays,
  leadTimeFactor,
  setLeadTimeFactor,
}: DemandForecastProps) {
  // Compute calculated metrics live!
  const promoFactor = 1 + (promoSpend / 150);
  const bufferFactor = 1 + (inventoryBufferDays - 14) / 50;
  
  // Simulated monthly core values modified by sliders
  const octUnits = Math.round(480 * promoFactor * bufferFactor);
  const novUnits = Math.round(520 * promoFactor * bufferFactor);
  const decUnits = Math.round(640 * promoFactor * bufferFactor); // peak demand month
  
  const midPointAverage = Math.round((octUnits + novUnits + decUnits) / 3);
  const confidenceLower = Math.round(midPointAverage * 0.94);
  const confidenceUpper = Math.round(midPointAverage * 1.06);

  const [simResultsReady, setSimResultsReady] = useState(true);
  const [computing, setComputing] = useState(false);

  const triggerRecalculate = () => {
    setComputing(true);
    setTimeout(() => {
      setComputing(false);
      setSimResultsReady(true);
    }, 700);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Main Forecast Layout */}
      <div className="lg:col-span-3 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 border-b border-[#1A1A1A]/10 pb-5">
          <div>
            <span className="text-[9px] uppercase tracking-[0.25em] font-bold opacity-40 block mb-1">Regression Modelling Lab</span>
            <h1 className="font-serif text-3xl font-light text-[#1A1A1A]">
              Demand Forecasting.
            </h1>
            <p className="text-xs text-[#1A1A1A]/60 mt-1">
              Deep regression neural networks and seasonal demand modeling curves.
            </p>
          </div>
          <span className="font-mono text-[9px] text-[#1A1A1A]/65 bg-[#FAF9F5] border border-[#1A1A1A]/10 px-3 py-1 font-bold">
            CURVE MODULATION ENGINE V4
          </span>
        </div>

        {/* Dynamic Key metrics Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Expected units */}
          <div className="p-5 bg-white border border-[#1A1A1A]/10 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div>
              <span className="font-mono text-[9px] text-[#1A1A1A]/40 block uppercase tracking-wider font-bold">PROJECTED BASE INTENT</span>
              <span className="text-2xl font-serif font-light text-[#1A1A1A] block mt-1.5">
                {midPointAverage.toLocaleString()} <span className="text-xs font-normal text-[#1A1A1A]/50">Units/Mo</span>
              </span>
            </div>
            <span className="text-[10px] font-mono text-[#3F5E4D] mt-4 block font-semibold">
              ● Simulated Equilibrium
            </span>
            <div className="absolute top-0 right-0 h-full w-1 bg-[#1A1A1A]" />
          </div>

          {/* Bounds */}
          <div className="p-5 bg-white border border-[#1A1A1A]/10 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div>
              <span className="font-mono text-[9px] text-[#1A1A1A]/40 block uppercase tracking-wider font-bold">95% CONFIDENCE INTERVALS</span>
              <div className="flex items-baseline gap-2 mt-1.5">
                <span className="text-lg font-serif font-light text-[#1A1A1A]/80">
                  {confidenceLower.toLocaleString()}
                </span>
                <span className="text-[#1A1A1A]/30 text-xs font-mono">-</span>
                <span className="text-xl font-serif font-light text-[#1A1A1A] font-medium">
                  {confidenceUpper.toLocaleString()}
                </span>
              </div>
            </div>
            <span className="text-[10px] font-mono text-[#E94E33] block mt-4 font-semibold">
              ⚙️ Adjusted variance: ±6.0%
            </span>
            <div className="absolute top-0 right-0 h-full w-1 bg-[#E94E33]" />
          </div>

          {/* Accuracy Rating */}
          <div className="p-5 bg-white border border-[#1A1A1A]/10 shadow-sm flex flex-col justify-between">
            <div>
              <span className="font-mono text-[9px] text-[#1A1A1A]/40 block uppercase tracking-wider font-bold">MODEL HISTORICAL BIAS</span>
              <span className="text-2xl font-serif font-light text-[#1A1A1A] block mt-1.5">98.4% Accuracy</span>
            </div>
            <span className="text-[10px] font-mono text-[#1A1A1A]/40 block mt-4 font-semibold">
              MAPE Index: 1.6% nominal error
            </span>
          </div>
        </div>

        {/* Dynamic Forecast Timeline Chart */}
        <div className="p-6 bg-white border border-[#1A1A1A]/10 shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-5">
            <div>
              <h3 className="font-serif text-lg text-[#1A1A1A]">Dynamic Curve Simulation Curve</h3>
              <span className="text-[10px] font-mono text-[#1A1A1A]/40 block mt-0.5">Curve maps real-time parameter modulation</span>
            </div>
            <div className="flex gap-4 text-[9px] font-bold uppercase tracking-wider font-mono">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-[#1A1A1A]/30 inline-block" />
                <span className="text-[#1A1A1A]/60">Historical Base</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-[#1A1A1A] inline-block" />
                <span className="text-[#1A1A1A]">Predicted Linear</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-[#E94E33]/15 border border-[#E94E33]/30 inline-block" />
                <span className="text-[#E94E33]">Confidence Zone</span>
              </div>
            </div>
          </div>

          {/* Blueprint style Custom line chart */}
          <div className="relative aspect-[3/1.2] w-full bg-[#FAF9F5] border border-[#1A1A1A]/10 p-4">
            <svg className="w-full h-full" viewBox="0 0 600 150">
              {/* Grid Lines */}
              <line x1="40" y1="20" x2="560" y2="20" stroke="#1A1A1A" strokeOpacity="0.06" />
              <line x1="40" y1="70" x2="560" y2="70" stroke="#1A1A1A" strokeOpacity="0.06" />
              <line x1="40" y1="120" x2="560" y2="120" stroke="#1A1A1A" strokeOpacity="0.06" />

              {/* Month Markers */}
              <text x="50" y="140" className="font-mono text-[9px] fill-[#1A1A1A]/40 font-bold">JULY</text>
              <text x="140" y="140" className="font-mono text-[9px] fill-[#1A1A1A]/40 font-bold">AUG</text>
              <text x="230" y="140" className="font-mono text-[9px] fill-[#1A1A1A]/40 font-bold">SEPT</text>
              <text x="320" y="140" className="font-mono text-[9px] fill-[#1A1A1A]/60 font-bold">OCT (SIM)</text>
              <text x="410" y="140" className="font-mono text-[9px] fill-[#1A1A1A]/60 font-bold">NOV (SIM)</text>
              <text x="500" y="140" className="font-mono text-[9px] fill-[#1A1A1A]/60 font-bold">DEC (SIM)</text>

              {/* confidence interval polygon band */}
              <polygon
                points={`
                  50,110 140,105 230,100
                  320,${Math.round(130 - (octUnits / 6.5))}
                  410,${Math.round(130 - (novUnits / 6.5))}
                  500,${Math.round(130 - (decUnits / 6.5))}
                  500,${Math.round(110 - (decUnits / 6.5))}
                  410,${Math.round(110 - (novUnits / 6.5))}
                  320,${Math.round(110 - (octUnits / 6.5))}
                  230,90 140,95 50,100
                `}
                fill="#E94E33"
                fillOpacity="0.04"
                stroke="#E94E33"
                strokeWidth="0.5"
                strokeOpacity="0.3"
                strokeDasharray="2 2"
              />

              {/* Historical Line */}
              <path d="M 50,105 L 140,100 L 230,96" fill="none" stroke="#1A1A1A" strokeOpacity="0.3" strokeWidth="2" />

              {/* Forecast Line */}
              <path
                d={`M 230,96 L 320,${Math.round(120 - (octUnits / 6.5))} L 410,${Math.round(120 - (novUnits / 6.5))} L 500,${Math.round(120 - (decUnits / 6.5))}`}
                fill="none"
                stroke="#1A1A1A"
                strokeWidth="2.5"
                className="transition-all duration-300"
              />

              {/* Markers */}
              <circle cx="230" cy="96" r="4.5" fill="#1A1A1A" stroke="#FAF9F5" strokeWidth="1.5" />
              <circle cx="320" cy={Math.round(120 - (octUnits / 6.5))} r="4" fill="#E94E33" stroke="#FAF9F5" strokeWidth="1.5" />
              <circle cx="410" cy={Math.round(120 - (novUnits / 6.5))} r="4" fill="#E94E33" stroke="#FAF9F5" strokeWidth="1.5" />
              <circle cx="500" cy={Math.round(120 - (decUnits / 6.5))} r="4.5" fill="#E94E33" stroke="#FAF9F5" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="flex items-center gap-1.5 mt-3 bg-[#FAF9F5] border border-[#1A1A1A]/5 p-3 rounded-none text-[9px] text-[#1A1A1A]/70 font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Simulated curves updated. Notice how December swells when promotional and inventory multipliers are adjusted.</span>
          </div>
        </div>

        {/* Primary demand drivers block */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-[#FAF9F5] border border-[#1A1A1A]/10 space-y-2">
            <span className="font-mono text-[9px] text-[#3F5E4D] font-bold block uppercase tracking-wider">⚡ Promo Multiplier</span>
            <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-sans">
              Currently driving <strong className="text-[#1A1A1A]">+{Math.round((promoFactor - 1) * 100)}%</strong> incremental volume across core consumer segments.
            </p>
          </div>
          <div className="p-4 bg-[#FAF9F5] border border-[#1A1A1A]/10 space-y-2">
            <span className="font-mono text-[9px] text-[#1A1A1A] font-bold block uppercase tracking-wider">⚙️ Lead Time Strain</span>
            <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-sans">
              Ocean delay index sets safe stock adjustments at <strong className="text-[#1A1A1A]">+{inventoryBufferDays} Days Buffer</strong> capacity.
            </p>
          </div>
          <div className="p-4 bg-[#FAF9F5] border border-[#1A1A1A]/10 space-y-2">
            <span className="font-mono text-[9px] text-[#E94E33] font-bold block uppercase tracking-wider">🌀 Seasonal Correlation</span>
            <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-sans">
              Quarterly end-of-year peaks are estimated at <strong className="text-[#1A1A1A] font-bold">+35% standard volume load</strong> across Atlantic pipelines.
            </p>
          </div>
        </div>
      </div>

      {/* Right Column Scenario Simulator - solid black vertical segment */}
      <div className="lg:col-span-1 bg-[#1A1A1A] text-white p-6 shadow-md flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex items-center gap-2 border-b border-white/10 pb-4">
            <Sliders className="w-4 h-4 text-[#3F5E4D]" />
            <h3 className="font-serif text-sm font-light tracking-wide text-white">Scenario Simulator</h3>
          </div>

          {/* Knobs and Sliders */}
          <div className="space-y-6">
            {/* Slider 1: Promo spend */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] font-mono text-white/50">
                <span className="uppercase font-bold tracking-widest">PROMO MULTIPLIER LEVER</span>
                <span className="font-bold text-white bg-white/10 px-2 py-0.5 rounded">{promoSpend}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={promoSpend}
                onChange={(e) => setPromoSpend(Number(e.target.value))}
                className="w-full accent-white cursor-pointer h-1 bg-white/10 rounded-lg outline-none"
              />
              <p className="text-[9px] font-mono text-white/40 leading-normal">Simulated customer acquisition demand modifier.</p>
            </div>

            {/* Slider 2: Buffer warehouse target */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] font-mono text-white/50">
                <span className="uppercase font-bold tracking-widest">SAFETY STOCK BUFFER</span>
                <span className="font-bold text-[#E94E33] bg-white/10 px-2 py-0.5 rounded">{inventoryBufferDays} Days</span>
              </div>
              <input
                type="range"
                min="5"
                max="30"
                value={inventoryBufferDays}
                onChange={(e) => setInventoryBufferDays(Number(e.target.value))}
                className="w-full accent-[#E94E33] cursor-pointer h-1 bg-white/10 rounded-lg outline-none"
              />
              <p className="text-[9px] font-mono text-white/40 leading-normal">Configures default depot buffer targets.</p>
            </div>

            {/* Slider 3: Lead time multiplier */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] font-mono text-white/50">
                <span className="uppercase font-bold tracking-widest">LEAD TIME LAG INDEX</span>
                <span className="font-bold text-white bg-white/10 px-2 py-0.5 rounded">{leadTimeFactor.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min="1.0"
                max="2.5"
                step="0.1"
                value={leadTimeFactor}
                onChange={(e) => setLeadTimeFactor(Number(e.target.value))}
                className="w-full accent-white cursor-pointer h-1 bg-white/10 rounded-lg outline-none"
              />
              <p className="text-[9px] font-mono text-white/40 leading-normal">Exaggerates transit delays dynamically.</p>
            </div>
          </div>
        </div>

        {/* Action recalculate */}
        <button
          onClick={triggerRecalculate}
          disabled={computing}
          className="mt-8 w-full py-3 bg-white text-[#1A1A1A] hover:bg-white/90 font-mono font-bold text-[10px] uppercase tracking-widest transition-colors cursor-pointer"
        >
          {computing ? (
            <div className="flex items-center justify-center gap-2">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Simulating...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <Play className="w-3.5 h-3.5" />
              <span>RUN GRADIENT SIMULATION</span>
            </div>
          )}
        </button>
      </div>
    </div>
  );
}

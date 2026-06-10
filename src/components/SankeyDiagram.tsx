import React, { useState } from 'react';

interface SankeyDiagramProps {
  shanghaiCongestion: number;
  suezSuezRouteActive: boolean;
}

export default function SankeyDiagram({ shanghaiCongestion, suezSuezRouteActive }: SankeyDiagramProps) {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Flow allocations that change slightly based on active routing rules
  const valRawAPAC = 420;
  const valRawAMER = 280;
  const valRawEMEA = 180;

  const valMfgAPAC = suezSuezRouteActive ? 320 : 250;
  const valMfgAMER = 220;
  const valMfgEMEA = suezSuezRouteActive ? 160 : 230; // Increased EMEA allocations when rerouting Cape!

  return (
    <div className="relative w-full p-5 bg-white border border-[#1A1A1A]/10 shadow-sm">
      <div className="flex justify-between items-center mb-4 border-b border-[#1A1A1A]/5 pb-3">
        <h3 className="font-serif text-lg text-[#1A1A1A]">Interactive Throughput Flow</h3>
        <span className="font-mono text-[9px] text-[#1A1A1A]/50 bg-[#FAF9F5] px-2.5 py-1 border border-[#1A1A1A]/10 font-bold uppercase tracking-wider">
          Digital Twin Sankey Mapping
        </span>
      </div>

      <div className="relative aspect-[3/1] min-h-[140px] w-full bg-[#FAF9F5] border border-[#1A1A1A]/5 p-2">
        <svg className="w-full h-full" viewBox="0 0 600 200">
          <g opacity="0.9">
            {/* Flow Paths - SVG Bezier Curves */}

            {/* RAW -> MFG flows */}
            <path
              d="M 60,60 C 130,60 130,50 200,50"
              fill="none"
              stroke="#1A1A1A"
              strokeWidth="12"
              strokeOpacity={hoveredNode === 'Raw Materials' ? '0.45' : '0.15'}
              className="transition-all duration-300"
            />
            <path
              d="M 60,110 C 130,110 130,120 200,115"
              fill="none"
              stroke="#1A1A1A"
              strokeWidth="9"
              strokeOpacity={hoveredNode === 'Raw Materials' ? '0.45' : '0.15'}
              className="transition-all duration-300"
            />
            <path
              d="M 60,160 C 130,160 130,165 200,165"
              fill="none"
              stroke="#3F5E4D"
              strokeWidth="6"
              strokeOpacity={hoveredNode === 'Raw Materials' ? '0.45' : '0.15'}
              className="transition-all duration-300"
            />

            {/* MFG -> DISTRIBUTION flows (responsive to Suez status) */}
            <path
              d="M 230,50 C 300,50 300,80 370,80"
              fill="none"
              stroke={shanghaiCongestion > 65 ? '#E94E33' : '#3F5E4D'}
              strokeWidth={suezSuezRouteActive ? '14' : '10'}
              strokeOpacity={hoveredNode === 'APAC Logistics Hub' ? '0.5' : '0.2'}
              className="transition-all duration-300"
            />
            <path
              d="M 230,115 C 300,115 300,115 370,115"
              fill="none"
              stroke="#1A1A1A"
              strokeWidth="8"
              strokeOpacity={hoveredNode === 'Americas Depot' ? '0.5' : '0.2'}
              className="transition-all duration-300"
            />
            <path
              d="M 230,165 C 300,165 300,140 370,145"
              fill="none"
              stroke="#E94E33"
              strokeWidth={suezSuezRouteActive ? '6' : '11'}
              strokeOpacity={hoveredNode === 'EMEA Gateway' ? '0.5' : '0.2'}
              className="transition-all duration-300"
            />

            {/* DISTRIBUTION -> OUTLET flows */}
            <path
              d="M 400,80 C 470,80 470,110 540,110"
              fill="none"
              stroke="#3F5E4D"
              strokeWidth="11"
              strokeOpacity={hoveredNode === 'APAC Logistics Hub' ? '0.4' : '0.12'}
              className="transition-all duration-300"
            />
            <path
              d="M 400,115 C 470,115 470,115 540,115"
              fill="none"
              stroke="#1A1A1A"
              strokeWidth="9"
              strokeOpacity={hoveredNode === 'Americas Depot' ? '0.4' : '0.12'}
              className="transition-all duration-300"
            />
            <path
              d="M 400,145 C 470,145 470,120 540,120"
              fill="none"
              stroke="#E94E33"
              strokeWidth="8"
              strokeOpacity={hoveredNode === 'EMEA Gateway' ? '0.4' : '0.12'}
              className="transition-all duration-300"
            />
          </g>

          {/* Sinks and Sources (Nodes) styled beautifully */}
          {/* Node 1: Raw Materials */}
          <g
            className="cursor-pointer"
            onMouseEnter={() => setHoveredNode('Raw Materials')}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <rect x="20" y="30" width="40" height="150" fill="#FFFFFF" stroke="#1A1A1A" strokeOpacity="0.2" strokeWidth="1" />
            <text x="40" y="110" textAnchor="middle" transform="rotate(-90 40 110)" className="font-mono font-bold text-[8px] fill-[#1A1A1A]">
              RAW MATERIAL
            </text>
          </g>

          {/* Node Group 2: Mfg hubs */}
          <g
            className="cursor-pointer"
            onMouseEnter={() => setHoveredNode('Mfg Centers')}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <rect x="200" y="20" width="30" height="160" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="1" />
            <text x="215" y="100" textAnchor="middle" transform="rotate(-90 215 100)" className="font-mono font-bold text-[8px] fill-[#1A1A1A]">
              MFG CENTERS
            </text>
          </g>

          {/* Node Group 3: Regional Hubs */}
          {/* APAC Hub */}
          <g
            className="cursor-pointer font-sans"
            onMouseEnter={() => setHoveredNode('APAC Logistics Hub')}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <rect x="370" y="60" width="30" height="40" fill="#3F5E4D" stroke="#3F5E4D" strokeWidth="1" />
            <text x="385" y="80" textAnchor="middle" transform="rotate(-90 385 80)" className="font-mono text-[7px] font-bold fill-white">
              APAC
            </text>
          </g>

          {/* Americas Depot */}
          <g
            className="cursor-pointer font-sans"
            onMouseEnter={() => setHoveredNode('Americas Depot')}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <rect x="370" y="105" width="30" height="30" fill="#1A1A1A" stroke="#1A1A1A" strokeWidth="1" />
            <text x="385" y="120" textAnchor="middle" transform="rotate(-90 385 120)" className="font-mono text-[7px] font-bold fill-white">
              AMER
            </text>
          </g>

          {/* EMEA Depot */}
          <g
            className="cursor-pointer font-sans"
            onMouseEnter={() => setHoveredNode('EMEA Gateway')}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <rect x="370" y="140" width="30" height="40" fill="#E94E33" stroke="#E94E33" strokeWidth="1" />
            <text x="385" y="160" textAnchor="middle" transform="rotate(-90 385 160)" className="font-mono text-[7px] font-bold fill-white">
              EMEA
            </text>
          </g>

          {/* Node 4: Final Fulfillment Markets */}
          <g
            className="cursor-pointer"
            onMouseEnter={() => setHoveredNode('Markets')}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <rect x="540" y="50" width="40" height="110" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="1" strokeOpacity="0.2" />
            <text x="560" y="105" textAnchor="middle" transform="rotate(-90 560 105)" className="font-mono font-bold text-[8px] fill-[#1A1A1A]">
              GLOBAL OUTLET
            </text>
          </g>
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-3 pt-3 border-t border-[#1A1A1A]/10 text-[10px] font-mono">
        <div className="bg-[#FAF9F5] border border-[#1A1A1A]/5 p-2.5">
          <span className="text-[#1A1A1A]/40 block text-[9px] uppercase tracking-wider font-bold">APAC FLOW:</span>
          <span className={`font-semibold text-xs ${shanghaiCongestion > 65 ? 'text-[#E94E33]' : 'text-[#3F5E4D]'}`}>
            {valMfgAPAC.toLocaleString()}k Units/Mo
          </span>
        </div>
        <div className="bg-[#FAF9F5] border border-[#1A1A1A]/5 p-2.5">
          <span className="text-[#1A1A1A]/40 block text-[9px] uppercase tracking-wider font-bold">AMERICAS FLOW:</span>
          <span className="text-[#1A1A1A] font-semibold text-xs">{valMfgAMER.toLocaleString()}k Units/Mo</span>
        </div>
        <div className="bg-[#FAF9F5] border border-[#1A1A1A]/5 p-3">
          <span className="text-[#1A1A1A]/40 block text-[9px] uppercase tracking-wider font-bold">EMEA FLOW:</span>
          <span className="text-[#E94E33] font-semibold text-xs">{valMfgEMEA.toLocaleString()}k Units/Mo</span>
        </div>
      </div>
    </div>
  );
}

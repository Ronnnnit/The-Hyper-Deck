import React, { useState } from 'react';
import { Ship, Compass, Anchor, MapPin, AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { DisruptionEvent } from '../types';

interface WorldMapProps {
  shanghaiCongestion: number;
  suezSuezRouteActive: boolean;
  activeDisruptions: DisruptionEvent[];
  onPortClick?: (portName: string) => void;
  onVesselClick?: (vesselId: string) => void;
}

export default function WorldMap({
  shanghaiCongestion,
  suezSuezRouteActive,
  activeDisruptions,
  onPortClick,
  onVesselClick,
}: WorldMapProps) {
  const [hoveredVessel, setHoveredVessel] = useState<string | null>(null);

  // Define some representative ports
  const ports = [
    { name: 'Port of Shanghai', lat: 31.2, lon: 121.5, x: 740, y: 220, type: 'port', congestion: shanghaiCongestion },
    { name: 'Port of Rotterdam', lat: 51.9, lon: 4.1, x: 480, y: 140, type: 'port', congestion: 18 },
    { name: 'Port of Los Angeles', lat: 33.7, lon: -118.2, x: 180, y: 210, type: 'port', congestion: 24 },
    { name: 'Port of Singapore', lat: 1.3, lon: 103.8, x: 710, y: 290, type: 'port', congestion: 15 },
    { name: 'Port of Suez', lat: 29.9, lon: 32.5, x: 555, y: 210, type: 'canal', congestion: suezSuezRouteActive ? 12 : 92 },
    { name: 'Panama Canal', lat: 9.0, lon: -79.8, x: 260, y: 255, type: 'canal', congestion: 48 },
    { name: 'Cape of Good Hope', lat: -34.3, lon: 18.5, x: 535, y: 350, type: 'waypoint', congestion: 5 },
  ];

  // Define vessels on the map
  const vessels = [
    {
      id: 'CoscoShipping-Delta',
      name: 'COSCO DELTA',
      status: shanghaiCongestion > 60 ? 'Delayed (Port Congest)' : 'On Schedule',
      eta: 'June 18, 2026',
      cargo: 'Tech hardware / EV lithium batteries',
      origin: 'Shanghai',
      destination: 'Rotterdam',
      speed: '16.2 kts',
      x: suezSuezRouteActive ? 630 : 610,
      y: suezSuezRouteActive ? 230 : 330,
      route: suezSuezRouteActive ? 'Suez Route' : 'Cape Route',
    },
    {
      id: 'EverGreen-Oasis',
      name: 'EVER SHIELD',
      status: 'On Schedule',
      eta: 'June 14, 2026',
      cargo: 'High-end apparel / consumer electronics',
      origin: 'Shanghai',
      destination: 'Los Angeles',
      speed: '19.5 kts',
      x: 350,
      y: 190,
      route: 'Transpacific',
    },
    {
      id: 'Maersk-Sealand',
      name: 'MAERSK NEPTUNE',
      status: 'Critical Alert',
      eta: 'June 25, 2026',
      cargo: 'Automotive components',
      origin: 'Rotterdam',
      destination: 'Singapore',
      speed: '11.4 kts',
      x: 510,
      y: 190,
      route: 'Suez Eastbound',
    }
  ];

  const getDisruptionForLocation = (location: string) => {
    return activeDisruptions.find(
      (d) => d.location.toLowerCase().includes(location.toLowerCase()) && d.status === 'active'
    );
  };

  return (
    <div className="relative w-full aspect-[2/1] bg-[#FAF9F5] rounded-none overflow-hidden border border-[#1A1A1A]/10 shadow-sm">
      {/* Fine Print Coordinates grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1A1A1A/2_1px,transparent_1px),linear-gradient(to_bottom,#1A1A1A/2_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />

      {/* SVG Canvas for Map Graphics / Digital Twin Flows */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 450">
        {/* Global Continental Outline Map Representation */}
        <g id="land-outlines" fill="#EFECE7" stroke="#1A1A1A" strokeWidth="0.5" strokeOpacity="0.15" strokeDasharray="2 2" className="opacity-90">
          {/* North America */}
          <path d="M 120,110 L 250,130 L 260,195 L 210,240 L 195,250 L 160,220 L 110,180 Z" />
          {/* South America */}
          <path d="M 210,245 L 250,260 L 290,320 L 260,410 L 230,410 L 210,310 Z" />
          {/* Africa */}
          <path d="M 460,200 L 515,190 L 560,230 L 565,280 L 530,360 L 490,290 L 440,240 Z" />
          {/* Eurasia */}
          <path d="M 410,130 L 530,110 L 730,90 L 820,110 L 850,170 L 780,240 L 710,290 L 610,250 L 460,190 Z" />
          {/* Southeast Asia / Australia */}
          <path d="M 720,295 L 750,300 L 820,330 L 810,380 L 760,380 L 730,330 Z" />
        </g>

        {/* Dynamic Global Sea Trade Route Paths */}
        {/* Shanghai -> Los Angeles (Transpacific path) */}
        <path
          d="M 740,220 Q 560,140 180,210"
          fill="none"
          stroke="#1A1A1A"
          strokeWidth="1.2"
          strokeOpacity="0.25"
          strokeDasharray="3 3"
        />

        {/* Shanghai -> Rotterdam via Suez */}
        {suezSuezRouteActive && (
          <path
            d="M 740,220 Q 710,290 555,210 T 480,140"
            fill="none"
            stroke="#1A1A1A"
            strokeWidth="1.8"
            strokeOpacity="0.65"
          />
        )}

        {/* Shanghai -> Rotterdam via Cape of Good Hope */}
        {!suezSuezRouteActive && (
          <path
            d="M 740,220 Q 710,290 535,350 T 480,140"
            fill="none"
            stroke="#E94E33"
            strokeWidth="2.2"
            strokeOpacity="0.8"
          />
        )}

        {/* Direct Trade route indicator dots for micro-cargo ship simulation */}
        <circle cx={suezSuezRouteActive ? "580" : "550"} cy={suezSuezRouteActive ? "210" : "345"} r="3" fill={suezSuezRouteActive ? "#1A1A1A" : "#E94E33"}>
          <animate attributeName="opacity" values="0.3;1;0.3" dur="1.5s" repeatCount="indefinite" />
        </circle>

        {/* Active Disruption Highlight Circles (Radar Ping) */}
        {ports.map((port, idx) => {
          const disruption = getDisruptionForLocation(port.name);
          if (!disruption) return null;
          return (
            <g key={`ping-${idx}`}>
              <circle
                cx={port.x}
                cy={port.y}
                r={disruption.severity === 'critical' ? '22' : '15'}
                fill="#E94E33"
                fillOpacity="0.08"
              >
                <animate attributeName="r" values="8;22;8" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle
                cx={port.x}
                cy={port.y}
                r="3"
                fill="#E94E33"
              />
            </g>
          );
        })}

        {/* Port Elements / Icons */}
        {ports.map((port, idx) => {
          const disruption = getDisruptionForLocation(port.name);
          const hasDisruption = !!disruption;
          const isSelected = port.congestion > 50;

          return (
            <g
              key={idx}
              className="cursor-pointer group"
              onClick={() => onPortClick?.(port.name)}
            >
              <circle
                cx={port.x}
                cy={port.y}
                r={isSelected ? "6" : "4"}
                fill={hasDisruption ? "#E94E33" : "#1A1A1A"}
                stroke="#FAF9F5"
                strokeWidth="1"
                className="transition-all duration-300 group-hover:fill-[#E94E33]"
              />
              <text
                x={port.x + 8}
                y={port.y + 3}
                className="font-mono text-[9px] fill-[#1A1A1A]/50 group-hover:fill-[#1A1A1A] font-bold tracking-tight transition-colors pointer-events-none"
              >
                {port.name.replace('Port of ', '')}
              </text>
            </g>
          );
        })}

        {/* Vessels moving across paths */}
        {vessels.map((v) => {
          const isHovered = hoveredVessel === v.id;
          return (
            <g
              key={v.id}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredVessel(v.id)}
              onMouseLeave={() => setHoveredVessel(null)}
              onClick={() => onVesselClick?.(v.id)}
            >
              {/* Radar pulse for vessel */}
              <circle cx={v.x} cy={v.y} r="12" fill="#FAF9F5" stroke="#1A1A1A" strokeOpacity={isHovered ? "0.2" : "0"} strokeWidth="1" className="transition-all" />
              
              {/* Boat visual point */}
              <rect
                x={v.x - 5}
                y={v.y - 3}
                width="10"
                height="6"
                rx="0"
                fill={v.status.includes('Delayed') ? '#E94E33' : v.status.includes('Critical') ? '#E94E33' : '#1A1A1A'}
                stroke="#FAF9F5"
                strokeWidth="0.75"
              />
              
              {/* Ship pointer header */}
              <polygon
                points={`${v.x + 5},${v.y - 3} ${v.x + 8},${v.y} ${v.x + 5},${v.y + 3}`}
                fill={v.status.includes('Delayed') ? '#E94E33' : v.status.includes('Critical') ? '#E94E33' : '#1A1A1A'}
              />
            </g>
          );
        })}
      </svg>

      {/* Floating Legend Overlays */}
      <div className="absolute top-4 left-4 p-4 bg-white/95 border border-[#1A1A1A]/10 rounded-none flex flex-col gap-1.5 shadow-sm backdrop-blur-md">
        <h4 className="font-serif text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]/60">Network flow status</h4>
        <div className="flex flex-col sm:flex-row gap-x-4 gap-y-1 items-start sm:items-center">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-1 bg-[#E94E33] inline-block" />
            <span className="font-mono text-[9px] text-[#1A1A1A]/70 font-semibold">% Detour Option (Cape)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-1 bg-[#1A1A1A]/60 inline-block" />
            <span className="font-mono text-[9px] text-[#1A1A1A]/70 font-semibold">Standard active lane</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-[#E94E33] rounded-full inline-block" />
            <span className="font-mono text-[9px] text-[#1A1A1A]/70 font-semibold">Active warning hub</span>
          </div>
        </div>
      </div>

      {/* Hover Info Tooltip */}
      {hoveredVessel && (
        <div className="absolute bottom-4 left-4 max-w-xs p-4 bg-white/95 border border-[#1A1A1A]/20 rounded-none flex flex-col gap-1 pointer-events-none transition-all shadow-md backdrop-blur-md">
          {(() => {
            const v = vessels.find((x) => x.id === hoveredVessel);
            if (!v) return null;
            return (
              <>
                <div className="flex justify-between items-center border-b border-[#1A1A1A]/10 pb-1.5 mb-1.5">
                  <span className="font-serif text-xs font-bold text-[#1A1A1A] tracking-wide">{v.name}</span>
                  <Ship className="w-3.5 h-3.5 text-[#1A1A1A]/70" />
                </div>
                <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[10px] font-mono leading-normal text-[#1A1A1A]/80">
                  <span className="opacity-40">Route:</span>
                  <span className="font-bold">{v.route}</span>
                  <span className="opacity-40">Speed:</span>
                  <span>{v.speed}</span>
                  <span className="opacity-40">ETA:</span>
                  <span>{v.eta}</span>
                  <span className="opacity-40">Cargo:</span>
                  <span className="truncate block max-w-[120px] font-sans">{v.cargo}</span>
                  <span className="opacity-40">Status:</span>
                  <span className={`font-bold ${v.status.includes('Delayed') || v.status.includes('Critical') ? 'text-[#E94E33]' : 'text-[#3F5E4D]'}`}>
                    ● {v.status}
                  </span>
                </div>
              </>
            );
          })()}
        </div>
      )}

      {/* Top Right Active Disruption Notification */}
      <div className="absolute top-4 right-4 flex flex-col gap-1.5 items-end">
        {activeDisruptions.filter((d) => d.status === 'active').slice(0, 2).map((disrupt) => (
          <div
            key={disrupt.id}
            className={`px-3 py-1.5 rounded-none bg-white/95 border flex items-center gap-2 shadow-sm backdrop-blur-md transition-all ${
              disrupt.severity === 'critical' ? 'border-[#E94E33] text-[#E94E33]' : 'border-[#1A1A1A]/20 text-[#1A1A1A]/80'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5 animate-pulse" />
            <div className="flex flex-col">
              <span className="font-serif font-bold text-[10px] uppercase leading-none">{disrupt.title}</span>
              <span className="font-mono text-[8px] opacity-40 leading-none mt-1">{disrupt.location}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

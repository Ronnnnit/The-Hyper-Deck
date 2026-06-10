import React, { useState } from 'react';
import { Shield, Key, RefreshCw, UserCheck, CheckCircle, HelpCircle } from 'lucide-react';

interface SettingsPanelProps {
  selectedRole: 'executive' | 'logistics' | 'analyst';
  setSelectedRole: (v: 'executive' | 'logistics' | 'analyst') => void;
  shanghaiCongestion: number;
  setShanghaiCongestion: (v: number) => void;
  suezSuezRouteActive: boolean;
  setSuezSuezRouteActive: (v: boolean) => void;
}

export default function SettingsPanel({
  selectedRole,
  setSelectedRole,
  shanghaiCongestion,
  setShanghaiCongestion,
  suezSuezRouteActive,
  setSuezSuezRouteActive,
}: SettingsPanelProps) {
  const [apiKey, setApiKey] = useState('••••••••••••••••••••••••••••••••');
  const [guardianRerouteActive, setGuardianRerouteActive] = useState(true);
  const [guardianInventorySwaps, setGuardianInventorySwaps] = useState(true);
  const [savingKeys, setSavingKeys] = useState(false);

  const handleSaveKeys = (e: React.FormEvent) => {
    e.preventDefault();
    setSavingKeys(true);
    setTimeout(() => {
      setSavingKeys(false);
      alert("Enterprise security credentials updated & synchronized.");
    }, 800);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* 3-Column main options */}
      <div className="lg:col-span-3 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 border-b border-[#1A1A1A]/10 pb-5">
          <div>
            <span className="text-[9px] uppercase tracking-[0.25em] font-bold opacity-40 block mb-1">Control Operations Console</span>
            <h1 className="font-serif text-3xl font-light text-[#1A1A1A]">
              Workspace Settings.
            </h1>
            <p className="text-xs text-[#1A1A1A]/60 mt-1">
              Configure active user roles, edit live digital-twin parameters, and toggle model safety guardrails.
            </p>
          </div>
          <span className="font-mono text-[9px] text-[#1A1A1A]/65 bg-[#FAF9F5] border border-[#1A1A1A]/10 px-3 py-1 font-bold">
            OPERATOR PERMISSIONS GROUP: S-LEVEL
          </span>
        </div>

        {/* 1. Active Role Selection Cards */}
        <div className="space-y-3">
          <h3 className="font-serif text-lg text-[#1A1A1A]">
            Operator Command Identity
          </h3>
          <p className="text-xs text-[#1A1A1A]/50 font-mono tracking-tight pb-1.5">
            Selecting a command role updates layout priority biases across the active dashboards.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Role 1: Executive VP */}
            <div
              onClick={() => setSelectedRole('executive')}
              className={`p-5 rounded-none border flex flex-col justify-between cursor-pointer transition-colors ${
                selectedRole === 'executive'
                  ? 'bg-[#FAF9F5] border-[#1A1A1A] shadow-sm'
                  : 'bg-white border-[#1A1A1A]/10 hover:border-[#1A1A1A]/40'
              }`}
            >
              <div>
                <span className="font-mono text-[9px] text-[#3F5E4D] font-bold block uppercase tracking-wider mb-1">STRATEGIC</span>
                <h4 className="font-serif text-lg text-[#1A1A1A]">Executive VP</h4>
                <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-sans mt-2">
                  Focuses on financial margins, consolidated active risks logs, and global safety turnover KPIs.
                </p>
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono mt-5 pt-3 border-t border-[#1A1A1A]/5">
                <span className="text-[#1A1A1A]/40">LEVEL: EVP</span>
                {selectedRole === 'executive' && <span className="text-[#3F5E4D] font-bold">● Active Controller</span>}
              </div>
            </div>

            {/* Role 2: Logistics Director */}
            <div
              onClick={() => setSelectedRole('logistics')}
              className={`p-5 rounded-none border flex flex-col justify-between cursor-pointer transition-colors ${
                selectedRole === 'logistics'
                  ? 'bg-[#FAF9F5] border-[#1A1A1A] shadow-sm'
                  : 'bg-white border-[#1A1A1A]/10 hover:border-[#1A1A1A]/40'
              }`}
            >
              <div>
                <span className="font-mono text-[9px] text-[#1A1A1A] font-bold block uppercase tracking-wider mb-1">LOGISTICS</span>
                <h4 className="font-serif text-lg text-[#1A1A1A]">Logistics Tower</h4>
                <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-sans mt-2">
                  Focuses on world maps, shipping logistics speeds, temperature sensors, and carrier SLAs.
                </p>
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono mt-5 pt-3 border-t border-[#1A1A1A]/5">
                <span className="text-[#1A1A1A]/40">LEVEL: DIR</span>
                {selectedRole === 'logistics' && <span className="text-[#1A1A1A] font-bold">● Active Controller</span>}
              </div>
            </div>

            {/* Role 3: Senior AI Analyst */}
            <div
              onClick={() => setSelectedRole('analyst')}
              className={`p-5 rounded-none border flex flex-col justify-between cursor-pointer transition-colors ${
                selectedRole === 'analyst'
                  ? 'bg-[#FAF9F5] border-[#1A1A1A] shadow-sm'
                  : 'bg-white border-[#1A1A1A]/10 hover:border-[#1A1A1A]/40'
              }`}
            >
              <div>
                <span className="font-mono text-[9px] text-[#E94E33] font-bold block uppercase tracking-wider mb-1">ANALYSIS</span>
                <h4 className="font-serif text-lg text-[#1A1A1A]">Senior AI Analyst</h4>
                <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-sans mt-2">
                  Focuses on predictive demand curves, custom Sankey diagrams, model parameters, and XML integrations.
                </p>
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono mt-5 pt-3 border-t border-[#1A1A1A]/5">
                <span className="text-[#1A1A1A]/40">LEVEL: ANALYST</span>
                {selectedRole === 'analyst' && <span className="text-[#E94E33] font-bold">● Active Controller</span>}
              </div>
            </div>
          </div>
        </div>

        {/* 2. Interactive Digital Twin Parameter Overrides */}
        <div className="p-6 bg-white border border-[#1A1A1A]/10 shadow-sm space-y-5">
          <h3 className="font-serif text-lg text-[#1A1A1A] border-b border-[#1A1A1A]/5 pb-3">
            Digital Twin Real-Time Parameter Overrides
          </h3>
          <p className="text-xs text-[#1A1A1A]/60 leading-normal">Override live simulated global parameters to run instant stress testing scenarios:</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1.5">
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[11.5px] font-mono">
                <span className="text-[#1A1A1A]/50 font-bold uppercase tracking-wider">SHANGHAI CONGESTION OVERRIDE</span>
                <span className="font-bold text-[#E94E33]">{shanghaiCongestion}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={shanghaiCongestion}
                onChange={(e) => setShanghaiCongestion(Number(e.target.value))}
                className="w-full accent-[#E94E33] h-1 bg-[#FAF9F5] border border-[#1A1A1A]/10 rounded-none outline-none cursor-pointer"
              />
              <p className="text-[10px] font-mono text-[#1A1A1A]/40 leading-none mt-1">Adjusts ocean lanes delays and yard congestion coefficients.</p>
            </div>

            <div className="flex justify-between items-center p-4 bg-[#FAF9F5] border border-[#1A1A1A]/10">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[9px] text-[#1A1A1A]/50 uppercase tracking-widest font-bold">SUEZ MARITIME HAZARD ROUTING</span>
                <span className="font-serif text-sm font-light text-[#1A1A1A]">
                  {suezSuezRouteActive ? 'Direct Suez Lane' : 'Bypass Southern Cape'}
                </span>
              </div>
              <button
                onClick={() => setSuezSuezRouteActive(!suezSuezRouteActive)}
                className="px-4 py-2 bg-[#1A1A1A] hover:bg-[#333] text-white font-mono text-[9px] uppercase tracking-wider font-bold transition-colors cursor-pointer"
              >
                {suezSuezRouteActive ? 'Bypass Suez' : 'Reactivate Suez'}
              </button>
            </div>
          </div>
        </div>

        {/* 3. API Key credentials management form */}
        <div className="p-6 bg-white border border-[#1A1A1A]/10 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-[#1A1A1A]/5 pb-3">
            <Key className="w-4 h-4 text-[#1A1A1A]/60" />
            <h3 className="font-serif text-lg text-[#1A1A1A]">Security Keys & Instances API</h3>
          </div>

          <form onSubmit={handleSaveKeys} className="space-y-4 pt-1.5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[9.5px] text-[#1A1A1A]/50 uppercase tracking-widest font-bold mb-2">
                  GEMINI MODEL API KEY
                </label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="w-full bg-[#FAF9F5] border border-[#1A1A1A]/10 rounded-none px-3.5 py-3 text-xs font-mono text-[#1A1A1A] placeholder-[#1A1A1A]/30 focus:outline-none focus:border-[#1A1A1A]/50 transition-colors"
                  placeholder="ai_api_key_••••••••"
                />
              </div>
              <div>
                <label className="block font-mono text-[9.5px] text-[#1A1A1A]/50 uppercase tracking-widest font-bold mb-2">
                  ENTERPRISE DATALAKE URL
                </label>
                <input
                  type="text"
                  placeholder="https://lake-gate.supplymind.ai/v2"
                  className="w-full bg-[#FAF9F5] border border-[#1A1A1A]/10 rounded-none px-3.5 py-3 text-xs font-mono text-[#1A1A1A] placeholder-[#1A1A1A]/30 focus:outline-none focus:border-[#1A1A1A]/50 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingKeys}
              className="px-6 py-3 bg-[#1A1A1A] hover:bg-[#333] text-white font-mono font-bold text-[9px] uppercase tracking-widest transition-colors cursor-pointer"
            >
              {savingKeys ? (
                <div className="flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Synchronizing...</span>
                </div>
              ) : (
                <span>SAVE ENTERPRISE CREDENTIALS</span>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Right Column: Model guardrails toggles - solid dark page block */}
      <div className="lg:col-span-1 bg-[#1A1A1A] text-white p-6 shadow-md flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex items-center gap-2 border-b border-white/10 pb-4">
            <Shield className="w-4 h-4 text-[#3F5E4D]" />
            <h3 className="font-serif text-sm font-light tracking-wide text-white">Model Guardrails</h3>
          </div>

          <div className="space-y-4 text-[11px] font-mono select-none">
            {/* Toggle 1 */}
            <div className="p-4 bg-white/5 border border-white/10 rounded-none flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-white font-bold text-[10px] tracking-wide">AUTONOMOUS BYPASS</span>
                <span className="text-white/45 text-[9px] leading-tight">Instantly divert failing maritime routes.</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={guardianRerouteActive}
                  onChange={() => setGuardianRerouteActive(!guardianRerouteActive)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-white/10 rounded-full peer peer-checked:bg-[#3F5E4D] peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-[#1A1A1A] after:rounded-full after:h-4 after:w-4 after:transition-all pointer-events-none" />
              </label>
            </div>

            {/* Toggle 2 */}
            <div className="p-4 bg-white/5 border border-white/10 rounded-none flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-white font-bold text-[10px] tracking-wide">CAPITAL INDEX LOCK</span>
                <span className="text-white/45 text-[9px] leading-tight">Restrict warehouse carrying swap limits.</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={guardianInventorySwaps}
                  onChange={() => setGuardianInventorySwaps(!guardianInventorySwaps)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-white/10 rounded-full peer peer-checked:bg-[#3F5E4D] peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-[#1A1A1A]  after:rounded-full after:h-4 after:w-4 after:transition-all pointer-events-none" />
              </label>
            </div>
          </div>
        </div>

        {/* Audit footer */}
        <div className="pt-6 border-t border-white/10 mt-8">
          <div className="p-3 bg-white/5 border border-white/10 text-[#3F5E4D] rounded-none text-[9px] font-mono tracking-widest text-center flex items-center justify-center gap-1.5 font-bold">
            <CheckCircle className="w-3.5 h-3.5" /> GUARDIAN SECURITY V4 INTEGRITY
          </div>
        </div>
      </div>
    </div>
  );
}

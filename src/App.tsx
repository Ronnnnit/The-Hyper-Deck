import React, { useState } from 'react';
import {
  Compass, LayoutDashboard, Brain, Ship, Package, ShieldAlert,
  Sparkles, BarChart3, Settings, LogOut, LogIn, Navigation, RefreshCw, Activity, Layers
} from 'lucide-react';
import { SupplyChainState, DisruptionEvent, ExecutedAction } from './types';
import LandingPage from './components/LandingPage';
import LoginScreen from './components/LoginScreen';
import ExecOverview from './components/ExecOverview';
import LogisticsTower from './components/LogisticsTower';
import InventoryIntelligence from './components/InventoryIntelligence';
import DemandForecast from './components/DemandForecast';
import CopilotChat from './components/CopilotChat';
import Recommendations from './components/Recommendations';
import AnalyticsIntelligence from './components/AnalyticsIntelligence';
import RiskCenter from './components/RiskCenter';
import SettingsPanel from './components/SettingsPanel';

export default function App() {
  // Global React persistent simulation state
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true); // Logged in inside demo mode by default
  const [userEmail, setUserEmail] = useState<string>('executive@supplymind.ai');
  const [activeTab, setActiveTab] = useState<string>('landing'); // Default start on the breathtaking landing page!

  // Sliders parameters
  const [shanghaiCongestion, setShanghaiCongestion] = useState<number>(72);
  const [suezSuezRouteActive, setSuezSuezRouteActive] = useState<boolean>(false); // Cape bypass activated by default!
  const [promoSpend, setPromoSpend] = useState<number>(45);
  const [inventoryBufferDays, setInventoryBufferDays] = useState<number>(14);
  const [leadTimeFactor, setLeadTimeFactor] = useState<number>(1.2);
  const [selectedRole, setSelectedRole] = useState<'executive' | 'logistics' | 'analyst'>('executive');

  // Shared active disruptions list
  const [activeDisruptions, setActiveDisruptions] = useState<DisruptionEvent[]>([
    {
      id: 'disrupt-1',
      title: 'Yangtze delta harbor bottleneck backup',
      location: 'Shanghai, CN Harbor East',
      severity: 'critical',
      status: 'active',
      impactScore: 84,
      description: 'Yangtze local berth capacity limits are causing feed delays. Bulk carriers dwell times average 6.4 days.',
      type: 'port',
    },
    {
      id: 'disrupt-2',
      title: 'Aden security maritime hazard advisory',
      location: 'Suez shipping lane strait',
      severity: 'high',
      status: 'active',
      impactScore: 78,
      description: 'Persisting maritime hazard risks are inflating ocean direct insurance margins near Bab-el-Mandeb lanes.',
      type: 'canal',
    }
  ]);

  // Executed mitigations ledger history
  const [executedActions, setExecutedActions] = useState<ExecutedAction[]>([]);

  const handleExecuteMitigation = (actionName: string, cost: string, impact: string) => {
    const newAction: ExecutedAction = {
      id: `act-${Date.now()}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      action: actionName,
      cost: cost,
      impact: impact,
      outcome: 'success',
    };
    setExecutedActions([newAction, ...executedActions]);

    // If they execute Ningbo redirect, set Shanghai congestion state lower as simulated effect!
    if (actionName.includes('Ningbo')) {
      setShanghaiCongestion(35);
      setActiveDisruptions(prev => prev.map(d => d.id === 'disrupt-1' ? { ...d, status: 'mitigated' } : d));
    }
    // If they reroute Suez/Cape, trigger bypass toggle!
    if (actionName.includes('Cape') || actionName.includes('Redirect Suez')) {
      setSuezSuezRouteActive(false);
      setActiveDisruptions(prev => prev.map(d => d.id === 'disrupt-2' ? { ...d, status: 'mitigated' } : d));
    }
  };

  const handleMitigateDirect = (disruptionId: string) => {
    setActiveDisruptions(prev => prev.map(d => d.id === disruptionId ? { ...d, status: 'mitigated' } : d));
    
    // Auto populate action logs
    const target = activeDisruptions.find(d => d.id === disruptionId);
    if (target) {
      handleExecuteMitigation(
        `Automated bypass mitigation deployment for ${target.title}`,
        '$2,500 System compute cost',
        'Neutralizes direct regional backlog inflation'
      );
    }
  };

  const handleLogin = (email: string) => {
    setUserEmail(email);
    setIsLoggedIn(true);
    setActiveTab('executive'); // Direct entry to Exec Command Deck on login!
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  // Safe navigation fallback helper
  const navigateToTab = (tab: string) => {
    setActiveTab(tab);
  };

  // Security gate bypass
  if (!isLoggedIn) {
    return <LoginScreen onLoginSuccess={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#1A1A1A] flex flex-col font-sans select-none antialiased">
      {/* 1. Header Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#F9F8F6]/90 border-b border-[#1A1A1A]/10 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        {/* Left brand logo */}
        <div className="flex items-center gap-3.5 cursor-pointer" onClick={() => setActiveTab('landing')}>
          <div className="w-9 h-9 border border-[#1A1A1A]/60 flex items-center justify-center">
            <Compass className="w-4 h-4 text-[#1A1A1A] animate-spin-slow" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg italic font-light tracking-tight text-[#1A1A1A] leading-tight">SupplyMind AI</span>
            <span className="font-mono text-[8px] text-[#1A1A1A]/40 font-semibold uppercase tracking-[0.2em] leading-tight mt-0.5">Control Archival.04</span>
          </div>
        </div>

        {/* Middle tabs split category group */}
        <nav className="hidden xl:flex items-center gap-8 text-[11px] uppercase tracking-[0.15em] font-bold">
          {[
            { id: 'landing', label: 'Collection' },
            { id: 'executive', label: 'EVP Executive' },
            { id: 'logistics', label: 'Logistics Tower' },
            { id: 'inventory', label: 'Inventory Core' },
            { id: 'forecast', label: 'Forecast Lab' },
            { id: 'copilot', label: 'AI Co-Pilot' },
            { id: 'recommendations', label: 'Mitigations' },
            { id: 'analytics', label: 'Flow' },
            { id: 'risk', label: 'Risk Center' },
            { id: 'settings', label: 'Settings' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`transition-all cursor-pointer pb-1 ${
                activeTab === tab.id
                  ? 'border-b border-[#1A1A1A] text-[#1A1A1A]'
                  : 'text-[#1A1A1A]/40 hover:text-[#1A1A1A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Right user avatar card & Logout trigger */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end">
            <span className="font-mono text-[9px] text-[#1A1A1A] font-bold leading-none">{userEmail.split('@')[0].toUpperCase()}</span>
            <span className="font-mono text-[8px] text-[#1A1A1A]/40 mt-1.5 uppercase tracking-[0.1em] font-medium">{selectedRole.toUpperCase()} STANDARD</span>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 border border-[#1A1A1A]/10 hover:bg-[#1A1A1A]/5 text-[#1A1A1A] rounded transition-colors cursor-pointer"
            title="Disconnect identity terminal"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Mobile/Tablet Top Navigation Subbar */}
      <div className="xl:hidden flex items-center gap-2 py-2 px-4 bg-[#F2EFEA] border-b border-[#1A1A1A]/10 overflow-x-auto no-scrollbar scroll-smooth">
        {[
          { id: 'landing', label: 'Collection' },
          { id: 'executive', label: 'EVP' },
          { id: 'logistics', label: 'Logistics' },
          { id: 'inventory', label: 'Inventory' },
          { id: 'forecast', label: 'Forecast' },
          { id: 'copilot', label: 'Co-Pilot' },
          { id: 'recommendations', label: 'Mitigations' },
          { id: 'analytics', label: 'Flow' },
          { id: 'risk', label: 'Risk' },
          { id: 'settings', label: 'Settings' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-1 text-[9px] font-bold uppercase tracking-[0.1em] shrink-0 transition-colors ${
              activeTab === tab.id
                ? 'bg-[#1A1A1A] text-white'
                : 'text-[#1A1A1A]/50 bg-white/50 hover:bg-white border border-[#1A1A1A]/5'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 2. Main Tab Body Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-6 overflow-hidden">
        {activeTab === 'landing' && (
          <LandingPage
            onEnterApp={navigateToTab}
            activeDisruptions={activeDisruptions}
            shanghaiCongestion={shanghaiCongestion}
            suezSuezRouteActive={suezSuezRouteActive}
          />
        )}

        {activeTab === 'executive' && (
          <ExecOverview
            shanghaiCongestion={shanghaiCongestion}
            suezSuezRouteActive={suezSuezRouteActive}
            activeDisruptions={activeDisruptions}
            executedActions={executedActions}
            onNavigate={navigateToTab}
          />
        )}

        {activeTab === 'logistics' && (
          <LogisticsTower
            shanghaiCongestion={shanghaiCongestion}
            suezSuezRouteActive={suezSuezRouteActive}
            activeDisruptions={activeDisruptions}
            onNavigate={navigateToTab}
          />
        )}

        {activeTab === 'inventory' && (
          <InventoryIntelligence
            shanghaiCongestion={shanghaiCongestion}
            inventoryBufferDays={inventoryBufferDays}
          />
        )}

        {activeTab === 'forecast' && (
          <DemandForecast
            promoSpend={promoSpend}
            setPromoSpend={setPromoSpend}
            inventoryBufferDays={inventoryBufferDays}
            setInventoryBufferDays={setInventoryBufferDays}
            leadTimeFactor={leadTimeFactor}
            setLeadTimeFactor={setLeadTimeFactor}
          />
        )}

        {activeTab === 'copilot' && (
          <CopilotChat
            shanghaiCongestion={shanghaiCongestion}
            suezSuezRouteActive={suezSuezRouteActive}
            activeDisruptions={activeDisruptions}
            onExecuteMitigation={handleExecuteMitigation}
          />
        )}

        {activeTab === 'recommendations' && (
          <Recommendations
            shanghaiCongestion={shanghaiCongestion}
            suezSuezRouteActive={suezSuezRouteActive}
            executedActions={executedActions}
            onExecuteRecommendation={handleExecuteMitigation}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsIntelligence
            shanghaiCongestion={shanghaiCongestion}
            suezSuezRouteActive={suezSuezRouteActive}
          />
        )}

        {activeTab === 'risk' && (
          <RiskCenter
            activeDisruptions={activeDisruptions}
            shanghaiCongestion={shanghaiCongestion}
            suezSuezRouteActive={suezSuezRouteActive}
            onMitigateDisruption={handleMitigateDirect}
            onNavigate={navigateToTab}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsPanel
            selectedRole={selectedRole}
            setSelectedRole={setSelectedRole}
            shanghaiCongestion={shanghaiCongestion}
            setShanghaiCongestion={setShanghaiCongestion}
            suezSuezRouteActive={suezSuezRouteActive}
            setSuezSuezRouteActive={setSuezSuezRouteActive}
          />
        )}
      </main>

      {/* 3. Footer Branding */}
      <footer className="h-16 border-t border-[#1A1A1A]/10 bg-white/50 backdrop-blur-sm flex items-center px-8 justify-between text-[9px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A]">
        <div className="flex gap-8">
          <span className="opacity-40">Lat: 31.2304° N (SH)</span>
          <span className="opacity-40">Long: 121.4737° E</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-[#E94E33] animate-pulse"></div>
          <span>Sovereign Twin Active Feed</span>
        </div>
        <div className="hidden md:block opacity-40">Archival © 2026 — SupplyMind Studio</div>
      </footer>
    </div>
  );
}

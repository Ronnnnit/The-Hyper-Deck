import React, { useState, useEffect, useRef } from 'react';
import { Brain, Send, HelpCircle, FileText, Check, Award, ShieldAlert, Navigation, ArrowRight, Download, Eye, Terminal } from 'lucide-react';
import { DisruptionEvent, ChatMessage } from '../types';

interface CopilotChatProps {
  shanghaiCongestion: number;
  suezSuezRouteActive: boolean;
  activeDisruptions: DisruptionEvent[];
  onExecuteMitigation: (actionName: string, cost: string, impact: string) => void;
}

export default function CopilotChat({
  shanghaiCongestion,
  suezSuezRouteActive,
  activeDisruptions,
  onExecuteMitigation,
}: CopilotChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      timestamp: '14:20',
      text: 'Greetings. I am your Sovereign Supply Chain intelligence co-pilot. I am monitoring maritime lanes, hub backlog states, and regional inventory heat levels. How can I guide operational decisions today?',
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  // Right sidebar high-fidelity intelligence panel details
  const [activeAnalysis, setActiveAnalysis] = useState({
    title: 'Shanghai Port Congestion Study',
    confidence: 94,
    leadTimeImpact: '+8.2 Days Average Delay',
    alternatives: 'Suez redirect or Transpacific rail split',
    reasoning: [
      'High container backlog at Shanghai (Severity currently 72%)',
      'Feeder vessels queuing for berth allocation increased to 48 ships',
      'Port turnaround index has exceeded standard boundaries by 42%',
    ],
    rootCause: 'Labor limits at critical hubs combined with seasonal weather disturbances.',
    resolved: false,
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const triggerPresetScenario = (scenarioType: 'shanghai' | 'suez' | 'safetystock') => {
    setIsTyping(true);
    let userPromptText = '';
    let responseText = '';
    let analysisPayload = { ...activeAnalysis };

    if (scenarioType === 'shanghai') {
      userPromptText = 'Analyze Shanghai Port congestion and compute alternate coastal delivery routes.';
      responseText = 'ALERT: Shanghai congestion level is verified at 72%. Cargo aboard COSCO DELTA is facing an estimated 8-day delay limit. I recommend immediate routing mitigations to bypass wait zones.';
      analysisPayload = {
        title: 'Shanghai Port Congestion Study',
        confidence: 94,
        leadTimeImpact: '+8.2 Days Average Delay',
        alternatives: 'Reroute to Port of Ningbo-Zhoushan or activate Inter-modal rail splits',
        reasoning: [
          'Direct feeder dwell times increased from 2.1 to 6.4 days',
          'Export container density exceeds optimum operating capacity by 18%',
          'Peak volume from consumer demand cycles colliding with local yard restructuring',
        ],
        rootCause: 'High container backlog at Shanghai berth structures + custom clearance buffer strain.',
        resolved: false,
      };
    } else if (scenarioType === 'suez') {
      userPromptText = 'Compare Suez Route efficiency against Cape of Good Hope transit with current risks.';
      responseText = suezSuezRouteActive 
        ? 'Suez canal routing is currently active. However, elevated safety risks are inflating insurance premiums by 14%. Diverting to the Cape of Good Hope route secures passage integrity, and although it adds 10 days, it avoids flash bottlenecks.'
        : 'Suez bypass is active. Vessels are routing via Cape of Good Hope. This maintains continuous cargo transit safety. Alternate inter-region stock swaps can offset the added +10 day sailing buffer.';
      analysisPayload = {
        title: 'Suez Cape Transit Route Study',
        confidence: 89,
        leadTimeImpact: '+10.5 Days Transit Mileage Offset',
        alternatives: 'Maintain Cape of Good Hope or launch Air Freight priority for High-margin units',
        reasoning: [
          'Premium cargo insurance costs on Suez lanes risen by $12,500/day',
          'Predictive route models show Cape passage guarantees 100% safety metrics',
          'Fleet carrier schedules successfully re-baselined to absorb extra mileage',
        ],
        rootCause: 'Geopolitical security advisories on Bab-el-Mandeb strait.',
        resolved: !suezSuezRouteActive,
      };
    } else {
      userPromptText = 'Identify optimization rules for regional warehouse safety stock buffers.';
      responseText = 'Optimization complete: Raising regional safety stock levels from 14 to 18 days for high-velocity SKUs provides 98.4% service continuity assurance during ocean lane disruptions.';
      analysisPayload = {
        title: 'Safety Stock Buffer Analysis',
        confidence: 91,
        leadTimeImpact: 'Increases warehouse carrying expense by 3.5%',
        alternatives: 'Implement cross-region stock swaps to keep capital liquid',
        reasoning: [
          'Direct protection against volatile lead-times from APAC',
          'Protects high-velocity consumer electronics items from stock-out risks',
          'Integrates real-time demand forecast confidence bounds as dynamic thresholds',
        ],
        rootCause: 'Unpredictable maritime lead times necessitates flexible hub inventories.',
        resolved: false,
      };
    }

    const newMessages = [...messages, {
      id: `user-${Date.now()}`,
      sender: 'user' as const,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: userPromptText
    }];

    setMessages(newMessages);

    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: `assistant-${Date.now()}`,
        sender: 'assistant' as const,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: responseText,
        relatedInsight: {
          title: analysisPayload.title,
          metrics: analysisPayload.leadTimeImpact,
          details: analysisPayload.alternatives,
          recommendation: 'Execute Inter-region stock swap & alternate harbor redirect',
          confidence: analysisPayload.confidence,
          delayImpact: analysisPayload.leadTimeImpact,
        }
      }]);
      setActiveAnalysis(analysisPayload);
      setIsTyping(false);
    }, 1200);
  };

  const handleCustomSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userText = inputText;
    setInputText('');

    const newMessages = [...messages, {
      id: `user-${Date.now()}`,
      sender: 'user' as const,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: userText
    }];

    setMessages(newMessages);
    setIsTyping(true);

    setTimeout(() => {
      let reply = "Processing intelligence query... I have analyzed your prompt against the live supply digital twin data. Current parameters show stable operations outside Shanghai's active port delay limits. Would you like me to run a scenario simulation for this?";
      let analysisPayload = { ...activeAnalysis };

      if (userText.toLowerCase().includes('shanghai') || userText.toLowerCase().includes('congestion')) {
        reply = `The digital twin identifies high berth utilization of ${shanghaiCongestion}% at Shanghai. Direct lead times for electronics components are elevated. I recommend triggering a mitigation scenario.`;
        analysisPayload = {
          title: 'Shanghai Congestion Query Response',
          confidence: 93,
          leadTimeImpact: '+8.2 Days delay',
          alternatives: 'Ningbo redirect or Air priority option',
          reasoning: [
            'Berth dwell times hit historical peaks',
            'Transit delays are propagating to Americas hubs',
          ],
          rootCause: 'Port bottlenecks outstripping handling capacity.',
          resolved: false,
        };
      } else if (userText.toLowerCase().includes('suez') || userText.toLowerCase().includes('cape')) {
        reply = suezSuezRouteActive 
          ? "Suez shipping lanes are operational but carry persistent risk rating. Divesting maritime volume ensures continuous path safety."
          : "Suez bypass is active. Cape passage is stable. Transitioning to Cape route has successfully neutralized direct risk factors, saving $45k daily in potential emergency delays.";
        analysisPayload = {
          title: 'Suez Canal vs Cape Passage Analytics',
          confidence: 90,
          leadTimeImpact: '+10 Days Sailing Time',
          alternatives: 'Air freight substitution for urgent parts',
          reasoning: [
            'Security vectors avoided completely',
            'Maritime logistics schedules consolidated',
          ],
          rootCause: 'Lane security diversification.',
          resolved: !suezSuezRouteActive,
        };
      }

      setMessages(prev => [...prev, {
        id: `assistant-${Date.now()}`,
        sender: 'assistant' as const,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: reply,
      }]);
      setActiveAnalysis(analysisPayload);
      setIsTyping(false);
    }, 1200);
  };

  const handleExportMemo = () => {
    const content = `SUPPLYMIND AI - EXECUTIVE DECISION MEMORANDUM\n` +
      `==================================================\n` +
      `Date: ${new Date().toLocaleDateString()}\n` +
      `Topic: ${activeAnalysis.title}\n` +
      `Confidence Index: ${activeAnalysis.confidence}%\n` +
      `Lead Time Impact: ${activeAnalysis.leadTimeImpact}\n` +
      `Recommended Route Alternative: ${activeAnalysis.alternatives}\n\n` +
      `EXPRERT ROOT CAUSE ANALYSIS:\n` +
      `${activeAnalysis.rootCause}\n\n` +
      `KEY REASONING BULLETS:\n` +
      activeAnalysis.reasoning.map(b => `- ${b}`).join('\n') +
      `\n\n==================================================\n` +
      `AUTHORED BY SUPPLYMIND AGENTIC ADVISOR DECON v3.4\n`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `SupplyMind_Decision_Memo_${activeAnalysis.title.replace(/\s+/g, '_')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-140px)]">
      {/* Sidebar: Chat History */}
      <div className="lg:col-span-1 bg-white border border-[#1A1A1A]/10 shadow-sm p-4 flex flex-col gap-4">
        <div className="flex items-center gap-2 border-b border-[#1A1A1A]/10 pb-3">
          <Terminal className="w-4 h-4 text-[#1A1A1A]/70" />
          <h3 className="font-serif text-sm font-light text-[#1A1A1A]">Decision Labs</h3>
        </div>

        <div className="flex flex-col gap-3 overflow-y-auto max-h-[220px] lg:max-h-none flex-1 no-scrollbar">
          <button
            onClick={() => triggerPresetScenario('shanghai')}
            className="w-full text-left p-3.5 rounded-none border-l-2 border-l-[#E94E33] border border-[#1A1A1A]/10 bg-[#FAF9F5] hover:bg-[#F3EFE9] transition-colors cursor-pointer"
          >
            <span className="font-serif text-xs font-light text-[#1A1A1A] block truncate uppercase">Shanghai Port Flow</span>
            <span className="font-mono text-[9px] text-[#1A1A1A]/50 tracking-widest font-bold">ACTIVE DELAY: 72%</span>
          </button>

          <button
            onClick={() => triggerPresetScenario('suez')}
            className={`w-full text-left p-3.5 rounded-none border hover:bg-[#F3EFE9] transition-colors cursor-pointer ${
              !suezSuezRouteActive 
                ? 'border-l-2 border-l-[#3F5E4D] border-[#1A1A1A]/10 bg-[#FAF9F5]' 
                : 'border-[#1A1A1A]/10 bg-white'
            }`}
          >
            <span className="font-serif text-xs font-light text-[#1A1A1A] block truncate uppercase">Suez bypass detour</span>
            <span className="font-mono text-[9px] text-[#1A1A1A]/50 tracking-widest font-bold">
              {suezSuezRouteActive ? 'RISK EVALUATION' : 'MITIGATION ACTIVE'}
            </span>
          </button>

          <button
            onClick={() => triggerPresetScenario('safetystock')}
            className="w-full text-left p-3.5 rounded-none border border-[#1A1A1A]/10 hover:bg-[#F3EFE9] transition-colors bg-white cursor-pointer"
          >
            <span className="font-serif text-xs font-light text-[#1A1A1A] block truncate uppercase">Safety Stock Opt</span>
            <span className="font-mono text-[9px] text-[#1A1A1A]/50 tracking-widest font-bold">ALGORITHM MATRIX</span>
          </button>
        </div>

        {/* Suggestion prompts panel */}
        <div className="bg-[#FAF9F5] p-4.5 border border-[#1A1A1A]/10 text-[10px] text-[#1A1A1A]/70 font-mono space-y-1.5">
          <span className="text-[#1A1A1A]/40 font-bold block uppercase tracking-widest">🚀 ADVISOR TOPICS</span>
          <p className="leading-relaxed leading-normal">Click any scenario above or query the advisor directly for continuous core supply safety recommendations.</p>
        </div>
      </div>

      {/* Main Chat Deck */}
      <div className="lg:col-span-2 bg-white border border-[#1A1A1A]/10 shadow-sm p-5 flex flex-col justify-between overflow-hidden">
        {/* Chat log block */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4 no-scrollbar">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-4 border text-xs leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-[#E94E33]/5 border-[#E94E33]/20 text-[#1A1A1A]'
                  : 'bg-[#FAF9F5] border-[#1A1A1A]/10 text-[#1A1A1A]/80'
              }`}>
                {m.sender === 'assistant' && (
                  <div className="flex items-center gap-1.5 mb-2.5 pb-2 border-b border-[#1A1A1A]/5">
                    <span className="w-1.5 h-1.5 bg-[#E94E33] rounded-full animate-pulse" />
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#E94E33] font-bold">SUPPLYMIND ADVISOR Core</span>
                    <span className="font-mono text-[8px] text-[#1A1A1A]/40 block ml-auto">{m.timestamp}</span>
                  </div>
                )}
                
                <p className="font-sans leading-relaxed text-[#1A1A1A]/95">{m.text}</p>

                {/* Embedded dynamic card if message has related insights */}
                {m.relatedInsight && (
                  <div className="mt-4 p-4 bg-white border border-[#1A1A1A]/10 space-y-3 font-mono text-[11px] text-[#1A1A1A]">
                    <div className="flex justify-between items-center text-[#1A1A1A] font-sans font-bold">
                      <span className="font-serif font-light text-sm">{m.relatedInsight.title}</span>
                      <span className="text-[#E94E33] font-mono text-[9px] font-bold">● {m.relatedInsight.metrics}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-[10px] pt-1.5 border-t border-[#1A1A1A]/5">
                      <div>
                        <span className="text-[#1A1A1A]/40 block font-bold uppercase tracking-wider text-[8px]">PROPOSED ROUTE:</span>
                        <span className="text-[#1A1A1A]/80 font-semibold">{m.relatedInsight.details}</span>
                      </div>
                      <div>
                        <span className="text-[#1A1A1A]/40 block font-bold uppercase tracking-wider text-[8px]">CONFIDENCE INDEX:</span>
                        <span className="text-[#3F5E4D] font-bold">{m.relatedInsight.confidence}%</span>
                      </div>
                    </div>
                    {/* Execution trigger */}
                    <button
                      onClick={() => {
                        onExecuteMitigation(
                          `Alternate Redirect via ${m.relatedInsight!.details.split(' or ')[0]}`,
                          '$4,200/Vessel',
                          'Saves +4.1 Days Delay'
                        );
                        alert("Mitigation action executed via digital twin! View in executed history.");
                      }}
                      className="w-full text-center py-2.5 bg-[#1A1A1A] hover:bg-[#333] text-white font-mono font-bold text-[9px] uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      EXECUTE MITIGATION LAUNCH NOW
                    </button>
                  </div>
                )}

                {m.sender === 'user' && (
                  <span className="font-mono text-[8px] text-[#1A1A1A]/40 block text-right mt-2">{m.timestamp}</span>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="p-3 bg-[#FAF9F5] border border-[#1A1A1A]/10 flex items-center gap-2">
                <div className="w-1 h-1 bg-[#1A1A1A]/80 rounded-full animate-bounce" />
                <div className="w-1 h-1 bg-[#1A1A1A]/80 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-1 h-1 bg-[#1A1A1A]/80 rounded-full animate-bounce [animation-delay:0.4s]" />
                <span className="font-mono text-[9px] text-[#1A1A1A]/50 font-semibold tracking-wider">ADVISOR COMPUTING ALTERNATIVES...</span>
              </div>
            </div>
          )}
          <div ref={scrollRef} />
        </div>

        {/* Input area Form */}
        <form onSubmit={handleCustomSend} className="relative flex items-center gap-2 pt-3 border-t border-[#1A1A1A]/10">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type routing questions or mitigation scripts... (e.g., 'Analyze Shanghai congestion')"
            className="flex-1 bg-[#FAF9F5] border border-[#1A1A1A]/10 rounded-none px-3.5 py-3 text-xs font-sans text-[#1A1A1A] placeholder-[#1A1A1A]/30 focus:outline-none focus:border-[#1A1A1A]/50 transition-colors"
          />
          <button
            type="submit"
            className="p-3 bg-[#1A1A1A] hover:bg-[#333] text-white rounded-none flex items-center justify-center transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Right Column: Intelligence vectors - solid dark page slab */}
      <div className="lg:col-span-1 bg-[#1A1A1A] text-white p-6 shadow-md flex flex-col justify-between overflow-y-auto no-scrollbar">
        <div className="space-y-6">
          <div className="border-b border-white/10 pb-4 flex justify-between items-center">
            <h3 className="font-serif text-sm font-light tracking-wide text-white">Vectors</h3>
            <span className="px-2 py-0.5 border border-white/10 text-white/50 font-mono text-[8px] uppercase tracking-widest font-bold">MODEL G8-V4</span>
          </div>

          {/* Model confidence circular gauge */}
          <div className="bg-white/5 border border-white/10 p-5 rounded-none text-center space-y-3">
            <span className="font-mono text-[9px] text-white/40 block uppercase tracking-widest font-bold">CONFIDENCE COEFFICIENT</span>
            <div className="relative inline-flex items-center justify-center h-20 w-20">
              <svg className="w-full h-full" viewBox="0 0 36 36">
                <path
                  className="fill-none stroke-white/10"
                  strokeWidth="2.5"
                  strokeDasharray="100, 100"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="fill-none stroke-[#E94E33]"
                  strokeWidth="2.5"
                  strokeDasharray={`${activeAnalysis.confidence}, 100`}
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute text-center">
                <span className="font-serif font-light text-lg text-white">{activeAnalysis.confidence}%</span>
              </div>
            </div>
            <span className="font-mono text-[8px] text-[#3F5E4D] block uppercase tracking-widest font-bold">Validation Certified</span>
          </div>

          {/* Reasoning bullets */}
          <div className="space-y-3.5 text-[11px] font-sans">
            <span className="font-mono text-[9px] text-white/40 block uppercase tracking-widest font-bold">REASONING CORE</span>
            {activeAnalysis.reasoning.map((b, idx) => (
              <div key={idx} className="flex gap-2 p-3 bg-white/5 border border-white/5">
                <Check className="w-3.5 h-3.5 text-white/60 shrink-0 mt-0.5" />
                <p className="text-white/80 leading-normal text-[10px]">{b}</p>
              </div>
            ))}
          </div>

          {/* Root cause breakdown */}
          <div className="space-y-2 text-[11px] font-sans">
            <span className="font-mono text-[9px] text-white/40 block uppercase tracking-widest font-bold">ROOT CAUSE BREAKDOWN</span>
            <p className="p-3 bg-white/5 border border-white/5 leading-relaxed text-white/60 text-[10.5px]">
              {activeAnalysis.rootCause}
            </p>
          </div>
        </div>

        {/* Action button to export memorandum */}
        <button
          onClick={handleExportMemo}
          className="mt-8 w-full py-3 bg-white text-[#1A1A1A] hover:bg-white/90 font-mono font-bold text-[10px] uppercase tracking-widest transition-colors cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>DOWNLOAD DECISION MEMO</span>
        </button>
      </div>
    </div>
  );
}

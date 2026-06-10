export interface SupplyChainState {
  shanghaiCongestion: number;
  suezSuezRouteActive: boolean;
  promoSpend: number;
  leadTimeFactor: number;
  inventoryBufferDays: number;
  selectedRole: 'executive' | 'logistics' | 'analyst';
  themeClass: string;
  isLoggedIn: boolean;
  userEmail: string;
  activeDisruptions: DisruptionEvent[];
  executedActions: ExecutedAction[];
}

export interface DisruptionEvent {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  location: string;
  impactScore: number;
  status: 'active' | 'mitigated' | 'resolved';
  description: string;
  type: 'port' | 'weather' | 'canal' | 'carrier';
}

export interface ExecutedAction {
  id: string;
  time: string;
  action: string;
  impact: string;
  cost: string;
  outcome: 'success' | 'pending';
}

export interface ForecastDataPoint {
  month: string;
  historical: number | null;
  forecast: number | null;
  confidenceMin: number | null;
  confidenceMax: number | null;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  text: string;
  relatedInsight?: {
    title: string;
    metrics: string;
    details: string;
    recommendation: string;
    confidence: number;
    delayImpact: string;
  };
}

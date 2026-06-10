import React, { useState } from 'react';
import { ShieldCheck, ArrowRight, Lock, Mail, Server, Compass } from 'lucide-react';

interface LoginScreenProps {
  onLoginSuccess: (email: string) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [email, setEmail] = useState('executive@supplymind.ai');
  const [password, setPassword] = useState('••••••••••••');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess(email);
    }, 1100);
  };

  return (
    <div className="relative min-h-screen bg-[#F9F8F6] text-[#1A1A1A] flex items-center justify-center overflow-hidden font-sans">
      {/* Editorial Watermark */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[180px] font-serif leading-[0.8] tracking-tighter opacity-[0.02] select-none pointer-events-none uppercase">
        ARCHIVAL
      </div>

      <div className="relative w-full max-w-md mx-4 z-10">
        {/* Upper Brand Icon */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 border border-[#1A1A1A]/40 bg-white flex items-center justify-center mb-3">
            <Compass className="w-6 h-6 text-[#1A1A1A] animate-spin-slow" />
          </div>
          <h1 className="font-serif text-3xl font-light italic text-[#1A1A1A]">SupplyMind AI</h1>
          <p className="font-mono text-[9px] text-[#1A1A1A]/50 mt-1 uppercase tracking-[0.2em] font-semibold">Sovereign Supply Intelligence</p>
        </div>

        {/* Dynamic Card Container */}
        <div className="bg-white border border-[#1A1A1A]/10 p-8 shadow-sm rounded-none">
          <div className="mb-6 border-b border-[#1A1A1A]/10 pb-4">
            <h2 className="font-serif text-xl font-light text-[#1A1A1A]">Access Intelligence</h2>
            <p className="text-xs text-[#1A1A1A]/60 mt-1 font-sans">Provide authorized credentials to authorize twin operations.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-mono text-[10px] text-[#1A1A1A]/60 uppercase tracking-widest font-bold mb-1.5" htmlFor="email">
                OPERATOR IDENTITY EMAIL
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 w-4 h-4 text-[#1A1A1A]/45" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#F9F8F6] border border-[#1A1A1A]/10 rounded-none pl-10 pr-4 py-2 text-xs font-mono text-[#1A1A1A] placeholder-[#1A1A1A]/30 focus:outline-none focus:border-[#1A1A1A]/50 transition-colors"
                  placeholder="name@supplymind.ai"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[10px] text-[#1A1A1A]/60 uppercase tracking-widest font-bold mb-1.5" htmlFor="password">
                ACCESS CIPHER
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 w-4 h-4 text-[#1A1A1A]/45" />
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#F9F8F6] border border-[#1A1A1A]/10 rounded-none pl-10 pr-4 py-2 text-xs font-mono text-[#1A1A1A] placeholder-[#1A1A1A]/30 focus:outline-none focus:border-[#1A1A1A]/50 transition-colors"
                  placeholder="••••••••••••"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono select-none pt-1">
              <label className="flex items-center gap-2 text-[#1A1A1A]/60 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded-none accent-[#1A1A1A] bg-[#F9F8F6] border-[#1A1A1A]/10" />
                <span>Remember Operator</span>
              </label>
              <a href="#reset" className="text-[#1A1A1A]/80 hover:underline">Forgot Cipher?</a>
            </div>

            {/* Auth Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1A1A1A] text-white font-serif italic font-light text-sm py-3 px-4 rounded-none flex items-center justify-center gap-2 hover:bg-[#333] transition-colors mt-6 cursor-pointer"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Configuring Workspace...</span>
                </>
              ) : (
                <>
                  <span>Initialize Terminal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>

          {/* Social Sign In Divider */}
          <div className="relative my-6 flex items-center justify-center">
            <span className="absolute inset-x-0 h-[1px] bg-[#1A1A1A]/10" />
            <span className="relative bg-white px-3 py-0.5 text-[9px] font-mono text-[#1A1A1A]/40 uppercase tracking-widest font-bold">
              OR FEDERATED SSO
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onLoginSuccess('executive@google-sso.ai')}
              className="px-3 py-2 border border-[#1A1A1A]/15 hover:bg-[#1A1A1A]/5 flex items-center justify-center gap-2 text-[10px] font-mono text-[#1A1A1A]/80 transition-colors cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E94E33]"></span>
              <span>Google Enterprise</span>
            </button>
            <button
              type="button"
              onClick={() => onLoginSuccess('executive@saml-sso.ai')}
              className="px-3 py-2 border border-[#1A1A1A]/15 hover:bg-[#1A1A1A]/5 flex items-center justify-center gap-2 text-[10px] font-mono text-[#1A1A1A]/80 transition-colors cursor-pointer"
            >
              <Server className="w-3.5 h-3.5 text-[#3F5E4D]" />
              <span>SAML SSO</span>
            </button>
          </div>
        </div>

        {/* Quick Demo Assist */}
        <div className="mt-4 p-3 bg-[#3F5E4D]/10 border border-[#3F5E4D]/20 text-[#3F5E4D] rounded-none text-center">
          <p className="text-[11px] font-mono">
            💡 <strong className="font-semibold">Prototype Assist:</strong> Click Google or SAML SSO to bypass the security gate instantly.
          </p>
        </div>

        {/* Elegant Footer */}
        <div className="flex justify-between items-center mt-12 text-[10px] font-mono text-[#1A1A1A]/40 border-t border-[#1A1A1A]/10 pt-4">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-[#3F5E4D]" /> SECURE TUNNEL
          </span>
          <span>COMPLIANCE V2.18</span>
        </div>
      </div>
    </div>
  );
}

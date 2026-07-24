import React, { useState } from 'react';
import { BulletEnhanceResult } from '../types';
import { 
  Zap, 
  Sparkles, 
  Copy, 
  Check, 
  Loader2, 
  TrendingUp, 
  Users, 
  Target, 
  ArrowRight,
  HelpCircle
} from 'lucide-react';

const QUICK_EXAMPLES = [
  'Managed customer support tickets and solved client problems',
  'Created social media posts and digital marketing campaigns',
  'Developed REST APIs using React and Node.js for backend',
  'Led daily standups and sprint planning for engineering team',
  'Optimized SQL database queries for faster response times',
  'Wrote technical documentation for developer onboarding',
];

export const BulletEnhancer: React.FC = () => {
  const [rawBullet, setRawBullet] = useState('');
  const [targetRole, setTargetRole] = useState('Senior Software Engineer');
  const [industry, setIndustry] = useState('Technology');
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [result, setResult] = useState<BulletEnhanceResult | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleEnhance = async (inputTask?: string) => {
    const textToEnhance = inputTask || rawBullet;
    if (!textToEnhance.trim()) {
      setErrorMsg('Please enter or select a raw responsibility bullet point.');
      return;
    }

    setErrorMsg(null);
    setIsEnhancing(true);

    try {
      const response = await fetch('/api/ai/enhance-bullet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawBullet: textToEnhance,
          targetRole,
          industry,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to enhance bullet point');
      }

      const data: BulletEnhanceResult = await response.json();
      setResult(data);
    } catch (err: any) {
      setErrorMsg(err.message || 'Error communicating with Gemini AI');
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-2xl p-5 shadow-lg relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-amber-400" />
              <h2 className="text-lg font-bold text-white">Mode C: X-Y-Z Bullet Point Enhancer</h2>
            </div>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl">
              Turn raw, passive job responsibilities (e.g. <em>"Managed customer tickets"</em>) into 3 high-impact, action-oriented resume bullets formatted with the Google X-Y-Z formula.
            </p>
          </div>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-300 text-xs">
          {errorMsg}
        </div>
      )}

      {/* Input Form */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 shadow-sm">
        <div>
          <label className="block text-xs font-semibold text-slate-200 mb-1.5">
            Raw Task or Job Responsibility *
          </label>
          <textarea
            rows={3}
            value={rawBullet}
            onChange={(e) => setRawBullet(e.target.value)}
            placeholder="e.g. Managed customer support tickets and helped clients resolve software bugs"
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-amber-500 leading-relaxed"
          />
        </div>

        {/* Quick Example Chips */}
        <div>
          <span className="text-[11px] font-medium text-slate-400 block mb-2">Try a sample raw task:</span>
          <div className="flex flex-wrap gap-2">
            {QUICK_EXAMPLES.map((ex, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setRawBullet(ex);
                  handleEnhance(ex);
                }}
                className="text-[11px] px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700 transition-colors"
              >
                "{ex}"
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div>
            <label className="block text-[11px] font-medium text-slate-400 mb-1">Target Role Context</label>
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="e.g. Senior Software Engineer"
              className="w-full px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-100"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-slate-400 mb-1">Industry Context</label>
            <input
              type="text"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              placeholder="e.g. FinTech / SaaS"
              className="w-full px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-100"
            />
          </div>
        </div>

        <button
          id="btn-generate-enhanced-bullets"
          onClick={() => handleEnhance()}
          disabled={isEnhancing}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-slate-950 font-bold text-xs shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          {isEnhancing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
              <span>Generating 3 High-Impact Versions...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>Generate 3 High-Impact Versions</span>
            </>
          )}
        </button>
      </div>

      {/* Results Display */}
      {result && (
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between text-xs text-slate-400 px-1">
            <span className="font-semibold text-slate-200">Action Verb Used: <strong className="text-amber-400">{result.actionVerbUsed}</strong></span>
            <span>{result.keyTakeaway}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Version 1: Metric-Focused */}
            <div className="bg-slate-900 border border-amber-500/30 rounded-xl p-4 flex flex-col justify-between space-y-3 relative group">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-amber-400 font-bold text-xs">
                  <span className="flex items-center space-x-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>1. Metric-Focused</span>
                  </span>
                  <span className="text-[10px] bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">Quantified</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed font-sans bg-slate-950 p-3 rounded-lg border border-slate-800">
                  {result.metricFocused}
                </p>
              </div>

              <button
                onClick={() => handleCopy(result.metricFocused, 'metric')}
                className="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 flex items-center justify-center space-x-1.5 transition-colors"
              >
                {copiedKey === 'metric' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                <span>{copiedKey === 'metric' ? 'Copied!' : 'Copy Metric Version'}</span>
              </button>
            </div>

            {/* Version 2: Leadership & Process */}
            <div className="bg-slate-900 border border-indigo-500/30 rounded-xl p-4 flex flex-col justify-between space-y-3 relative group">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-indigo-400 font-bold text-xs">
                  <span className="flex items-center space-x-1">
                    <Users className="w-3.5 h-3.5" />
                    <span>2. Leadership & Process</span>
                  </span>
                  <span className="text-[10px] bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">Ownership</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed font-sans bg-slate-950 p-3 rounded-lg border border-slate-800">
                  {result.leadershipFocused}
                </p>
              </div>

              <button
                onClick={() => handleCopy(result.leadershipFocused, 'leadership')}
                className="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 flex items-center justify-center space-x-1.5 transition-colors"
              >
                {copiedKey === 'leadership' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                <span>{copiedKey === 'leadership' ? 'Copied!' : 'Copy Leadership Version'}</span>
              </button>
            </div>

            {/* Version 3: Concise & Direct */}
            <div className="bg-slate-900 border border-cyan-500/30 rounded-xl p-4 flex flex-col justify-between space-y-3 relative group">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-cyan-400 font-bold text-xs">
                  <span className="flex items-center space-x-1">
                    <Target className="w-3.5 h-3.5" />
                    <span>3. Concise & Direct</span>
                  </span>
                  <span className="text-[10px] bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">High Density</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed font-sans bg-slate-950 p-3 rounded-lg border border-slate-800">
                  {result.conciseDirect}
                </p>
              </div>

              <button
                onClick={() => handleCopy(result.conciseDirect, 'concise')}
                className="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 flex items-center justify-center space-x-1.5 transition-colors"
              >
                {copiedKey === 'concise' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                <span>{copiedKey === 'concise' ? 'Copied!' : 'Copy Concise Version'}</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

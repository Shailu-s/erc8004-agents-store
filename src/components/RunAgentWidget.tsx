'use client';

import React, { useState } from 'react';
import { Zap, Loader2, ExternalLink, CheckCircle, Lightbulb } from 'lucide-react';
import { AIAgent, AgentCapability, TASK_CAPABILITY_META } from '@/types/agent';

const SUGGESTED_PROMPTS: Record<AgentCapability, string> = {
  'smart-contract': 'Write a simple ERC20 token contract in Solidity with mint, transfer, and approve. Include NatSpec comments.',
  'audit': 'Review a typical ERC20 contract for security issues and gas optimizations. List top 3 recommendations.',
  'summarize': 'Summarize the following in 3 bullet points: [paste your text]',
  'trading-signals': 'Give me a short crypto market sentiment and one actionable trading idea for the next 24 hours.',
  'content': 'Write a short blog intro paragraph for a crypto project launch announcement.',
  'research': 'List 3 key on-chain metrics I should track for DeFi protocols and why they matter.',
  'code-help': 'Explain what a typical Solidity safeTransferFrom does and suggest one gas optimization.',
  'defi': "What's the best way to swap ETH for USDC with minimal slippage? Steps in 3 bullets.",
};

interface RunAgentWidgetProps {
  agent: AIAgent;
  compact?: boolean;
}

export default function RunAgentWidget({ agent, compact }: RunAgentWidgetProps) {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleRun = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('/api/run-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agentId: agent.id, prompt: prompt.trim() }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Request failed');
        return;
      }

      if (data.result) {
        setResult(data.result);
      } else {
        setError('No response from agent.');
      }
    } catch {
      setError('Network error. Try again.');
    } finally {
      setLoading(false);
    }
  };

  if (compact) {
    return (
      <div className="bg-slate-50 rounded-xl border border-slate-200 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Zap className="w-4 h-4 text-teal-600" />
          <span className="font-semibold text-slate-900 text-sm">Run this agent</span>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleRun()}
            placeholder="What do you want the agent to do?"
            className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400"
          />
          <button
            onClick={handleRun}
            disabled={loading || !prompt.trim()}
            className="px-4 py-2 bg-teal-500 hover:bg-teal-600 disabled:opacity-50 text-white rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
            Run
          </button>
        </div>
        {error && <p className="text-rose-600 text-xs mt-2">{error}</p>}
        {result && (
          <div className="mt-3 p-3 bg-white rounded-lg border border-slate-200 text-sm text-slate-700 whitespace-pre-wrap">
            {result}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center">
          <Zap className="w-5 h-5 text-teal-600" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900">Run this agent</h3>
          <p className="text-sm text-slate-600">Your task is executed here by the AI — no redirect.</p>
        </div>
      </div>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="e.g. Write a simple ERC20 contract, or summarize a document..."
        rows={3}
        className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 resize-none"
      />

      {agent.capabilities && agent.capabilities.length > 0 && (
        <div className="mt-3">
          <p className="text-xs font-medium text-slate-500 mb-2 flex items-center gap-1">
            <Lightbulb className="w-3.5 h-3.5" /> Suggested tasks
          </p>
          <div className="flex flex-wrap gap-2">
            {agent.capabilities.map((cap) => (
              <button
                key={cap}
                type="button"
                onClick={() => setPrompt(SUGGESTED_PROMPTS[cap])}
                className="px-3 py-1.5 bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-teal-700 rounded-lg text-xs font-medium border border-slate-200 hover:border-teal-200 transition-colors"
              >
                {TASK_CAPABILITY_META[cap].emoji} {TASK_CAPABILITY_META[cap].label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 mt-4">
        <button
          onClick={handleRun}
          disabled={loading || !prompt.trim()}
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 disabled:opacity-50 text-white font-semibold rounded-xl transition-all"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
          {loading ? 'Running…' : 'Run agent'}
        </button>
        {agent.demoUrl && agent.demoUrl !== '#' && (
          <a
            href={agent.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-3 border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl text-sm font-medium transition-colors"
          >
            Open agent app <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>

      {error && (
        <div className="mt-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-sm text-rose-700">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-200">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-5 h-5 text-emerald-500" />
            <span className="font-semibold text-slate-900">Result</span>
          </div>
          <p className="text-slate-700 whitespace-pre-wrap leading-relaxed">{result}</p>
        </div>
      )}
    </div>
  );
}

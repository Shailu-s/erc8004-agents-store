'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Search,
  Play,
  Zap,
  Shield,
  ArrowRight,
  ChevronDown,
  MessageSquare,
  Star,
  Sparkles,
  Users,
  Globe,
  Lock,
} from 'lucide-react';

const steps = [
  {
    num: 1,
    icon: Search,
    title: 'Discover',
    description: 'Browse our curated marketplace of AI agents. Search by category, use case, or simply describe what you need.',
    color: 'bg-teal-50 text-teal-600',
    highlight: 'bg-teal-500',
  },
  {
    num: 2,
    icon: Play,
    title: 'Try the Demo',
    description: 'Every agent has a live demo. Test it out with no commitment — no wallet, no signup, no setup required.',
    color: 'bg-amber-50 text-amber-600',
    highlight: 'bg-amber-500',
  },
  {
    num: 3,
    icon: Star,
    title: 'Read Reviews',
    description: 'See what other users think. Real ratings and detailed reviews help you make the right choice.',
    color: 'bg-violet-50 text-violet-600',
    highlight: 'bg-violet-500',
  },
  {
    num: 4,
    icon: Zap,
    title: 'Start Using',
    description: 'Connect your wallet (optional) and start using the agent. It\'s that simple — no technical setup needed.',
    color: 'bg-emerald-50 text-emerald-600',
    highlight: 'bg-emerald-500',
  },
];

const faqs = [
  {
    q: 'Do I need cryptocurrency or a wallet?',
    a: 'No! You can browse, try demos, and use free agents without any crypto or wallet. A wallet is only needed if you want to use premium features or make purchases on the blockchain.',
  },
  {
    q: 'How are agents verified?',
    a: 'Our team manually reviews every featured agent for quality, security, and functionality. Verified agents display a shield badge. We check the smart contract, test the demo, and verify the creator.',
  },
  {
    q: 'Is my data safe?',
    a: 'Yes. AI agents on our platform run on decentralized infrastructure. Your data is processed securely, and we never store personal information. Each agent\'s data practices are clearly documented.',
  },
  {
    q: 'How do I submit my own agent?',
    a: 'Go to the "Submit Agent" page and fill out the form with your agent details, contract address, and demo URL. Our team will review it within 24-48 hours.',
  },
  {
    q: 'What blockchains are supported?',
    a: 'We currently support agents deployed on Ethereum, Polygon, Base, and Arbitrum. More chains are being added based on community demand.',
  },
  {
    q: 'How is this different from 8004scans.io?',
    a: 'While 8004scans.io is like "GitHub for AI Agents" (technical, for developers), OnChain AgentHub is like "Play Store for AI Agents" — simple, consumer-friendly, with no blockchain knowledge required.',
  },
];

export default function HowItWorksPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-white border-b border-slate-200/60">
        <div className="container mx-auto px-4 sm:px-6 py-16 md:py-20">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-teal-50 border border-teal-100 rounded-full mb-6">
              <MessageSquare className="w-4 h-4 text-teal-600" />
              <span className="text-sm text-teal-700 font-medium">Simple as 1-2-3-4</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 leading-tight">
              How OnChain AgentHub Works
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
              We make AI agents accessible to everyone. No blockchain expertise needed.
              Just find an agent, try it out, and start using it.
            </p>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="container mx-auto px-4 sm:px-6 py-16 md:py-20">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {steps.map((step, i) => (
              <div key={step.num} className="flex gap-6 items-start animate-fadeIn" style={{ animationDelay: `${i * 0.1}s` }}>
                {/* Step Number & Line */}
                <div className="flex flex-col items-center shrink-0">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${step.color}`}>
                    <step.icon className="w-6 h-6" />
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-0.5 h-16 bg-slate-200 mt-3" />
                  )}
                </div>

                {/* Content */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 flex-1 card-hover">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`w-6 h-6 rounded-lg ${step.highlight} text-white text-xs font-bold flex items-center justify-center`}>
                      {step.num}
                    </span>
                    <h3 className="text-xl font-semibold text-slate-900">{step.title}</h3>
                  </div>
                  <p className="text-slate-500 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="bg-white border-y border-slate-200/60">
        <div className="container mx-auto px-4 sm:px-6 py-16 md:py-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
              Why OnChain AgentHub?
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Built for people who want to use AI, not study blockchain technology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto stagger-children">
            {[
              { icon: Globe, title: 'No Setup Required', desc: 'Start using agents immediately. No downloads, installations, or configurations needed.' },
              { icon: Shield, title: 'Verified & Safe', desc: 'Every featured agent is reviewed by our team for quality, security, and functionality.' },
              { icon: Play, title: 'Try Before You Buy', desc: 'Every agent has a live demo. Test it with zero commitment before deciding.' },
              { icon: Users, title: 'Community Driven', desc: 'Real user reviews and ratings help you discover the best agents for your needs.' },
              { icon: Lock, title: 'Privacy First', desc: 'Decentralized infrastructure means your data stays yours. No tracking, no storage.' },
              { icon: Sparkles, title: 'Always Growing', desc: 'New agents are added weekly. Submit your own or suggest what you\'d like to see.' },
            ].map((item, i) => (
              <div key={i} className="bg-slate-50 rounded-2xl p-6">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-teal-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="container mx-auto px-4 sm:px-6 py-16 md:py-20">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 text-center">
            How We&apos;re Different
          </h2>
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="py-4 px-6 text-left text-sm font-medium text-slate-500">Feature</th>
                  <th className="py-4 px-6 text-center text-sm font-medium text-slate-500">8004scans.io</th>
                  <th className="py-4 px-6 text-center text-sm font-semibold text-teal-700 bg-teal-50/50">AgentHub</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Target User', 'Developers', 'Everyone'],
                  ['Interface', 'Technical', 'Consumer-friendly'],
                  ['Requires Crypto?', 'Yes', 'Optional'],
                  ['Try Before Use', 'No', 'Yes, always'],
                  ['Reviews', 'No', 'Community ratings'],
                  ['Discovery', 'By address', 'By use case'],
                ].map(([feature, col1, col2], i) => (
                  <tr key={i} className={`border-b border-slate-100 ${i % 2 === 1 ? 'bg-slate-50/30' : ''}`}>
                    <td className="py-3.5 px-6 text-sm font-medium text-slate-900">{feature}</td>
                    <td className="py-3.5 px-6 text-center text-sm text-slate-500">{col1}</td>
                    <td className="py-3.5 px-6 text-center text-sm font-medium text-teal-700 bg-teal-50/30">{col2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white border-y border-slate-200/60">
        <div className="container mx-auto px-4 sm:px-6 py-16 md:py-20">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div key={i} className="border border-slate-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
                  >
                    <span className="font-medium text-slate-900 pr-4">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-5 animate-slideDown">
                      <p className="text-slate-500 leading-relaxed">{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 sm:px-6 py-16 md:py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
            Ready to get started?
          </h2>
          <p className="text-slate-500 mb-8 max-w-xl mx-auto">
            Browse our collection of AI agents and find the perfect one for your needs.
            No signup required to start exploring.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white font-semibold rounded-xl shadow-sm transition-all"
            >
              Browse Agents
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/submit"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-slate-200 hover:border-slate-300 text-slate-700 font-semibold rounded-xl transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              Submit Your Agent
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

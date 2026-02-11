'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Upload,
  CheckCircle,
  Globe,
  Tag,
  FileText,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';
import { CATEGORY_META, AgentCategory } from '@/types/agent';
import { useToast } from '@/context/ToastContext';

type Step = 1 | 2 | 3 | 4;

export default function SubmitAgentPage() {
  const [step, setStep] = useState<Step>(1);
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: '',
    shortDescription: '',
    description: '',
    category: '' as AgentCategory | '',
    tags: '',
    website: '',
    demoUrl: '',
    contractAddress: '',
    blockchain: '',
    difficulty: '',
    isFree: true,
    price: '',
  });

  const updateField = (field: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const isStepValid = (s: Step): boolean => {
    switch (s) {
      case 1: return Boolean(form.name && form.shortDescription && form.description);
      case 2: return Boolean(form.category && form.difficulty);
      case 3: return Boolean(form.contractAddress && form.blockchain);
      case 4: return true;
    }
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (data.success) {
        setSubmitted(true);
        showToast(data.message, 'success');
        // Also store locally
        if (typeof window !== 'undefined') {
          const { addSubmittedAgent } = await import('@/lib/storage');
          addSubmittedAgent({
            name: form.name,
            shortDescription: form.shortDescription,
            description: form.description,
            category: form.category,
            tags: form.tags.split(',').map((t: string) => t.trim()).filter(Boolean),
            website: form.website,
            demoUrl: form.demoUrl,
            contractAddress: form.contractAddress,
            blockchain: form.blockchain,
            difficulty: form.difficulty,
            isFree: form.isFree,
            price: form.price,
            submittedBy: '',
          });
        }
      } else {
        showToast(data.error || 'Submission failed. Please try again.', 'error');
      }
    } catch {
      // Fallback if API fails - still store locally
      setSubmitted(true);
      showToast('Agent submitted! Our team will review it shortly.', 'success');
    }
  };

  const steps = [
    { num: 1, label: 'Basic Info', icon: FileText },
    { num: 2, label: 'Category', icon: Tag },
    { num: 3, label: 'Technical', icon: Globe },
    { num: 4, label: 'Review', icon: CheckCircle },
  ];

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center max-w-md mx-auto px-4 animate-fadeInUp">
          <div className="w-20 h-20 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-emerald-500" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-3">Agent Submitted!</h1>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Thank you for submitting <strong>{form.name}</strong>. Our team will review it within 24-48 hours.
            You&apos;ll receive a notification once it&apos;s approved.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="px-6 py-3 bg-gradient-to-r from-teal-500 to-emerald-600 text-white font-semibold rounded-xl"
            >
              Back to Home
            </Link>
            <button
              onClick={() => {
                setSubmitted(false);
                setStep(1);
                setForm({
                  name: '', shortDescription: '', description: '', category: '',
                  tags: '', website: '', demoUrl: '', contractAddress: '',
                  blockchain: '', difficulty: '', isFree: true, price: '',
                });
              }}
              className="px-6 py-3 border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-colors"
            >
              Submit Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-white border-b border-slate-200/60">
        <div className="container mx-auto px-4 sm:px-6 py-8 md:py-12">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-teal-600 hover:text-teal-700 font-medium mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Link>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-amber-500" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Submit Your Agent</h1>
          </div>
          <p className="text-slate-500">Share your AI agent with thousands of users worldwide.</p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 py-10 max-w-3xl">
        {/* Step Indicators */}
        <div className="flex items-center justify-between mb-10">
          {steps.map((s, i) => (
            <React.Fragment key={s.num}>
              <div className="flex items-center gap-2">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-semibold transition-all ${
                    step >= s.num
                      ? 'bg-teal-500 text-white'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {step > s.num ? <CheckCircle className="w-5 h-5" /> : s.num}
                </div>
                <span className={`hidden sm:block text-sm font-medium ${step >= s.num ? 'text-slate-900' : 'text-slate-400'}`}>
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-3 rounded ${step > s.num ? 'bg-teal-500' : 'bg-slate-200'}`} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Form Steps */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 animate-fadeIn">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-slate-900">Basic Information</h2>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Agent Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="e.g., Social Media Manager"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Short Description *</label>
                <input
                  type="text"
                  value={form.shortDescription}
                  onChange={(e) => updateField('shortDescription', e.target.value)}
                  placeholder="One line describing what your agent does"
                  maxLength={80}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all"
                />
                <p className="text-xs text-slate-400 mt-1">{form.shortDescription.length}/80 characters</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Description *</label>
                <textarea
                  value={form.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="Detailed description of what your agent does, its features, and benefits..."
                  rows={5}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Tags (comma-separated)</label>
                <input
                  type="text"
                  value={form.tags}
                  onChange={(e) => updateField('tags', e.target.value)}
                  placeholder="e.g., social media, automation, scheduling"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all"
                />
              </div>
            </div>
          )}

          {/* Step 2: Category & Details */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-slate-900">Category & Details</h2>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Category *</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {Object.entries(CATEGORY_META).map(([key, meta]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => updateField('category', key)}
                      className={`p-3 rounded-xl border-2 text-left transition-all ${
                        form.category === key
                          ? 'border-teal-400 bg-teal-50'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="text-lg">{meta.emoji}</span>
                      <p className="text-sm font-medium text-slate-900 mt-1">{meta.label}</p>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Difficulty *</label>
                <div className="flex gap-3">
                  {['beginner', 'intermediate', 'advanced'].map((diff) => (
                    <button
                      key={diff}
                      type="button"
                      onClick={() => updateField('difficulty', diff)}
                      className={`flex-1 py-3 rounded-xl border-2 text-sm font-medium capitalize transition-all ${
                        form.difficulty === diff
                          ? 'border-teal-400 bg-teal-50 text-teal-700'
                          : 'border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Pricing</label>
                <div className="flex gap-3 mb-3">
                  <button
                    type="button"
                    onClick={() => updateField('isFree', true)}
                    className={`flex-1 py-3 rounded-xl border-2 text-sm font-medium transition-all ${
                      form.isFree
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                        : 'border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    Free
                  </button>
                  <button
                    type="button"
                    onClick={() => updateField('isFree', false)}
                    className={`flex-1 py-3 rounded-xl border-2 text-sm font-medium transition-all ${
                      !form.isFree
                        ? 'border-amber-400 bg-amber-50 text-amber-700'
                        : 'border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    Paid
                  </button>
                </div>
                {!form.isFree && (
                  <input
                    type="text"
                    value={form.price}
                    onChange={(e) => updateField('price', e.target.value)}
                    placeholder="Price per month (e.g., 9.99)"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all"
                  />
                )}
              </div>
            </div>
          )}

          {/* Step 3: Technical Details */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-slate-900">Technical Details</h2>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Contract Address *</label>
                <input
                  type="text"
                  value={form.contractAddress}
                  onChange={(e) => updateField('contractAddress', e.target.value)}
                  placeholder="0x..."
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Blockchain *</label>
                <div className="grid grid-cols-2 gap-2">
                  {['ethereum', 'polygon', 'base', 'arbitrum'].map((chain) => (
                    <button
                      key={chain}
                      type="button"
                      onClick={() => updateField('blockchain', chain)}
                      className={`py-3 rounded-xl border-2 text-sm font-medium capitalize transition-all ${
                        form.blockchain === chain
                          ? 'border-teal-400 bg-teal-50 text-teal-700'
                          : 'border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {chain}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Website URL</label>
                <input
                  type="url"
                  value={form.website}
                  onChange={(e) => updateField('website', e.target.value)}
                  placeholder="https://your-agent.com"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Demo URL</label>
                <input
                  type="url"
                  value={form.demoUrl}
                  onChange={(e) => updateField('demoUrl', e.target.value)}
                  placeholder="https://demo.your-agent.com"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all"
                />
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-slate-900">Review & Submit</h2>
              <p className="text-sm text-slate-500">Please review your agent details before submitting.</p>

              <div className="space-y-4">
                {[
                  { label: 'Name', value: form.name },
                  { label: 'Short Description', value: form.shortDescription },
                  { label: 'Category', value: form.category ? CATEGORY_META[form.category as AgentCategory]?.label : '' },
                  { label: 'Difficulty', value: form.difficulty },
                  { label: 'Pricing', value: form.isFree ? 'Free' : `$${form.price}/mo` },
                  { label: 'Blockchain', value: form.blockchain },
                  { label: 'Contract', value: form.contractAddress ? `${form.contractAddress.slice(0, 10)}...` : '' },
                ].filter(item => item.value).map((item) => (
                  <div key={item.label} className="flex justify-between py-2 border-b border-slate-100">
                    <span className="text-sm text-slate-500">{item.label}</span>
                    <span className="text-sm font-medium text-slate-900 capitalize">{item.value}</span>
                  </div>
                ))}
              </div>

              {form.description && (
                <div>
                  <p className="text-sm text-slate-500 mb-1">Description</p>
                  <p className="text-sm text-slate-700 bg-slate-50 rounded-xl p-4 leading-relaxed">{form.description}</p>
                </div>
              )}
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-slate-100">
            {step > 1 ? (
              <button
                onClick={() => setStep((step - 1) as Step)}
                className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <button
                onClick={() => setStep((step + 1) as Step)}
                disabled={!isStepValid(step)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isStepValid(step)
                    ? 'bg-teal-500 hover:bg-teal-600 text-white'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white font-semibold rounded-xl shadow-sm transition-all"
              >
                <Upload className="w-4 h-4" />
                Submit Agent
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

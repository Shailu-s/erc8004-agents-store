import React from 'react';
import Link from 'next/link';
import { Zap, Github, Twitter, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-xl flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold">
                OnChain<span className="text-teal-400">AgentHub</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              The Play Store for AI Agents. Discover, try, and use AI agents easily.
              No technical knowledge required.
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
                <Twitter className="w-4 h-4 text-slate-400" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
                <Github className="w-4 h-4 text-slate-400" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
                <Globe className="w-4 h-4 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-semibold text-white mb-4">Explore</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">Discover Agents</Link></li>
              <li><Link href="/categories" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">Categories</Link></li>
              <li><Link href="/categories" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">Featured Agents</Link></li>
              <li><Link href="/categories" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">Free Agents</Link></li>
            </ul>
          </div>

          {/* Creators */}
          <div>
            <h4 className="font-semibold text-white mb-4">For Creators</h4>
            <ul className="space-y-3">
              <li><Link href="/submit" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">Submit Agent</Link></li>
              <li><Link href="/how-it-works" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">How It Works</Link></li>
              <li><Link href="/how-it-works" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">Guidelines</Link></li>
              <li><Link href="/how-it-works" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              <li><Link href="/how-it-works" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">About</Link></li>
              <li><Link href="/how-it-works" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">Privacy Policy</Link></li>
              <li><Link href="/how-it-works" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">Terms of Service</Link></li>
              <li><a href="mailto:hello@onchainagenthub.com" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} OnChain AgentHub. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs">
            Built for normal people who want to use AI agents, not study blockchain.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

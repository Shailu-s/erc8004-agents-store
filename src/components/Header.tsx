'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Zap, User, Search, Menu, X, Wallet, LogOut, ChevronDown, Heart, Coins } from 'lucide-react';
import { useWallet } from '@/context/WalletContext';
import { useBookmarks } from '@/context/BookmarkContext';
import { truncateAddress } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Discover' },
  { href: '/categories', label: 'Categories' },
  { href: '/explorer', label: 'Explorer' },
  { href: '/submit', label: 'Submit Agent' },
  { href: '/how-it-works', label: 'How It Works' },
];

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showWalletMenu, setShowWalletMenu] = useState(false);
  const pathname = usePathname();
  const { isConnected, address, balance, openWalletModal, disconnectWallet } = useWallet();
  const { bookmarks } = useBookmarks();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const scrollToSearch = () => {
    if (pathname === '/') {
      const searchEl = document.getElementById('search-section');
      if (searchEl) {
        searchEl.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.location.href = '/#search-section';
  };

  return (
    <header className="sticky top-0 z-50 glass border-b border-slate-200/60">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-slate-900">
              AI Agent<span className="text-teal-600"> Store</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive(link.href)
                    ? 'bg-teal-50 text-teal-700'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={scrollToSearch}
              className="p-2.5 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="Search agents"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Bookmarks — only show when connected */}
            {isConnected && (
              <Link
                href="/bookmarks"
                className={`relative p-2.5 rounded-lg transition-colors ${
                  pathname === '/bookmarks'
                    ? 'text-teal-600 bg-teal-50'
                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
                }`}
                aria-label="My Agents"
              >
                <Heart className="w-5 h-5" />
                {bookmarks.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 min-w-[18px] bg-teal-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {bookmarks.length}
                  </span>
                )}
              </Link>
            )}

            {isConnected && address ? (
              <div className="relative">
                <button
                  onClick={() => setShowWalletMenu(!showWalletMenu)}
                  className="flex items-center gap-2 px-3 py-2 bg-teal-50 border border-teal-200 rounded-xl text-sm font-medium text-teal-700 hover:bg-teal-100 transition-colors"
                >
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  {balance && (
                    <span className="text-xs font-semibold text-teal-800">
                      {parseFloat(balance) > 0 ? `${balance} ETH` : '0 ETH'}
                    </span>
                  )}
                  <span className="font-mono text-xs text-teal-600">{truncateAddress(address)}</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {showWalletMenu && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowWalletMenu(false)} />
                    <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-200 py-1 z-20 animate-scaleIn">
                      <div className="px-3 py-2.5 border-b border-slate-100">
                        <p className="text-xs text-slate-500">Connected Wallet</p>
                        <p className="text-xs font-mono text-slate-700 truncate mt-0.5">{address}</p>
                        {balance && (
                          <div className="flex items-center gap-1.5 mt-1.5">
                            <Coins className="w-3.5 h-3.5 text-amber-500" />
                            <p className="text-sm font-semibold text-slate-900">{balance} ETH</p>
                          </div>
                        )}
                      </div>
                      <Link
                        href="/bookmarks"
                        onClick={() => setShowWalletMenu(false)}
                        className="flex items-center gap-2 px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        <Heart className="w-4 h-4" />
                        My Agents
                        {bookmarks.length > 0 && (
                          <span className="ml-auto text-xs bg-teal-100 text-teal-700 px-1.5 py-0.5 rounded font-semibold">
                            {bookmarks.length}
                          </span>
                        )}
                      </Link>
                      <button
                        onClick={() => {
                          disconnectWallet();
                          setShowWalletMenu(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Disconnect
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <button
                onClick={openWalletModal}
                className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white rounded-xl text-sm font-semibold shadow-sm hover:shadow-md transition-all"
              >
                <Wallet className="w-4 h-4" />
                Connect Wallet
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-slate-700" />
            ) : (
              <Menu className="w-6 h-6 text-slate-700" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-slate-200/60 py-4 animate-slideDown">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? 'bg-teal-50 text-teal-700'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              <div className="pt-3 mt-2 border-t border-slate-200/60 space-y-2">
                <button
                  onClick={() => {
                    scrollToSearch();
                    setIsMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 rounded-lg"
                >
                  <Search className="w-4 h-4" />
                  Search Agents
                </button>

                {isConnected && (
                  <Link
                    href="/bookmarks"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full flex items-center gap-2 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 rounded-lg"
                  >
                    <Heart className="w-4 h-4" />
                    My Agents
                    {bookmarks.length > 0 && (
                      <span className="ml-auto text-xs bg-teal-100 text-teal-700 px-1.5 py-0.5 rounded font-semibold">
                        {bookmarks.length}
                      </span>
                    )}
                  </Link>
                )}

                {isConnected && address ? (
                  <>
                    <div className="px-4 py-2">
                      <p className="text-xs text-slate-500">Connected Wallet</p>
                      <p className="text-xs font-mono text-slate-700">{truncateAddress(address)}</p>
                      {balance && (
                        <p className="text-sm font-semibold text-slate-900 mt-1">{balance} ETH</p>
                      )}
                    </div>
                    <button
                      onClick={() => {
                        disconnectWallet();
                        setIsMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-4 py-3 text-sm text-rose-600 hover:bg-rose-50 rounded-lg"
                    >
                      <LogOut className="w-4 h-4" />
                      Disconnect Wallet
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      openWalletModal();
                      setIsMenuOpen(false);
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-teal-500 to-emerald-600 text-white rounded-xl text-sm font-semibold"
                  >
                    <Wallet className="w-4 h-4" />
                    Connect Wallet
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

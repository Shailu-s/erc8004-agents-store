'use client';

import React from 'react';
import { X, Loader2, CheckCircle, Wallet, AlertCircle, ExternalLink } from 'lucide-react';
import { useWallet } from '@/context/WalletContext';

const walletOptions = [
  {
    id: 'metamask',
    name: 'MetaMask',
    icon: '🦊',
    description: 'Connect with MetaMask browser extension',
    realConnection: true,
  },
  {
    id: 'walletconnect',
    name: 'WalletConnect',
    icon: '🔗',
    description: 'Scan QR code with any mobile wallet',
    realConnection: true,
  },
  {
    id: 'coinbase',
    name: 'Coinbase Wallet',
    icon: '🔵',
    description: 'Coming soon — connect with Coinbase Wallet',
    realConnection: false,
  },
];

export default function WalletModal() {
  const {
    showModal,
    closeWalletModal,
    connectWallet,
    isConnecting,
    isConnected,
    address,
    error,
    isMetaMaskInstalled,
  } = useWallet();
  const [selectedWallet, setSelectedWallet] = React.useState<string | null>(null);

  if (!showModal) return null;

  const handleConnect = async (walletId: string) => {
    setSelectedWallet(walletId);
    await connectWallet(walletId);
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 animate-backdropIn"
        onClick={closeWalletModal}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md animate-modalIn overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
              <Wallet className="w-5 h-5 text-teal-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Connect Wallet</h2>
              <p className="text-sm text-slate-500">Connect your real wallet</p>
            </div>
          </div>
          <button
            onClick={closeWalletModal}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mx-4 mt-4 p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
            <p className="text-sm text-rose-700">{error}</p>
          </div>
        )}

        {/* Wallet Options */}
        <div className="p-4 space-y-2">
          {walletOptions.map((wallet) => {
            const isSelected = selectedWallet === wallet.id;
            const isThisConnecting = isConnecting && isSelected;
            const isDisabled = wallet.id === 'metamask' && !isMetaMaskInstalled;

            return (
              <button
                key={wallet.id}
                onClick={() => handleConnect(wallet.id)}
                disabled={isConnecting || isDisabled}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200 ${
                  isThisConnecting
                    ? 'border-teal-300 bg-teal-50'
                    : isDisabled
                    ? 'border-slate-100 bg-slate-50 opacity-60'
                    : !wallet.realConnection
                    ? 'border-slate-100 hover:border-slate-200 opacity-75'
                    : 'border-slate-100 hover:border-teal-200 hover:bg-teal-50/50'
                } ${isConnecting && !isSelected ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <span className="text-3xl">{wallet.icon}</span>
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-slate-900">{wallet.name}</p>
                    {wallet.realConnection && (
                      <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded">
                        REAL
                      </span>
                    )}
                    {!wallet.realConnection && (
                      <span className="text-[10px] font-semibold bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">
                        SOON
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-500">
                    {isDisabled ? 'MetaMask not detected — install to continue' : wallet.description}
                  </p>
                </div>
                {isThisConnecting && (
                  <Loader2 className="w-5 h-5 text-teal-500 animate-spin" />
                )}
              </button>
            );
          })}

          {/* Install MetaMask link */}
          {!isMetaMaskInstalled && (
            <a
              href="https://metamask.io/download/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-sm text-teal-600 hover:text-teal-700 font-medium py-2"
            >
              Install MetaMask
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        {/* Success State */}
        {isConnected && address && (
          <div className="mx-4 mb-4 p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
            <div>
              <p className="text-sm font-medium text-emerald-800">Wallet connected!</p>
              <p className="text-xs text-emerald-600 font-mono mt-0.5">
                {address.slice(0, 8)}...{address.slice(-6)}
              </p>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100">
          <p className="text-xs text-center text-slate-500">
            MetaMask and WalletConnect are real wallet connections. Coinbase Wallet coming soon.
          </p>
        </div>
      </div>
    </div>
  );
}

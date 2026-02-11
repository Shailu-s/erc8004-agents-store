'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

interface WalletState {
  isConnected: boolean;
  address: string | null;
  walletType: string | null;
  isConnecting: boolean;
  showModal: boolean;
  error: string | null;
}

interface WalletContextType extends WalletState {
  openWalletModal: () => void;
  closeWalletModal: () => void;
  connectWallet: (type: string) => Promise<void>;
  disconnectWallet: () => void;
  isMetaMaskInstalled: boolean;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

function getEthereum(): EthereumProvider | undefined {
  if (typeof window === 'undefined') return undefined;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (window as any).ethereum as EthereumProvider | undefined;
}

interface EthereumProvider {
  request: (args: { method: string; params?: unknown[] }) => Promise<string[]>;
  on: (event: string, handler: (...args: unknown[]) => void) => void;
  removeListener: (event: string, handler: (...args: unknown[]) => void) => void;
}

function getIsMetaMaskInstalled(): boolean {
  return getEthereum() !== undefined;
}

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<WalletState>({
    isConnected: false,
    address: null,
    walletType: null,
    isConnecting: false,
    showModal: false,
    error: null,
  });

  const [isMetaMaskInstalled, setIsMetaMaskInstalled] = React.useState(false);

  React.useEffect(() => {
    setIsMetaMaskInstalled(getIsMetaMaskInstalled());
  }, []);

  const openWalletModal = useCallback(() => {
    setState((prev) => ({ ...prev, showModal: true, error: null }));
  }, []);

  const closeWalletModal = useCallback(() => {
    setState((prev) => ({ ...prev, showModal: false, error: null }));
  }, []);

  const connectWallet = useCallback(async (type: string) => {
    setState((prev) => ({ ...prev, isConnecting: true, error: null }));

    try {
      if (type === 'metamask') {
        // REAL MetaMask connection
        const ethereum = getEthereum();

        if (!ethereum) {
          throw new Error('MetaMask is not installed. Please install MetaMask browser extension.');
        }

        // Request account access - this triggers the MetaMask popup
        const accounts = await ethereum.request({ method: 'eth_requestAccounts' });

        if (!accounts || accounts.length === 0) {
          throw new Error('No accounts found. Please connect your MetaMask wallet.');
        }

        const address = accounts[0];

        setState({
          isConnected: true,
          address,
          walletType: 'metamask',
          isConnecting: false,
          showModal: false,
          error: null,
        });

        // Listen for account changes
        const handleAccountsChanged = (...args: unknown[]) => {
          const newAccounts = args[0] as string[];
          if (newAccounts.length === 0) {
            // User disconnected
            setState({
              isConnected: false,
              address: null,
              walletType: null,
              isConnecting: false,
              showModal: false,
              error: null,
            });
            localStorage.removeItem('wallet_connected');
          } else {
            setState((prev) => ({ ...prev, address: newAccounts[0] }));
            localStorage.setItem('wallet_connected', JSON.stringify({ address: newAccounts[0], type: 'metamask' }));
          }
        };

        ethereum.on('accountsChanged', handleAccountsChanged);

        localStorage.setItem('wallet_connected', JSON.stringify({ address, type: 'metamask' }));
      } else {
        // WalletConnect and Coinbase - show coming soon message
        await new Promise((resolve) => setTimeout(resolve, 800));
        throw new Error(`${type === 'walletconnect' ? 'WalletConnect' : 'Coinbase Wallet'} integration coming soon. Please use MetaMask for now.`);
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to connect wallet';
      setState((prev) => ({
        ...prev,
        isConnecting: false,
        error: errorMessage,
      }));
    }
  }, []);

  const disconnectWallet = useCallback(() => {
    setState({
      isConnected: false,
      address: null,
      walletType: null,
      isConnecting: false,
      showModal: false,
      error: null,
    });
    localStorage.removeItem('wallet_connected');
  }, []);

  // Try to reconnect on mount if previously connected
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('wallet_connected');
      if (stored) {
        try {
          const { address, type } = JSON.parse(stored);
          if (type === 'metamask' && getIsMetaMaskInstalled()) {
            const ethereum = getEthereum();

            if (ethereum) {
              ethereum.request({ method: 'eth_accounts' }).then((accounts: string[]) => {
                if (accounts.length > 0 && accounts[0].toLowerCase() === address.toLowerCase()) {
                  setState((prev) => ({
                    ...prev,
                    isConnected: true,
                    address: accounts[0],
                    walletType: type,
                  }));
                } else {
                  localStorage.removeItem('wallet_connected');
                }
              }).catch(() => {
                localStorage.removeItem('wallet_connected');
              });
            }
          }
        } catch {
          localStorage.removeItem('wallet_connected');
        }
      }
    }
  }, []);

  return (
    <WalletContext.Provider
      value={{
        ...state,
        openWalletModal,
        closeWalletModal,
        connectWallet,
        disconnectWallet,
        isMetaMaskInstalled,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}

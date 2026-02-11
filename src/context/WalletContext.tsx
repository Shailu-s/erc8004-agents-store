'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

interface EthereumProvider {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
  on: (event: string, handler: (...args: unknown[]) => void) => void;
  removeListener: (event: string, handler: (...args: unknown[]) => void) => void;
}

function getEthereum(): EthereumProvider | undefined {
  if (typeof window === 'undefined') return undefined;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (window as any).ethereum as EthereumProvider | undefined;
}

function getIsMetaMaskInstalled(): boolean {
  return getEthereum() !== undefined;
}

interface WalletState {
  isConnected: boolean;
  address: string | null;
  walletType: string | null;
  isConnecting: boolean;
  showModal: boolean;
  error: string | null;
  balance: string | null; // ETH balance in ether
  chainId: string | null;
}

interface WalletContextType extends WalletState {
  openWalletModal: () => void;
  closeWalletModal: () => void;
  connectWallet: (type: string) => Promise<void>;
  disconnectWallet: () => void;
  isMetaMaskInstalled: boolean;
  refreshBalance: () => Promise<void>;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<WalletState>({
    isConnected: false,
    address: null,
    walletType: null,
    isConnecting: false,
    showModal: false,
    error: null,
    balance: null,
    chainId: null,
  });

  const [isMetaMaskInstalled, setIsMetaMaskInstalled] = React.useState(false);

  React.useEffect(() => {
    setIsMetaMaskInstalled(getIsMetaMaskInstalled());
  }, []);

  const fetchBalance = useCallback(async (addr: string) => {
    try {
      const ethereum = getEthereum();
      if (!ethereum) return;
      const balanceHex = (await ethereum.request({
        method: 'eth_getBalance',
        params: [addr, 'latest'],
      })) as string;
      // Convert hex wei to ETH (simple conversion without ethers.js)
      const wei = parseInt(balanceHex, 16);
      const eth = (wei / 1e18).toFixed(4);
      setState((prev) => ({ ...prev, balance: eth }));

      // Also get chain ID
      const chainIdHex = (await ethereum.request({ method: 'eth_chainId' })) as string;
      setState((prev) => ({ ...prev, chainId: chainIdHex }));
    } catch {
      // Balance fetch failed silently
    }
  }, []);

  const refreshBalance = useCallback(async () => {
    if (state.address) {
      await fetchBalance(state.address);
    }
  }, [state.address, fetchBalance]);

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
        const ethereum = getEthereum();
        if (!ethereum) {
          throw new Error('MetaMask is not installed. Please install MetaMask browser extension.');
        }

        const accounts = (await ethereum.request({ method: 'eth_requestAccounts' })) as string[];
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
          balance: null,
          chainId: null,
        });

        // Fetch balance after connecting
        fetchBalance(address);

        // Listen for account changes
        const handleAccountsChanged = (...args: unknown[]) => {
          const newAccounts = args[0] as string[];
          if (newAccounts.length === 0) {
            setState({
              isConnected: false,
              address: null,
              walletType: null,
              isConnecting: false,
              showModal: false,
              error: null,
              balance: null,
              chainId: null,
            });
            localStorage.removeItem('wallet_connected');
          } else {
            setState((prev) => ({ ...prev, address: newAccounts[0] }));
            fetchBalance(newAccounts[0]);
            localStorage.setItem('wallet_connected', JSON.stringify({ address: newAccounts[0], type: 'metamask' }));
          }
        };

        // Listen for chain changes
        const handleChainChanged = () => {
          // Refresh balance on chain change
          fetchBalance(address);
        };

        ethereum.on('accountsChanged', handleAccountsChanged);
        ethereum.on('chainChanged', handleChainChanged);

        localStorage.setItem('wallet_connected', JSON.stringify({ address, type: 'metamask' }));
      } else {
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
  }, [fetchBalance]);

  const disconnectWallet = useCallback(() => {
    setState({
      isConnected: false,
      address: null,
      walletType: null,
      isConnecting: false,
      showModal: false,
      error: null,
      balance: null,
      chainId: null,
    });
    localStorage.removeItem('wallet_connected');
  }, []);

  // Auto-reconnect on mount
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('wallet_connected');
      if (stored) {
        try {
          const { address, type } = JSON.parse(stored);
          if (type === 'metamask' && getIsMetaMaskInstalled()) {
            const ethereum = getEthereum();
            if (ethereum) {
              (ethereum.request({ method: 'eth_accounts' }) as Promise<string[]>).then((accounts) => {
                if (accounts.length > 0 && accounts[0].toLowerCase() === address.toLowerCase()) {
                  setState((prev) => ({
                    ...prev,
                    isConnected: true,
                    address: accounts[0],
                    walletType: type,
                  }));
                  fetchBalance(accounts[0]);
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
  }, [fetchBalance]);

  return (
    <WalletContext.Provider
      value={{
        ...state,
        openWalletModal,
        closeWalletModal,
        connectWallet,
        disconnectWallet,
        isMetaMaskInstalled,
        refreshBalance,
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

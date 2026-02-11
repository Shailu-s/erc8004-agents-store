'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Activity,
  Shield,
  ExternalLink,
  RefreshCw,
  Loader2,
  CheckCircle,
  XCircle,
  Coins,
  Box,
  Fuel,
  Database,
  Zap,
  ArrowRight,
  Globe,
  AlertCircle,
} from 'lucide-react';
import { formatNumber } from '@/lib/utils';

interface ChainStatus {
  blockNumber: number;
  gasPrice: string;
  networkName: string;
  chainId: number;
  registryDeployed: boolean;
  registryCodeSize: number;
  timestamp: string;
}

interface OnChainAgent {
  id: string;
  name: string;
  contractAddress: string;
  blockchain: string;
  tokenSymbol?: string;
  verified: boolean;
  isErc20: boolean;
  tokenName?: string;
  totalSupply?: string;
  explorerUrl?: string;
}

interface ExplorerData {
  chainStatus: ChainStatus;
  registry: { address: string; isDeployed: boolean; codeSize: number };
  agents: OnChainAgent[];
  stats: {
    totalAgentsChecked: number;
    verifiedOnChain: number;
    withTokens: number;
    cacheAgeMinutes: number;
    lastRefreshed: string;
  };
  error?: string;
}

export default function ExplorerPage() {
  const [data, setData] = useState<ExplorerData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async (refresh = false) => {
    try {
      if (refresh) setRefreshing(true);
      else setLoading(true);
      setError(null);

      const url = refresh ? '/api/onchain?refresh=true' : '/api/onchain';
      const res = await fetch(url);
      const json = await res.json();

      if (json.error) {
        setError(json.error);
      } else {
        setData(json);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch on-chain data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center animate-fadeInUp">
          <div className="relative w-20 h-20 mx-auto mb-6">
            <div className="absolute inset-0 bg-teal-100 rounded-2xl animate-pulse-soft" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Activity className="w-10 h-10 text-teal-600 animate-pulse" />
            </div>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Connecting to Ethereum</h2>
          <p className="text-slate-600">Reading live data from the blockchain...</p>
          <div className="flex items-center gap-2 justify-center mt-4 text-sm text-slate-500">
            <Loader2 className="w-4 h-4 animate-spin" />
            Fetching block data via Alchemy RPC
          </div>
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="text-center max-w-md animate-fadeInUp">
          <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-rose-500" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Connection Failed</h2>
          <p className="text-slate-600 mb-6">{error}</p>
          <button
            onClick={() => fetchData()}
            className="px-6 py-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-xl font-semibold transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { chainStatus, registry, agents, stats } = data;
  const verifiedAgents = agents.filter((a) => a.verified);
  const tokenAgents = agents.filter((a) => a.isErc20);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern" />
        <div className="absolute top-10 right-10 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-violet-500/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 sm:px-6 py-12 md:py-16 relative">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded-full mb-4">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <span className="text-xs font-semibold text-emerald-300">LIVE FROM ETHEREUM MAINNET</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">On-Chain Explorer</h1>
              <p className="text-slate-300 text-lg">
                Real-time blockchain verification of AI agent contracts
              </p>
            </div>
            <button
              onClick={() => fetchData(true)}
              disabled={refreshing}
              className="flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl text-sm font-semibold transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              {refreshing ? 'Scanning...' : 'Refresh Data'}
            </button>
          </div>

          {/* Live Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Box className="w-4 h-4 text-teal-400" />
                <span className="text-xs text-slate-400 font-medium">Block Height</span>
              </div>
              <p className="text-2xl font-bold font-mono text-white">
                {formatNumber(chainStatus.blockNumber)}
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Fuel className="w-4 h-4 text-amber-400" />
                <span className="text-xs text-slate-400 font-medium">Gas Price</span>
              </div>
              <p className="text-2xl font-bold font-mono text-white">
                {parseFloat(chainStatus.gasPrice).toFixed(1)} <span className="text-sm text-slate-400">gwei</span>
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span className="text-xs text-slate-400 font-medium">Verified On-Chain</span>
              </div>
              <p className="text-2xl font-bold text-white">
                {stats.verifiedOnChain} <span className="text-sm text-slate-400">/ {stats.totalAgentsChecked}</span>
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Coins className="w-4 h-4 text-violet-400" />
                <span className="text-xs text-slate-400 font-medium">With Tokens</span>
              </div>
              <p className="text-2xl font-bold text-white">
                {stats.withTokens} <span className="text-sm text-slate-400">ERC-20</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 py-10 md:py-14">
        {/* ERC-8004 Registry Section */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Database className="w-5 h-5 text-violet-600" />
            ERC-8004 Identity Registry
          </h2>
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  {registry.isDeployed ? (
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                  ) : (
                    <XCircle className="w-5 h-5 text-slate-400" />
                  )}
                  <span className="font-semibold text-slate-900">
                    {registry.isDeployed ? 'Registry Contract Deployed' : 'Registry Not Found'}
                  </span>
                </div>
                <p className="text-sm text-slate-600 font-mono mt-1">{registry.address}</p>
                {registry.codeSize > 0 && (
                  <p className="text-xs text-slate-500 mt-1">
                    Contract size: {formatNumber(registry.codeSize)} bytes
                  </p>
                )}
              </div>
              <a
                href={`https://etherscan.io/address/${registry.address}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-violet-50 hover:bg-violet-100 text-violet-700 rounded-xl text-sm font-medium transition-colors"
              >
                View on Etherscan
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* Verified Agents */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-emerald-600" />
            On-Chain Verified Agents ({verifiedAgents.length})
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            These agents have deployed smart contracts verified live on Ethereum mainnet.
          </p>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase">Agent</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase">Contract</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase">Type</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase">Token</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-600 uppercase">Supply</th>
                    <th className="text-right py-3 px-4 text-xs font-semibold text-slate-600 uppercase">Links</th>
                  </tr>
                </thead>
                <tbody>
                  {verifiedAgents.map((agent, i) => (
                    <tr
                      key={agent.id}
                      className={`border-b border-slate-100 hover:bg-slate-50 transition-colors ${
                        i % 2 === 0 ? '' : 'bg-slate-50/30'
                      }`}
                    >
                      <td className="py-3 px-4">
                        <Link
                          href={`/agents/${agent.id}`}
                          className="font-medium text-slate-900 hover:text-teal-600 transition-colors"
                        >
                          {agent.name}
                        </Link>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-xs font-mono text-slate-600">
                          {agent.contractAddress.slice(0, 8)}...{agent.contractAddress.slice(-6)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        {agent.isErc20 ? (
                          <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded text-xs font-semibold">
                            ERC-20
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-xs font-semibold">
                            Contract
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        {agent.tokenSymbol ? (
                          <span className="font-semibold text-slate-900 text-sm">${agent.tokenSymbol}</span>
                        ) : (
                          <span className="text-slate-400 text-sm">—</span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        {agent.totalSupply ? (
                          <span className="text-sm text-slate-700 font-mono">
                            {parseFloat(agent.totalSupply) > 1e9
                              ? `${(parseFloat(agent.totalSupply) / 1e9).toFixed(2)}B`
                              : parseFloat(agent.totalSupply) > 1e6
                              ? `${(parseFloat(agent.totalSupply) / 1e6).toFixed(2)}M`
                              : formatNumber(Math.round(parseFloat(agent.totalSupply)))}
                          </span>
                        ) : (
                          <span className="text-slate-400 text-sm">—</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center gap-2 justify-end">
                          <Link
                            href={`/agents/${agent.id}`}
                            className="p-1.5 text-slate-400 hover:text-teal-600 transition-colors"
                            title="View agent"
                          >
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                          {agent.explorerUrl && (
                            <a
                              href={agent.explorerUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 text-slate-400 hover:text-violet-600 transition-colors"
                              title="View on explorer"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {verifiedAgents.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-500">
                        No verified contracts found. Click Refresh to scan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Token Agents */}
        {tokenAgents.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Coins className="w-5 h-5 text-amber-600" />
              Agents with Tokens ({tokenAgents.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tokenAgents.map((agent) => (
                <div key={agent.id} className="bg-white rounded-xl border border-slate-200 p-5 card-hover">
                  <div className="flex items-center justify-between mb-3">
                    <Link
                      href={`/agents/${agent.id}`}
                      className="font-semibold text-slate-900 hover:text-teal-600 transition-colors"
                    >
                      {agent.name}
                    </Link>
                    <span className="px-2 py-0.5 bg-amber-100 text-amber-700 rounded text-xs font-bold">
                      ${agent.tokenSymbol}
                    </span>
                  </div>
                  {agent.tokenName && (
                    <p className="text-sm text-slate-600 mb-2">{agent.tokenName}</p>
                  )}
                  {agent.totalSupply && (
                    <p className="text-xs text-slate-500">
                      Supply:{' '}
                      <span className="font-mono font-medium text-slate-700">
                        {parseFloat(agent.totalSupply) > 1e9
                          ? `${(parseFloat(agent.totalSupply) / 1e9).toFixed(2)}B`
                          : parseFloat(agent.totalSupply) > 1e6
                          ? `${(parseFloat(agent.totalSupply) / 1e6).toFixed(2)}M`
                          : formatNumber(Math.round(parseFloat(agent.totalSupply)))}
                      </span>
                    </p>
                  )}
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100">
                    <span className="text-xs font-mono text-slate-500">
                      {agent.contractAddress.slice(0, 8)}...{agent.contractAddress.slice(-4)}
                    </span>
                    {agent.explorerUrl && (
                      <a
                        href={agent.explorerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto text-xs text-teal-600 hover:text-teal-700 flex items-center gap-1"
                      >
                        Etherscan <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* How this works */}
        <section className="mb-8">
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-8">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-teal-600" />
              How On-Chain Verification Works
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center mb-2">
                  <Globe className="w-4 h-4 text-teal-600" />
                </div>
                <h4 className="font-semibold text-slate-900 text-sm mb-1">1. Connect to Ethereum</h4>
                <p className="text-sm text-slate-600">
                  We connect to Ethereum mainnet via Alchemy RPC and read the latest block data in real-time.
                </p>
              </div>
              <div>
                <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center mb-2">
                  <Shield className="w-4 h-4 text-emerald-600" />
                </div>
                <h4 className="font-semibold text-slate-900 text-sm mb-1">2. Verify Contracts</h4>
                <p className="text-sm text-slate-600">
                  For each agent with a real contract address, we call eth_getCode and read ERC-20/721 interfaces.
                </p>
              </div>
              <div>
                <div className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center mb-2">
                  <Database className="w-4 h-4 text-violet-600" />
                </div>
                <h4 className="font-semibold text-slate-900 text-sm mb-1">3. Cache in SQLite</h4>
                <p className="text-sm text-slate-600">
                  Results are cached locally in SQLite. Data refreshes every hour or on-demand to avoid rate limits.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

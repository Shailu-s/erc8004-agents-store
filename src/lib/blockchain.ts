/**
 * On-Chain Intelligence Engine
 *
 * Reads live data from Ethereum mainnet via Alchemy RPC:
 * - Verifies if agent contracts are deployed on-chain
 * - Reads ERC-20 token data (name, symbol, supply)
 * - Checks the ERC-8004 Identity Registry
 * - Returns the current Ethereum block number
 *
 * This is the core technical differentiator of the app.
 */

import { ethers } from 'ethers';

const ERC8004_REGISTRY = '0x8004a6090Cd10A7288092483047B097295Fb8847';

// Minimal ERC-20 ABI for reading token data
const ERC20_ABI = [
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function decimals() view returns (uint8)',
  'function totalSupply() view returns (uint256)',
  'function balanceOf(address) view returns (uint256)',
];

// Minimal ERC-721 ABI
const ERC721_ABI = [
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function totalSupply() view returns (uint256)',
  'function supportsInterface(bytes4) view returns (bool)',
];

// ERC-165 interface IDs
const ERC721_INTERFACE_ID = '0x80ac58cd';
const ERC20_SELECTOR = '0x18160ddd'; // totalSupply()

export interface OnChainContractInfo {
  address: string;
  isDeployed: boolean;
  isErc20: boolean;
  isErc721: boolean;
  tokenName?: string;
  tokenSymbol?: string;
  totalSupply?: string;
  decimals?: number;
  codeSize?: number;
  error?: string;
}

export interface ChainStatus {
  blockNumber: number;
  gasPrice: string;
  networkName: string;
  chainId: number;
  registryDeployed: boolean;
  registryCodeSize: number;
  timestamp: string;
}

function getProvider(): ethers.JsonRpcProvider {
  const rpcUrl = process.env.ALCHEMY_RPC || process.env.NEXT_PUBLIC_ALCHEMY_RPC;
  if (!rpcUrl) {
    throw new Error('ALCHEMY_RPC environment variable not set');
  }
  return new ethers.JsonRpcProvider(rpcUrl);
}

/**
 * Get the current Ethereum network status
 */
export async function getChainStatus(): Promise<ChainStatus> {
  const provider = getProvider();

  const [blockNumber, feeData, network, registryCode] = await Promise.all([
    provider.getBlockNumber(),
    provider.getFeeData(),
    provider.getNetwork(),
    provider.getCode(ERC8004_REGISTRY),
  ]);

  return {
    blockNumber,
    gasPrice: feeData.gasPrice ? ethers.formatUnits(feeData.gasPrice, 'gwei') : '0',
    networkName: network.name === 'unknown' ? 'mainnet' : network.name,
    chainId: Number(network.chainId),
    registryDeployed: registryCode !== '0x' && registryCode.length > 2,
    registryCodeSize: Math.floor((registryCode.length - 2) / 2), // hex to bytes
    timestamp: new Date().toISOString(),
  };
}

/**
 * Verify a single contract address on Ethereum mainnet
 */
export async function verifyContract(address: string): Promise<OnChainContractInfo> {
  const provider = getProvider();
  const result: OnChainContractInfo = {
    address,
    isDeployed: false,
    isErc20: false,
    isErc721: false,
  };

  try {
    // Check if address is valid
    if (!ethers.isAddress(address)) {
      result.error = 'Invalid address format';
      return result;
    }

    // Get contract code
    const code = await provider.getCode(address);
    result.isDeployed = code !== '0x' && code.length > 2;
    result.codeSize = Math.floor((code.length - 2) / 2);

    if (!result.isDeployed) {
      return result;
    }

    // Try reading as ERC-20 token
    try {
      const erc20 = new ethers.Contract(address, ERC20_ABI, provider);
      const [name, symbol, decimals, totalSupply] = await Promise.allSettled([
        erc20.name(),
        erc20.symbol(),
        erc20.decimals(),
        erc20.totalSupply(),
      ]);

      if (name.status === 'fulfilled' && symbol.status === 'fulfilled') {
        result.isErc20 = true;
        result.tokenName = name.value as string;
        result.tokenSymbol = symbol.value as string;
        if (decimals.status === 'fulfilled') {
          result.decimals = Number(decimals.value);
        }
        if (totalSupply.status === 'fulfilled') {
          const dec = result.decimals || 18;
          result.totalSupply = ethers.formatUnits(totalSupply.value as bigint, dec);
        }
      }
    } catch {
      // Not an ERC-20 token, that's fine
    }

    // Try checking ERC-721 (ERC-165 supportsInterface)
    if (!result.isErc20) {
      try {
        const erc721 = new ethers.Contract(address, ERC721_ABI, provider);
        const supports = await erc721.supportsInterface(ERC721_INTERFACE_ID);
        result.isErc721 = supports;
        if (supports) {
          const [name, symbol] = await Promise.allSettled([
            erc721.name(),
            erc721.symbol(),
          ]);
          if (name.status === 'fulfilled') result.tokenName = name.value as string;
          if (symbol.status === 'fulfilled') result.tokenSymbol = symbol.value as string;
        }
      } catch {
        // Not ERC-721 either
      }
    }
  } catch (err) {
    result.error = err instanceof Error ? err.message : 'Unknown error';
  }

  return result;
}

/**
 * Batch verify multiple contracts
 * Processes in parallel with a concurrency limit to not overwhelm the RPC
 */
export async function batchVerifyContracts(
  addresses: { address: string; chain: string }[],
  concurrency = 5
): Promise<OnChainContractInfo[]> {
  const results: OnChainContractInfo[] = [];

  // Only verify Ethereum mainnet addresses (our RPC is for mainnet)
  const ethAddresses = addresses.filter(
    (a) => ['ethereum', 'multi-chain'].includes(a.chain) && ethers.isAddress(a.address)
  );

  // Process in batches
  for (let i = 0; i < ethAddresses.length; i += concurrency) {
    const batch = ethAddresses.slice(i, i + concurrency);
    const batchResults = await Promise.all(
      batch.map((a) => verifyContract(a.address))
    );
    results.push(...batchResults);
  }

  return results;
}

/**
 * Read the ERC-8004 Identity Registry
 */
export async function readERC8004Registry(): Promise<{
  isDeployed: boolean;
  contractInfo: OnChainContractInfo;
  registryAddress: string;
}> {
  const contractInfo = await verifyContract(ERC8004_REGISTRY);
  return {
    isDeployed: contractInfo.isDeployed,
    contractInfo,
    registryAddress: ERC8004_REGISTRY,
  };
}

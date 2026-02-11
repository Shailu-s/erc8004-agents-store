import { NextRequest, NextResponse } from 'next/server';
import { getChainStatus, batchVerifyContracts, readERC8004Registry, type OnChainContractInfo } from '@/lib/blockchain';
import { agents } from '@/data/agents';
import { getDb, dbUpsertOnChainData, dbGetAllOnChainData, type OnChainData } from '@/lib/db';

/**
 * GET /api/onchain — On-Chain Intelligence API
 *
 * Returns live Ethereum data:
 * - Current block number, gas price, chain info
 * - ERC-8004 registry status
 * - Verification status for all agent contracts with real addresses
 * - Cached results in SQLite for performance
 *
 * Query params:
 * - refresh=true — force re-fetch from chain (default: use cache if <1hr old)
 * - address=0x... — verify a single address
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const forceRefresh = searchParams.get('refresh') === 'true';
  const singleAddress = searchParams.get('address');

  try {
    // Initialize DB
    getDb();

    // 1. Get chain status (always live)
    const chainStatus = await getChainStatus();

    // 2. Single address verification
    if (singleAddress) {
      const [result] = await batchVerifyContracts([{ address: singleAddress, chain: 'ethereum' }]);
      if (result) {
        dbUpsertOnChainData({
          contractAddress: result.address,
          chain: 'ethereum',
          isDeployed: result.isDeployed,
          isErc20: result.isErc20,
          isErc721: result.isErc721,
          tokenName: result.tokenName,
          tokenSymbol: result.tokenSymbol,
          totalSupply: result.totalSupply,
          decimals: result.decimals,
        });
      }
      return NextResponse.json({ chainStatus, contract: result });
    }

    // 3. Check cache freshness
    const cached = dbGetAllOnChainData();
    const cacheAge = cached.length > 0
      ? (Date.now() - new Date(cached[0].last_checked).getTime()) / 1000 / 60
      : Infinity;
    const cacheIsStale = cacheAge > 60; // 1 hour

    let verifiedContracts: (OnChainContractInfo | OnChainData)[];

    if (forceRefresh || cacheIsStale || cached.length === 0) {
      // 4. Get all agents with real Ethereum addresses (length >= 42 means real-ish)
      const agentsWithRealAddresses = agents
        .filter((a) =>
          ['ethereum', 'multi-chain'].includes(a.blockchain) &&
          a.contractAddress.length >= 40 &&
          a.contractAddress.startsWith('0x')
        )
        .map((a) => ({ address: a.contractAddress, chain: a.blockchain, agentId: a.id, name: a.name }));

      // 5. Batch verify on-chain
      const results = await batchVerifyContracts(agentsWithRealAddresses);

      // 6. Cache results in SQLite
      for (const result of results) {
        const agent = agentsWithRealAddresses.find((a) => a.address.toLowerCase() === result.address.toLowerCase());
        dbUpsertOnChainData({
          contractAddress: result.address,
          chain: agent?.chain || 'ethereum',
          isDeployed: result.isDeployed,
          isErc20: result.isErc20,
          isErc721: result.isErc721,
          tokenName: result.tokenName,
          tokenSymbol: result.tokenSymbol,
          totalSupply: result.totalSupply,
          decimals: result.decimals,
        });
      }

      verifiedContracts = results;
    } else {
      verifiedContracts = cached;
    }

    // 7. ERC-8004 registry info
    const registry = await readERC8004Registry();

    // 8. Build enriched agent data
    const enrichedAgents = agents
      .filter((a) => a.contractAddress.length >= 40 && a.contractAddress.startsWith('0x'))
      .map((a) => {
        const onchain = verifiedContracts.find((v) => {
          const addr = 'address' in v ? v.address : v.contract_address;
          return addr.toLowerCase() === a.contractAddress.toLowerCase();
        });

        const isDeployed = onchain
          ? ('isDeployed' in onchain ? onchain.isDeployed : !!onchain.is_deployed)
          : false;
        const isErc20 = onchain
          ? ('isErc20' in onchain ? onchain.isErc20 : !!onchain.is_erc20)
          : false;

        return {
          id: a.id,
          name: a.name,
          contractAddress: a.contractAddress,
          blockchain: a.blockchain,
          tokenSymbol: a.tokenSymbol,
          verified: isDeployed,
          isErc20,
          tokenName: onchain && 'tokenName' in onchain ? onchain.tokenName : (onchain as OnChainData)?.token_name,
          totalSupply: onchain && 'totalSupply' in onchain ? onchain.totalSupply : (onchain as OnChainData)?.total_supply,
          explorerUrl: a.explorerUrl,
        };
      });

    // Stats
    const totalVerified = enrichedAgents.filter((a) => a.verified).length;
    const totalTokens = enrichedAgents.filter((a) => a.isErc20).length;

    return NextResponse.json({
      chainStatus,
      registry: {
        address: registry.registryAddress,
        isDeployed: registry.isDeployed,
        codeSize: registry.contractInfo.codeSize,
      },
      agents: enrichedAgents,
      stats: {
        totalAgentsChecked: enrichedAgents.length,
        verifiedOnChain: totalVerified,
        withTokens: totalTokens,
        cacheAgeMinutes: Math.round(cacheAge),
        lastRefreshed: new Date().toISOString(),
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: `On-chain data fetch failed: ${message}` },
      { status: 500 }
    );
  }
}

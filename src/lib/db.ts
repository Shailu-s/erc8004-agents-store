/**
 * SQLite Database Layer
 *
 * Real persistence using better-sqlite3.
 * Stores bookmarks, reviews, submissions, and on-chain cache.
 */

import Database from 'better-sqlite3';
import path from 'path';

let db: Database.Database | null = null;

function getDbPath(): string {
  return process.env.DATABASE_PATH || path.join(process.cwd(), 'data', 'agents.db');
}

export function getDb(): Database.Database {
  if (!db) {
    const dbPath = getDbPath();
    db = new Database(dbPath);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    initializeSchema(db);
  }
  return db;
}

function initializeSchema(database: Database.Database) {
  database.exec(`
    CREATE TABLE IF NOT EXISTS bookmarks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      wallet_address TEXT NOT NULL COLLATE NOCASE,
      agent_id TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(wallet_address, agent_id)
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      agent_id TEXT NOT NULL,
      wallet_address TEXT NOT NULL COLLATE NOCASE,
      user_name TEXT NOT NULL,
      rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5),
      comment TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      short_description TEXT,
      description TEXT,
      category TEXT,
      tags TEXT,
      website TEXT,
      demo_url TEXT,
      contract_address TEXT,
      blockchain TEXT,
      difficulty TEXT,
      is_free INTEGER DEFAULT 1,
      price TEXT,
      submitted_by TEXT,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS onchain_cache (
      contract_address TEXT PRIMARY KEY COLLATE NOCASE,
      chain TEXT NOT NULL,
      is_deployed INTEGER DEFAULT 0,
      is_erc20 INTEGER DEFAULT 0,
      token_name TEXT,
      token_symbol TEXT,
      total_supply TEXT,
      decimals INTEGER,
      is_erc721 INTEGER DEFAULT 0,
      verified_at DATETIME,
      last_checked DATETIME DEFAULT CURRENT_TIMESTAMP,
      raw_data TEXT
    );

    CREATE TABLE IF NOT EXISTS agent_launches (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      wallet_address TEXT NOT NULL COLLATE NOCASE,
      agent_id TEXT NOT NULL,
      launched_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS idx_bookmarks_wallet ON bookmarks(wallet_address);
    CREATE INDEX IF NOT EXISTS idx_reviews_agent ON reviews(agent_id);
    CREATE INDEX IF NOT EXISTS idx_launches_wallet ON agent_launches(wallet_address);
  `);
}

// ─── Bookmarks ──────────────────────────────────────────────

export function dbGetBookmarks(walletAddress: string): string[] {
  const db = getDb();
  const rows = db.prepare('SELECT agent_id FROM bookmarks WHERE wallet_address = ? ORDER BY created_at DESC').all(walletAddress) as { agent_id: string }[];
  return rows.map((r) => r.agent_id);
}

export function dbAddBookmark(walletAddress: string, agentId: string): void {
  const db = getDb();
  db.prepare('INSERT OR IGNORE INTO bookmarks (wallet_address, agent_id) VALUES (?, ?)').run(walletAddress, agentId);
}

export function dbRemoveBookmark(walletAddress: string, agentId: string): void {
  const db = getDb();
  db.prepare('DELETE FROM bookmarks WHERE wallet_address = ? AND agent_id = ?').run(walletAddress, agentId);
}

export function dbIsBookmarked(walletAddress: string, agentId: string): boolean {
  const db = getDb();
  const row = db.prepare('SELECT 1 FROM bookmarks WHERE wallet_address = ? AND agent_id = ?').get(walletAddress, agentId);
  return !!row;
}

// ─── Reviews ────────────────────────────────────────────────

export interface DbReview {
  id: number;
  agent_id: string;
  wallet_address: string;
  user_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export function dbGetReviews(agentId: string): DbReview[] {
  const db = getDb();
  return db.prepare('SELECT * FROM reviews WHERE agent_id = ? ORDER BY created_at DESC').all(agentId) as DbReview[];
}

export function dbAddReview(agentId: string, walletAddress: string, userName: string, rating: number, comment: string): DbReview {
  const db = getDb();
  const result = db.prepare(
    'INSERT INTO reviews (agent_id, wallet_address, user_name, rating, comment) VALUES (?, ?, ?, ?, ?)'
  ).run(agentId, walletAddress, userName, rating, comment);
  return db.prepare('SELECT * FROM reviews WHERE id = ?').get(result.lastInsertRowid) as DbReview;
}

// ─── Submissions ────────────────────────────────────────────

export interface DbSubmission {
  id: number;
  name: string;
  short_description: string;
  description: string;
  category: string;
  tags: string;
  website: string;
  demo_url: string;
  contract_address: string;
  blockchain: string;
  difficulty: string;
  is_free: number;
  price: string;
  submitted_by: string;
  status: string;
  created_at: string;
}

export function dbAddSubmission(data: {
  name: string; shortDescription: string; description: string;
  category: string; tags: string; website: string; demoUrl: string;
  contractAddress: string; blockchain: string; difficulty: string;
  isFree: boolean; price: string; submittedBy: string;
}): DbSubmission {
  const db = getDb();
  const result = db.prepare(`
    INSERT INTO submissions (name, short_description, description, category, tags, website, demo_url, contract_address, blockchain, difficulty, is_free, price, submitted_by)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    data.name, data.shortDescription, data.description, data.category,
    data.tags, data.website, data.demoUrl, data.contractAddress,
    data.blockchain, data.difficulty, data.isFree ? 1 : 0, data.price, data.submittedBy
  );
  return db.prepare('SELECT * FROM submissions WHERE id = ?').get(result.lastInsertRowid) as DbSubmission;
}

export function dbGetSubmissions(status?: string): DbSubmission[] {
  const db = getDb();
  if (status) {
    return db.prepare('SELECT * FROM submissions WHERE status = ? ORDER BY created_at DESC').all(status) as DbSubmission[];
  }
  return db.prepare('SELECT * FROM submissions ORDER BY created_at DESC').all() as DbSubmission[];
}

// ─── On-Chain Cache ─────────────────────────────────────────

export interface OnChainData {
  contract_address: string;
  chain: string;
  is_deployed: number;
  is_erc20: number;
  token_name: string | null;
  token_symbol: string | null;
  total_supply: string | null;
  decimals: number | null;
  is_erc721: number;
  verified_at: string | null;
  last_checked: string;
}

export function dbGetOnChainData(contractAddress: string): OnChainData | undefined {
  const db = getDb();
  return db.prepare('SELECT * FROM onchain_cache WHERE contract_address = ?').get(contractAddress) as OnChainData | undefined;
}

export function dbUpsertOnChainData(data: {
  contractAddress: string; chain: string; isDeployed: boolean;
  isErc20: boolean; tokenName?: string; tokenSymbol?: string;
  totalSupply?: string; decimals?: number; isErc721: boolean;
}): void {
  const db = getDb();
  db.prepare(`
    INSERT INTO onchain_cache (contract_address, chain, is_deployed, is_erc20, token_name, token_symbol, total_supply, decimals, is_erc721, last_checked)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(contract_address) DO UPDATE SET
      is_deployed = excluded.is_deployed,
      is_erc20 = excluded.is_erc20,
      token_name = excluded.token_name,
      token_symbol = excluded.token_symbol,
      total_supply = excluded.total_supply,
      decimals = excluded.decimals,
      is_erc721 = excluded.is_erc721,
      last_checked = CURRENT_TIMESTAMP
  `).run(
    data.contractAddress, data.chain, data.isDeployed ? 1 : 0,
    data.isErc20 ? 1 : 0, data.tokenName || null, data.tokenSymbol || null,
    data.totalSupply || null, data.decimals || null, data.isErc721 ? 1 : 0
  );
}

export function dbGetAllOnChainData(): OnChainData[] {
  const db = getDb();
  return db.prepare('SELECT * FROM onchain_cache ORDER BY last_checked DESC').all() as OnChainData[];
}

// ─── Agent Launches ─────────────────────────────────────────

export function dbRecordLaunch(walletAddress: string, agentId: string): void {
  const db = getDb();
  db.prepare('INSERT INTO agent_launches (wallet_address, agent_id) VALUES (?, ?)').run(walletAddress, agentId);
}

export function dbGetLaunches(walletAddress: string): string[] {
  const db = getDb();
  const rows = db.prepare('SELECT DISTINCT agent_id FROM agent_launches WHERE wallet_address = ? ORDER BY launched_at DESC').all(walletAddress) as { agent_id: string }[];
  return rows.map((r) => r.agent_id);
}

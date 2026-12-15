-- Proof of Worth (/pow/) — x402 catalog and public receipts.
-- Apply to the dnai-reservations D1 database (binding DB):
--   npx wrangler d1 execute dnai-reservations --remote --file=migrations/pow/0001_pow.sql
-- Item CONTENT is loaded separately (never committed: this repo is public).

CREATE TABLE IF NOT EXISTS pow_items (
  id           TEXT PRIMARY KEY,          -- url slug, e.g. 'agent-brief'
  kind         TEXT NOT NULL,             -- 'vault' (readers) | 'agent' (AI agents)
  title        TEXT NOT NULL,
  teaser       TEXT NOT NULL DEFAULT '',  -- free, shown before purchase
  price_usdc   TEXT NOT NULL,             -- decimal string, e.g. '1.00'
  content_json TEXT NOT NULL DEFAULT '{}',-- paid content (JSON), returned after settlement
  released     INTEGER NOT NULL DEFAULT 0,-- 0 = listed as coming soon, never charged
  sort         INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS pow_receipts (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  item_id     TEXT NOT NULL,
  kind        TEXT NOT NULL,
  amount_usdc TEXT NOT NULL,
  network     TEXT NOT NULL,
  tx_hash     TEXT,
  payer       TEXT,
  created_at  TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS pow_receipts_created ON pow_receipts (created_at);

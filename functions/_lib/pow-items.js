// Proof of Worth — catalog access (D1, binding DB).
// Paid content lives ONLY in D1 (table pow_items), never in this public repo.
// Schema: migrations/pow/0001_pow.sql

export async function listItems(env) {
  if (!env.DB) return [];
  try {
    const { results } = await env.DB.prepare(
      'SELECT id, kind, title, teaser, price_usdc, released, sort FROM pow_items ORDER BY kind, sort, id'
    ).all();
    return results || [];
  } catch {
    return []; // tables not created yet
  }
}

export async function getItem(env, id) {
  if (!env.DB) return null;
  try {
    return await env.DB.prepare('SELECT * FROM pow_items WHERE id = ?').bind(id).first();
  } catch {
    return null;
  }
}

export async function recordReceipt(env, r) {
  if (!env.DB) return;
  try {
    await env.DB.prepare(
      'INSERT INTO pow_receipts (item_id, kind, amount_usdc, network, tx_hash, payer, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
    )
      .bind(r.itemId, r.kind, r.amount, r.network, r.tx || null, r.payer || null, new Date().toISOString())
      .run();
  } catch {
    // a failed log must never block content the buyer already paid for
  }
}

export async function listReceipts(env, limit = 25) {
  if (!env.DB) return { receipts: [], totals: { count: 0, usdc: 0 } };
  try {
    const { results } = await env.DB.prepare(
      'SELECT r.item_id, r.kind, r.amount_usdc, r.network, r.tx_hash, r.payer, r.created_at, i.title FROM pow_receipts r LEFT JOIN pow_items i ON i.id = r.item_id ORDER BY r.id DESC LIMIT ?'
    )
      .bind(limit)
      .all();
    const t = await env.DB.prepare('SELECT COUNT(*) AS n, COALESCE(SUM(CAST(amount_usdc AS REAL)), 0) AS usdc FROM pow_receipts').first();
    return { receipts: results || [], totals: { count: t?.n || 0, usdc: Math.round((t?.usdc || 0) * 100) / 100 } };
  } catch {
    return { receipts: [], totals: { count: 0, usdc: 0 } };
  }
}

export const publicItem = (i) => ({
  id: i.id,
  kind: i.kind,
  title: i.title,
  teaser: i.teaser,
  price: `${i.price_usdc} USDC`,
  released: !!i.released,
  url: `https://cloudcontrolllc.com/pow/api/item/${i.id}`,
});

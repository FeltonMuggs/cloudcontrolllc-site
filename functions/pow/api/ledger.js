// GET /pow/api/ledger — FREE, the public record of every payment this page has taken.
// "My balance on the poker sites was a number someone else controlled.
//  Every dollar this page earns sits on a public ledger anyone can check."
import { json, CORS, cfg, explorerTx, shortAddr, isAddress } from '../../_lib/x402.js';
import { listReceipts } from '../../_lib/pow-items.js';

export const onRequestOptions = () => new Response(null, { headers: CORS });

export async function onRequestGet({ env }) {
  const c = cfg(env);
  const { receipts, totals } = await listReceipts(env, 25);
  return json(
    {
      network: c.network,
      payTo: isAddress(c.payTo) ? c.payTo : null,
      totals,
      receipts: receipts.map((r) => ({
        item: r.title || r.item_id,
        kind: r.kind,
        amount: `${r.amount_usdc} USDC`,
        payer: shortAddr(r.payer),
        transaction: r.tx_hash,
        explorer: explorerTx(r.network, r.tx_hash),
        at: r.created_at,
      })),
    },
    200,
    { 'Cache-Control': 'public, max-age=30' }
  );
}

// GET /pow/api/item/:id — one paid Proof of Worth item (a Vault outtake for readers,
// or a brief for AI agents). Priced per item in D1; paid with USDC over x402.
import { charge, json, CORS, explorerTx } from '../../../_lib/x402.js';
import { getItem, recordReceipt } from '../../../_lib/pow-items.js';

export const onRequestOptions = () => new Response(null, { headers: CORS });

export async function onRequestGet({ request, env, params }) {
  const id = String(params.id || '').slice(0, 64);
  const item = await getItem(env, id);
  if (!item) return json({ error: 'No such item', catalog: 'https://cloudcontrolllc.com/pow/api/book' }, 404);
  // Never take money for something that isn't released yet.
  if (!item.released) return json({ id, title: item.title, status: 'Not released yet', catalog: 'https://cloudcontrolllc.com/pow/api/book' }, 409);

  const paid = await charge(request, env, {
    id,
    price: item.price_usdc,
    description: `Proof of Worth: ${item.title}`,
  });
  if (!paid.ok) return paid.response;

  await recordReceipt(env, {
    itemId: id,
    kind: item.kind,
    amount: item.price_usdc,
    network: paid.network,
    tx: paid.transaction,
    payer: paid.payer,
  });

  let content;
  try {
    content = JSON.parse(item.content_json);
  } catch {
    content = { text: item.content_json };
  }
  return json(
    {
      id,
      title: item.title,
      kind: item.kind,
      content,
      receipt: {
        paid: `${item.price_usdc} USDC`,
        network: paid.network,
        transaction: paid.transaction,
        explorer: explorerTx(paid.network, paid.transaction),
        ledger: 'https://cloudcontrolllc.com/pow/#ledger',
      },
      book: { title: 'Cocaine & Blockchain: A Proof of Worth Story', author: 'Felton Muggs', preorder: 'https://www.amazon.com/dp/B0HLDLZ9V8' },
    },
    200,
    paid.responseHeaders
  );
}

// Proof of Worth — x402 v2 payment helper for Cloudflare Pages Functions.
//
// Implements the server side of the x402 handshake with no dependencies:
//   1. Client requests a paid resource with no payment  -> HTTP 402 + PAYMENT-REQUIRED header
//   2. Client (wallet or AI agent) signs a USDC transferWithAuthorization (EIP-3009)
//      and retries with a PAYMENT-SIGNATURE header
//   3. We ask the facilitator to /verify, then /settle, on-chain
//   4. Only after settlement do we return the content, plus a PAYMENT-RESPONSE header
//
// Configuration (Pages project env vars; defaults = Base Sepolia testnet):
//   POW_PAY_TO          receiving wallet (0x...). Required: endpoints return 503 until set.
//   POW_NETWORK         CAIP-2 network id. eip155:84532 = Base Sepolia, eip155:8453 = Base mainnet
//   POW_USDC_ASSET      USDC contract on that network
//   POW_FACILITATOR_URL facilitator base URL (x402.org is testnet-only)
//   POW_FACILITATOR_AUTH optional "Bearer ..." header for facilitators that require one

const DEFAULTS = {
  POW_NETWORK: 'eip155:84532',
  POW_USDC_ASSET: '0x036CbD53842c5426634e7929541eC2318f3dCF7e', // USDC on Base Sepolia
  POW_FACILITATOR_URL: 'https://x402.org/facilitator',
};
export const USDC_BASE_MAINNET = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';

export function cfg(env) {
  const get = (k) => (env && env[k]) || DEFAULTS[k] || '';
  return {
    payTo: get('POW_PAY_TO'),
    network: get('POW_NETWORK'),
    asset: get('POW_USDC_ASSET'),
    facilitator: get('POW_FACILITATOR_URL').replace(/\/$/, ''),
    facilitatorAuth: get('POW_FACILITATOR_AUTH'),
  };
}

export const isAddress = (a) => !!a && /^0x[0-9a-fA-F]{40}$/.test(a);
export const isTestnet = (network) => network === 'eip155:84532';
export const chainIdOf = (network) => Number(String(network).split(':')[1]);
export function explorerTx(network, tx) {
  if (!tx) return null;
  return isTestnet(network) ? `https://sepolia.basescan.org/tx/${tx}` : `https://basescan.org/tx/${tx}`;
}

export function toAtomic(usdc) {
  const [whole, frac = ''] = String(usdc).trim().split('.');
  return (BigInt(whole || '0') * 1000000n + BigInt((frac + '000000').slice(0, 6))).toString();
}

export const b64encode = (obj) => {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
};
export const b64decode = (s) => {
  const bin = atob(String(s).trim());
  return JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
};

export const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'PAYMENT-SIGNATURE, X-PAYMENT, Content-Type',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Expose-Headers': 'PAYMENT-REQUIRED, PAYMENT-RESPONSE',
};

export function json(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS, ...headers },
  });
}

export function requirements(env, priceUsdc) {
  const c = cfg(env);
  return {
    scheme: 'exact',
    network: c.network,
    amount: toAtomic(priceUsdc),
    asset: c.asset,
    payTo: c.payTo,
    maxTimeoutSeconds: 300,
    extra: { name: isTestnet(c.network) ? 'USDC' : 'USD Coin', version: '2' },
  };
}

function paymentRequired(env, item, url, error) {
  return {
    x402Version: 2,
    error,
    resource: { url, description: item.description, mimeType: 'application/json' },
    accepts: [requirements(env, item.price)],
  };
}

export function send402(env, item, url, error = 'Payment required') {
  const body = paymentRequired(env, item, url, error);
  return json(body, 402, { 'PAYMENT-REQUIRED': b64encode(body), 'Cache-Control': 'no-store' });
}

const same = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();
function matches(accepted, req) {
  return (
    accepted &&
    same(accepted.scheme, req.scheme) &&
    same(accepted.network, req.network) &&
    same(accepted.asset, req.asset) &&
    same(accepted.payTo, req.payTo) &&
    String(accepted.amount) === req.amount
  );
}

async function facilitator(env, op, paymentPayload, paymentRequirements) {
  const c = cfg(env);
  const headers = { 'Content-Type': 'application/json' };
  if (c.facilitatorAuth) headers.Authorization = c.facilitatorAuth;
  const r = await fetch(`${c.facilitator}/${op}`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ x402Version: 2, paymentPayload, paymentRequirements }),
  });
  const text = await r.text();
  try {
    return JSON.parse(text);
  } catch {
    return { error: `facilitator ${op} returned HTTP ${r.status}` };
  }
}

/**
 * Charge for `item` ({ id, price, description }). Returns
 *   { ok: true, settlement, payer, transaction }  when paid and settled, or
 *   { ok: false, response }                       a 402/503 Response to return as-is.
 */
export async function charge(request, env, item) {
  const c = cfg(env);
  if (!isAddress(c.payTo)) {
    return { ok: false, response: json({ error: 'Payments are not switched on yet: the receiving wallet (POW_PAY_TO) is not configured.' }, 503) };
  }
  const sig = request.headers.get('payment-signature') || request.headers.get('x-payment');
  if (!sig) return { ok: false, response: send402(env, item, request.url) };

  let payload;
  try {
    payload = b64decode(sig);
  } catch {
    return { ok: false, response: send402(env, item, request.url, 'Invalid PAYMENT-SIGNATURE header') };
  }
  const req = requirements(env, item.price);
  if (payload?.x402Version !== 2 || !matches(payload.accepted, req)) {
    return { ok: false, response: send402(env, item, request.url, "Payment does not match this resource's price, network or wallet") };
  }
  const v = await facilitator(env, 'verify', payload, req);
  if (!v?.isValid) {
    return { ok: false, response: send402(env, item, request.url, v?.invalidReason || v?.error || 'Payment verification failed') };
  }
  const s = await facilitator(env, 'settle', payload, req);
  if (!s?.success) {
    return { ok: false, response: send402(env, item, request.url, s?.errorReason || s?.error || 'Payment settlement failed') };
  }
  return {
    ok: true,
    settlement: s,
    payer: s.payer ?? v.payer ?? payload?.payload?.authorization?.from ?? null,
    transaction: s.transaction ?? null,
    network: c.network,
    responseHeaders: { 'PAYMENT-RESPONSE': b64encode(s), 'Cache-Control': 'no-store' },
  };
}

export function shortAddr(a) {
  return a && a.length > 12 ? `${a.slice(0, 6)}…${a.slice(-4)}` : a || null;
}

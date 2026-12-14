'use client';

import { useState } from 'react';

const ENDPOINT = '/lab/unlock';
// Always call the production paywall (a Cloudflare Worker on cloudcontrolllc.com),
// so the button also works on Pages preview deployments. The Worker sends CORS headers.
const ENDPOINT_URL = `https://cloudcontrolllc.com${ENDPOINT}`;

function decode(header) {
  try {
    const bin = atob(header.trim());
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null;
  }
}

const NETWORKS = { 'eip155:84532': 'Base Sepolia (test network)', 'eip155:8453': 'Base' };

export default function LiveRequest() {
  const [state, setState] = useState({ status: 'idle' });

  async function run() {
    setState({ status: 'loading' });
    try {
      const res = await fetch(ENDPOINT_URL, { headers: { accept: 'application/json' }, cache: 'no-store' });
      const header = res.headers.get('payment-required');
      const tag = header ? decode(header) : null;
      setState({ status: 'done', code: res.status, tag, raw: header });
    } catch (e) {
      setState({ status: 'error', message: String(e) });
    }
  }

  const offer = state.tag?.accepts?.[0];
  const price = offer ? (Number(offer.amount) / 1e6).toFixed(2) : null;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-3xl border border-white/10 bg-white/4 p-8">
        <h3 className="font-serif text-2xl font-semibold text-cream">The live request</h3>
        <p className="mt-3 leading-relaxed text-sky-light/80">
          Press the button to ask <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-wheat-light">{ENDPOINT}</code> for its content without paying, just like an AI agent would.
        </p>
        <button
          type="button"
          onClick={run}
          disabled={state.status === 'loading'}
          className="mt-8 rounded-full bg-wheat px-6 py-3 text-sm font-semibold text-navy-900 shadow-lg shadow-wheat/20 transition-transform hover:scale-[1.04] active:scale-95 disabled:opacity-60"
        >
          {state.status === 'loading' ? 'Asking…' : 'Request the paid page'}
        </button>

        {state.status === 'done' && (
          <div className="mt-8 space-y-3 text-sm">
            <p className="flex items-center gap-2 text-cream">
              <span className={`h-2 w-2 rounded-full ${state.code === 402 ? 'bg-wheat' : 'bg-field'}`} />
              The server answered <strong className="font-mono text-wheat-light">HTTP {state.code}</strong>
              {state.code === 402 ? ' Payment Required' : ''}
            </p>
            {offer && (
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 rounded-2xl border border-white/10 bg-navy-900/60 p-5">
                <dt className="text-sky-light/60">Price</dt>
                <dd className="font-semibold text-cream">{price} USDC</dd>
                <dt className="text-sky-light/60">Network</dt>
                <dd className="text-cream">{NETWORKS[offer.network] || offer.network}</dd>
                <dt className="text-sky-light/60">Pay to</dt>
                <dd className="break-all font-mono text-xs text-sky-light">{offer.payTo}</dd>
              </dl>
            )}
            <p className="text-sky-light/60">That price tag is all an agent needs. It signs a USDC payment, asks again, and gets the content.</p>
          </div>
        )}
        {state.status === 'error' && (
          <p className="mt-6 text-sm text-wheat-light">The request didn&rsquo;t go through. Try again in a moment.</p>
        )}
      </div>

      <div className="overflow-hidden rounded-3xl border border-white/10 bg-navy-900 shadow-2xl shadow-black/40">
        <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-wheat" />
          <span className="h-2.5 w-2.5 rounded-full bg-field" />
          <span className="h-2.5 w-2.5 rounded-full bg-sky" />
          <span className="ml-2 text-xs font-semibold text-sky-light/60">Terminal</span>
        </div>
        <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-relaxed text-sky-light/90">
{`# Step 1: ask without paying
`}<span className="text-wheat-light">curl</span>{` -i https://cloudcontrolllc.com${ENDPOINT}

# What comes back
HTTP/2 402
payment-required: `}<span className="text-cream">{state.raw ? `${state.raw.slice(0, 28)}…` : 'eyJ4NDAyVmVyc2lvbiI6Mi…'}</span>{`

# Step 2: pay it like an agent (Node.js)
`}<span className="text-wheat-light">npm</span>{` i @x402/fetch @x402/evm viem
# wrap fetch with wrapFetchWithPayment(fetch, client),
# then fetch the same URL: it pays 0.01 USDC
# and returns a receipt with the transaction hash.`}
        </pre>
      </div>
    </div>
  );
}

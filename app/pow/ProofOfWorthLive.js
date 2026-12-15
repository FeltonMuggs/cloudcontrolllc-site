'use client';

/* Proof of Worth — live sections of /pow/: the Vault (paid extras for readers),
 * agent access (paid briefs for AI agents) and the public Ledger.
 * Payments: x402 v2, USDC on Base. The browser wallet signs an EIP-3009
 * transferWithAuthorization; Pages Functions in functions/pow/api/ verify and
 * settle it through the facilitator, then return the content.
 */

import { useCallback, useEffect, useState } from 'react';

const API = '/pow/api';
const CHAINS = {
  8453: { chainName: 'Base', rpcUrls: ['https://mainnet.base.org'], blockExplorerUrls: ['https://basescan.org'] },
  84532: { chainName: 'Base Sepolia', rpcUrls: ['https://sepolia.base.org'], blockExplorerUrls: ['https://sepolia.basescan.org'] },
};

const b64 = (obj) => {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let bin = '';
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
};
const unb64 = (s) => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s), (c) => c.charCodeAt(0))));
const randomNonce = () => '0x' + Array.from(crypto.getRandomValues(new Uint8Array(32)), (b) => b.toString(16).padStart(2, '0')).join('');
const store = {
  get(k) {
    try {
      return JSON.parse(localStorage.getItem(k) || 'null');
    } catch {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {}
  },
};

async function ensureChain(eth, chainId) {
  const hex = '0x' + chainId.toString(16);
  try {
    await eth.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: hex }] });
  } catch (e) {
    if (e && e.code === 4902 && CHAINS[chainId]) {
      await eth.request({
        method: 'wallet_addEthereumChain',
        params: [{ chainId: hex, nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 }, ...CHAINS[chainId] }],
      });
    } else throw e;
  }
}

/** The full x402 handshake from a browser wallet. Returns the paid JSON. */
async function payAndFetch(url, onStep) {
  onStep('Asking for the price…');
  const first = await fetch(url, { headers: { Accept: 'application/json' } });
  if (first.ok) return first.json();
  if (first.status !== 402) {
    const err = await first.json().catch(() => ({}));
    throw new Error(err.error || err.status || `Request failed (${first.status})`);
  }
  const header = first.headers.get('PAYMENT-REQUIRED');
  const required = header ? unb64(header) : await first.json();
  const req = required.accepts && required.accepts[0];
  if (!req) throw new Error('No payment options offered.');

  const eth = typeof window !== 'undefined' && window.ethereum;
  if (!eth) throw new Error('This needs a browser wallet (Coinbase Wallet or MetaMask) holding USDC on Base.');
  onStep('Connect your wallet…');
  const [from] = await eth.request({ method: 'eth_requestAccounts' });
  const chainId = Number(String(req.network).split(':')[1]);
  await ensureChain(eth, chainId);

  const now = Math.floor(Date.now() / 1000);
  const authorization = {
    from,
    to: req.payTo,
    value: String(req.amount),
    validAfter: String(now - 600),
    validBefore: String(now + (req.maxTimeoutSeconds || 300)),
    nonce: randomNonce(),
  };
  const typedData = {
    types: {
      EIP712Domain: [
        { name: 'name', type: 'string' },
        { name: 'version', type: 'string' },
        { name: 'chainId', type: 'uint256' },
        { name: 'verifyingContract', type: 'address' },
      ],
      TransferWithAuthorization: [
        { name: 'from', type: 'address' },
        { name: 'to', type: 'address' },
        { name: 'value', type: 'uint256' },
        { name: 'validAfter', type: 'uint256' },
        { name: 'validBefore', type: 'uint256' },
        { name: 'nonce', type: 'bytes32' },
      ],
    },
    primaryType: 'TransferWithAuthorization',
    domain: { name: req.extra?.name || 'USD Coin', version: req.extra?.version || '2', chainId, verifyingContract: req.asset },
    message: authorization,
  };
  onStep('Approve the USDC payment in your wallet…');
  const signature = await eth.request({ method: 'eth_signTypedData_v4', params: [from, JSON.stringify(typedData)] });

  onStep('Settling on-chain…');
  const paid = await fetch(url, {
    headers: {
      Accept: 'application/json',
      'PAYMENT-SIGNATURE': b64({ x402Version: 2, resource: required.resource, accepted: req, payload: { signature, authorization } }),
    },
  });
  const body = await paid.json().catch(() => ({}));
  if (!paid.ok) throw new Error(body.error || `Payment failed (${paid.status})`);
  return body;
}

function Content({ content }) {
  if (!content) return null;
  const paras = Array.isArray(content.paragraphs) ? content.paragraphs : content.text ? String(content.text).split(/\n{2,}/) : [];
  return (
    <div className="mt-5 space-y-4 border-t border-white/10 pt-5 text-[15px] leading-relaxed text-sky-light/85">
      {content.audio_url && <audio controls preload="none" src={content.audio_url} className="w-full" />}
      {paras.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      {Array.isArray(content.images) &&
        content.images.map((src) => <img key={src} src={src} alt="" className="rounded-lg ring-1 ring-white/10" loading="lazy" />)}
    </div>
  );
}

function VaultCard({ item, enabled }) {
  const key = `pow-unlocked:${item.id}`;
  const [state, setState] = useState({ step: '', error: '', result: null });
  useEffect(() => {
    const saved = store.get(key);
    if (saved) setState((s) => ({ ...s, result: saved }));
  }, [key]);

  const unlock = async () => {
    setState({ step: 'Starting…', error: '', result: null });
    try {
      const result = await payAndFetch(`${API}/item/${item.id}`, (step) => setState((s) => ({ ...s, step })));
      store.set(key, result);
      setState({ step: '', error: '', result });
    } catch (e) {
      setState({ step: '', error: e?.message || 'Something went wrong.', result: null });
    }
  };

  const { step, error, result } = state;
  return (
    <div className={`flex flex-col rounded-2xl border p-6 ${item.released ? 'border-wheat/40 bg-wheat/[0.06]' : 'border-white/10 bg-navy/60'}`}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-serif text-xl font-medium text-cream">{item.title}</h3>
        <span className="flex-none rounded-full bg-white/5 px-2.5 py-1 font-mono text-[11px] text-wheat">{item.price}</span>
      </div>
      <p className="mt-2 leading-relaxed text-sky-light/75">{item.teaser}</p>
      {result ? (
        <>
          <Content content={result.content} />
          {result.receipt?.explorer && (
            <a href={result.receipt.explorer} target="_blank" rel="noopener noreferrer" className="mt-4 font-mono text-xs text-field hover:underline">
              Paid {result.receipt.paid} · view transaction &rarr;
            </a>
          )}
        </>
      ) : (
        <div className="mt-auto pt-6">
          {item.released && enabled ? (
            <button
              type="button"
              onClick={unlock}
              disabled={!!step}
              className="w-full rounded-full bg-wheat px-5 py-3 text-sm font-semibold text-navy-900 transition-transform hover:scale-[1.03] disabled:cursor-wait disabled:opacity-70"
            >
              {step || `Unlock for ${item.price}`}
            </button>
          ) : (
            <span className="block rounded-full border border-white/15 px-5 py-3 text-center text-sm text-sky-light/60">{item.released ? 'Opening soon' : 'Coming soon'}</span>
          )}
          {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
        </div>
      )}
    </div>
  );
}

function when(iso) {
  try {
    return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  } catch {
    return '';
  }
}

export default function ProofOfWorthLive() {
  const [book, setBook] = useState(null);
  const [ledger, setLedger] = useState(null);

  const load = useCallback(() => {
    fetch(`${API}/book`).then((r) => (r.ok ? r.json() : null)).then(setBook).catch(() => setBook(null));
    fetch(`${API}/ledger`).then((r) => (r.ok ? r.json() : null)).then(setLedger).catch(() => setLedger(null));
  }, []);
  useEffect(load, [load]);

  const vault = (book?.catalog || []).filter((i) => i.kind === 'vault');
  const agentItems = (book?.catalog || []).filter((i) => i.kind === 'agent');
  const enabled = !!book?.payments?.enabled;
  const testnet = book?.payments?.network === 'eip155:84532';

  return (
    <>
      {/* ---------- the vault ---------- */}
      <section id="vault" className="border-t border-white/10 bg-navy-deep px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-wheat">The Proof of Worth Vault</p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-cream md:text-4xl">What didn&apos;t make the book. A dollar each, on the record.</h2>
            <p className="mt-6 text-lg leading-relaxed text-sky-light/80">
              Deleted scenes, raw voice memos and music from the making of the book. None of it is in the book. Each piece unlocks for one
              dollar in USDC, paid straight from your wallet. No account, no card, no middleman, and every payment lands on the public ledger
              below.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {vault.length > 0
              ? vault.map((item) => <VaultCard key={item.id} item={item} enabled={enabled} />)
              : ['Deleted scenes', 'Raw voice memos', 'Music'].map((t) => (
                  <div key={t} className="rounded-2xl border border-white/10 bg-navy/60 p-6">
                    <h3 className="font-serif text-xl font-medium text-cream">{t}</h3>
                    <p className="mt-2 text-sky-light/60">Opening soon.</p>
                  </div>
                ))}
          </div>
          <p className="mt-6 text-sm text-sky-light/60">
            Pays with a browser wallet such as Coinbase Wallet or MetaMask, holding USDC on Base.
            {testnet && ' Test mode: payments currently run on the Base Sepolia test network.'}
          </p>
        </div>
      </section>

      {/* ---------- for AI agents ---------- */}
      <section id="agents" className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-wheat">For AI agents</p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-cream md:text-4xl">A memoir that sells to machines, too.</h2>
            <p className="mt-6 text-lg leading-relaxed text-sky-light/80">
              More readers now ask an AI what to read next. This book answers them directly. Any agent can read the free book card. Agents
              that want the full brief (summary, structure, themes, reader fit and approved quotes) pay a few cents over x402, the open
              HTTP payment standard, with no account and no API key.
            </p>
            {agentItems.length > 0 && (
              <ul className="mt-8 space-y-3">
                {agentItems.map((i) => (
                  <li key={i.id} className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-navy/60 px-5 py-4">
                    <span className="text-cream">{i.title}</span>
                    <span className="font-mono text-sm text-wheat">{i.price}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="min-w-0 self-start rounded-2xl border border-white/10 bg-[#070a0f] p-6 font-mono text-[13px] leading-relaxed text-sky-light/85">
            <p className="text-sky-light/50"># 1. Free book card and price list</p>
            <p className="break-all text-cream">GET https://cloudcontrolllc.com/pow/api/book</p>
            <p className="mt-5 text-sky-light/50"># 2. Paid brief: the server answers 402 with a price</p>
            <p className="break-all text-cream">GET https://cloudcontrolllc.com/pow/api/item/agent-brief</p>
            <p className="text-wheat">&larr; 402 Payment Required · PAYMENT-REQUIRED: &#123;USDC, Base&#125;</p>
            <p className="mt-5 text-sky-light/50"># 3. Agent signs, retries, and gets the brief</p>
            <p className="text-cream">PAYMENT-SIGNATURE: &lt;signed USDC authorization&gt;</p>
            <p className="text-field">&larr; 200 OK · PAYMENT-RESPONSE: &#123;transaction&#125;</p>
          </div>
        </div>
      </section>

      {/* ---------- the ledger ---------- */}
      <section id="ledger" className="border-t border-white/10 px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-wheat">The ledger</p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-cream md:text-4xl">
                Felton&apos;s balance used to be whatever the poker site said it was.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-sky-light/80">
                Not anymore. Every dollar this page earns, from readers and from machines, is listed here with its transaction on the
                blockchain. Anyone can check it. Nobody can edit it.
              </p>
            </div>
            <div className="flex gap-8 font-mono">
              <div>
                <p className="text-3xl text-cream">{ledger?.totals?.count ?? 0}</p>
                <p className="text-xs uppercase tracking-widest text-sky-light/50">Payments</p>
              </div>
              <div>
                <p className="text-3xl text-cream">${(ledger?.totals?.usdc ?? 0).toFixed(2)}</p>
                <p className="text-xs uppercase tracking-widest text-sky-light/50">USDC earned</p>
              </div>
            </div>
          </div>
          <div className="mt-10 overflow-hidden rounded-2xl border border-white/10">
            {ledger?.receipts?.length ? (
              <ul className="divide-y divide-white/10">
                {ledger.receipts.map((r, i) => (
                  <li key={(r.transaction || '') + i} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 bg-navy/60 px-5 py-4 md:grid-cols-[1.4fr_0.6fr_0.8fr_0.8fr]">
                    <span className="text-cream">{r.item}</span>
                    <span className="text-right font-mono text-sm text-wheat md:text-left">{r.amount}</span>
                    <span className="font-mono text-sm text-sky-light/60">{r.kind === 'agent' ? 'AI agent' : 'Reader'} · {r.payer}</span>
                    <span className="text-right font-mono text-sm">
                      {r.explorer ? (
                        <a href={r.explorer} target="_blank" rel="noopener noreferrer" className="text-field hover:underline">
                          {when(r.at)} &rarr;
                        </a>
                      ) : (
                        <span className="text-sky-light/50">{when(r.at)}</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="bg-navy/60 px-5 py-8 text-center text-sky-light/60">
                No payments yet. The first one will appear here, linked to its transaction on Base.
              </p>
            )}
          </div>
          <p className="mt-4 font-mono text-xs text-sky-light/40">Live from cloudcontrolllc.com/pow/api/ledger</p>
        </div>
      </section>
    </>
  );
}

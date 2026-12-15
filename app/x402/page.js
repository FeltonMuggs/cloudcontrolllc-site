import LiveRequest from './LiveRequest';

const VIDEO_ID = 'hVURPowuHow';
const PAY_TO ='0x364Acca7A7B3de50a08A866080aF7E73eb908b90';
const PAYMENTS_URL = `https://sepolia.basescan.org/address/${PAY_TO}`;
const FIRST_TX = 'https://sepolia.basescan.org/tx/0x7c31cf9fc6613a5b882e24e39dbd270a4121ea3b8b7b3af73e05feee8a4f96bd';
const CONTACT = 'mailto:everett@cloudcontrolllc.com?subject=x402%20Machine%20Payments';
const BOOK = 'https://calendly.com/everett-cloudcontrolllc/gba-intro-w-everett';

const STEPS = [
  { n: '1', title: 'Ask', text: 'An AI agent or app requests a page, a dataset or an API call, the same way a browser would.' },
  { n: '2', title: 'Get the price tag', text: 'The server answers 402 Payment Required with the price, the network and the wallet to pay.' },
  { n: '3', title: 'Sign and retry', text: 'The agent signs a small USDC payment and asks again with the signed payment attached.' },
  { n: '4', title: 'Settle and unlock', text: 'A facilitator checks the signature and settles it on-chain. The server sends the content with a receipt.' },
];

const USES = [
  { title: 'Charge AI crawlers', text: 'Let search engines read for free and ask AI bots to pay per page. Set up at the Cloudflare edge, with no change to your site.' },
  { title: 'Sell data per request', text: 'Price a report, a dataset or a live feed per call. Agents pay as they go, with no accounts, keys or invoices.' },
  { title: 'Get paid directly', text: 'Payments land in your own wallet in USDC within seconds. The protocol takes no platform fee.' },
];

const SERVICE = [
  'An audit of which AI bots already read your site',
  'A paywall on the pages and data you choose, with search engines kept free',
  'A business wallet set up in your company’s name',
  'Testing on a test network before any real money moves',
];

function Card({ title, text }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/4 p-6">
      <h3 className="font-serif text-xl font-semibold text-cream">{title}</h3>
      <p className="mt-2 leading-relaxed text-sky-light/80">{text}</p>
    </div>
  );
}

export default function X402Page() {
  return (
    <main className="bg-navy-deep text-cream">
      {/* ===== NAV ===== */}
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex max-w-8xl items-center justify-between px-6 py-3.5 md:px-10">
          <a href="/" className="group flex items-center gap-3">
            <img src="/logo.png" alt="Cloud Control LLC" className="h-10 w-auto opacity-90 transition-opacity group-hover:opacity-100" />
            <span className="hidden font-serif text-base font-semibold leading-none text-cream/80 transition-colors group-hover:text-cream sm:block">
              Cloud Control <span className="text-sky-light">LLC</span>
            </span>
          </a>
          <a href={CONTACT} className="rounded-full bg-wheat px-5 py-2.5 text-sm font-semibold text-navy-900 shadow-lg shadow-wheat/20 transition-transform hover:scale-[1.04] active:scale-95">
            Start a conversation
          </a>
        </div>
      </header>

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(90,155,212,0.18),transparent_60%)]" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 pt-40 md:px-10">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-wheat">Project · Machine Payments</p>
          <h1 className="max-w-4xl font-serif text-5xl font-medium leading-[1.04] md:text-7xl">
            Get paid by the agents <em className="text-wheat">already reading your site.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sky-light/85 md:text-xl">
            The web has had a &ldquo;Payment Required&rdquo; code (HTTP 402) since the 1990s that almost nobody used. The x402 protocol finally puts it to work, so AI agents and apps can pay a few cents for a page or an API call, with no account and no card.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#watch" className="rounded-full bg-wheat px-6 py-3 text-sm font-semibold text-navy-900 transition-transform hover:scale-[1.04]">Watch the explainer</a>
            <a href="#try" className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:border-wheat/60">See the price tag live</a>
            
          </div>
          <div className="mt-10 flex max-w-2xl items-start gap-3 rounded-2xl border border-field/40 bg-field/10 p-5 text-sm leading-relaxed text-sky-light/85">
            <span className="mt-1.5 h-2 w-2 flex-none rounded-full bg-field" style={{ animation: 'pulse 2s cubic-bezier(0.4,0,0.6,1) infinite' }} />
            <p>
              <strong className="text-cream">Live on a test network.</strong> This demo runs on Base Sepolia, where the USDC is free test money with no value. Price per unlock: <strong className="text-cream">0.01 test USDC</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* ===== VIDEO ===== */}
      <section id="watch" className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-wheat">Watch the explainer</p>
          <h2 className="font-serif text-3xl font-medium md:text-5xl">x402 in five minutes</h2>
          <div className="relative mt-8 overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/40" style={{ paddingTop: '56.25%' }}>
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0`}
              title="x402 Machine Payments: Get Paid by the AI Agents Reading Your Website"
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <p className="mt-3 text-sm text-sky-light/60">Narration and illustrations are AI-generated.</p>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="how" className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-wheat">How it works</p>
          <h2 className="font-serif text-3xl font-medium md:text-5xl">Four steps, about two seconds</h2>
          <p className="mt-4 max-w-2xl text-lg text-sky-light/80">This is the whole round trip an AI agent makes when it pays for something on the web.</p>
          <ol className="mt-10 grid gap-5 md:grid-cols-4">
            {STEPS.map((s) => (
              <li key={s.n} className="rounded-2xl border border-white/10 bg-white/4 p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-wheat/15 font-serif text-lg font-semibold text-wheat">{s.n}</span>
                <h3 className="mt-4 font-serif text-xl font-semibold text-cream">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-sky-light/80">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== TRY IT ===== */}
      <section id="try" className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-wheat">Try it</p>
          <h2 className="font-serif text-3xl font-medium md:text-5xl">See exactly what an AI agent sees</h2>
          <p className="mt-4 max-w-2xl text-lg text-sky-light/80">No wallet needed. This asks the paid page for content without paying, and shows you the answer.</p>
          <div className="mt-10">
            <LiveRequest />
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a href={PAYMENTS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-wheat transition-colors hover:text-cream">See every payment on the blockchain &rarr;</a>
            <a href={FIRST_TX} target="_blank" rel="noopener noreferrer" className="text-sky-light/70 transition-colors hover:text-cream">First settled payment</a>
            <a href="https://faucet.circle.com" target="_blank" rel="noopener noreferrer" className="text-sky-light/70 transition-colors hover:text-cream">Free test USDC to try paying</a>
          </div>
        </div>
      </section>

      {/* ===== USES ===== */}
      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-wheat">Why it matters</p>
          <h2 className="font-serif text-3xl font-medium md:text-5xl">Your content, priced per request</h2>
          <p className="mt-4 max-w-2xl text-lg text-sky-light/80">
            AI agents and crawlers read business websites every day without paying a cent. x402 lets a business set the price and get paid each time.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">{USES.map((c) => <Card key={c.title} {...c} />)}</div>
        </div>
      </section>

      {/* ===== SERVICE ===== */}
      <section className="px-6 pb-20 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 rounded-3xl border border-white/10 bg-white/4 p-8 md:grid-cols-2 md:p-12">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-wheat">The service</p>
            <h2 className="font-serif text-3xl font-medium md:text-4xl">We set it up for Northern Neck businesses</h2>
            <p className="mt-4 text-lg leading-relaxed text-sky-light/80">From the paywall to the wallet, Cloud Control handles the technical side so you can decide what to charge for.</p>
          </div>
          <ul className="space-y-4 self-center">
            {SERVICE.map((s) => (
              <li key={s} className="flex items-start gap-3 text-sky-light/90">
                <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-wheat" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="px-6 pb-24 md:px-10">
        <div className="mx-auto max-w-4xl rounded-3xl border border-wheat/30 bg-linear-to-br from-white/[0.07] to-transparent p-10 text-center md:p-14">
          <h2 className="font-serif text-3xl font-medium md:text-4xl">Verifiable infrastructure, from the ground up.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-sky-light/80">
            Want to see what AI bots are reading on your site, and what they could be paying? Let&rsquo;s talk.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={CONTACT} className="rounded-full bg-wheat px-7 py-3.5 text-sm font-semibold text-navy-900 transition-transform hover:scale-[1.04]">Start a conversation</a>
            <a href={BOOK} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:border-wheat/60">Book a call</a>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-navy-900 px-6 pb-12 pt-8 md:px-10">
        <div className="mx-auto flex max-w-8xl flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Cloud Control LLC" className="h-10 w-auto" />
            <span className="text-sm text-sky-light/70">Cloud Control LLC &middot; Colonial Beach, VA</span>
          </div>
          <p className="text-sm text-sky-light/60">&copy; {new Date().getFullYear()} Cloud Control LLC &mdash; All Rights Reserved.</p>
        </div>
      </footer>
    </main>
  );
}

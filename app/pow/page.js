/* Proof of Worth Press — imprint page at cloudcontrolllc.com/pow/
 * (/PoW and /POW redirect here via public/_redirects).
 *
 * TO UPDATE WHEN THE BOWKER ISBNs ARE ASSIGNED:
 *   Fill in `isbn` on the paperback and hardcover entries in EDITIONS below
 *   (format: 978-x-xxxxxxx-x-x). The page and the Book structured data pick
 *   them up automatically; empty ones show as "ISBN pending".
 *   When a print edition goes live, set its `status` to 'live' and add its `url`.
 */

import SongPlayer from './SongPlayer';
import ProofOfWorthLive from './ProofOfWorthLive';
import ReaderSignup from './ReaderSignup';
import { EXCERPT, EXCERPT_TITLE } from './excerpt';

const AMAZON_KINDLE_PLAIN = 'https://www.amazon.com/dp/B0HLDLZ9V8';
// Amazon Attribution: paste the full tracking URL Amazon Ads gives you for a
// "Website - cloudcontrolllc.com/pow" tag here. Every pre-order button on the page
// switches to it, so pre-orders from this page show up in your Attribution report.
// Leave empty to use the plain Amazon link.
const AMAZON_ATTRIBUTION_URL =
  'https://www.amazon.com/dp/B0HLDLZ9V8?maas=maas_adg_47891EFE41EBBB3139400D8E93193DA8_afap_abs&ref_=aa_maas&tag=maas';
const AMAZON_KINDLE = AMAZON_ATTRIBUTION_URL || AMAZON_KINDLE_PLAIN;
const AMAZON_FOLLOW = 'https://www.amazon.com/e/B0HLGZCW7H';
const AMAZON_AUTHOR = 'https://www.amazon.com/author/feltonmuggs';
const BOOK_EMAIL = 'feltonmuggs@gmail.com';
const RELEASE_DATE = 'January 27, 2027';

const EDITIONS = [
  {
    format: 'Kindle eBook',
    channel: 'Amazon KDP · KDP Select (Kindle Unlimited)',
    idLabel: 'ASIN',
    id: 'B0HLDLZ9V8',
    isbn: null, // Kindle editions use Amazon's ASIN; no ISBN required
    price: '$9.99',
    status: 'live',
    statusText: 'Pre-order open',
    url: AMAZON_KINDLE,
    schemaFormat: 'https://schema.org/EBook',
  },
  {
    format: 'Paperback · 6" × 9"',
    channel: 'Amazon KDP + IngramSpark (bookstores & libraries)',
    idLabel: 'ISBN',
    id: null,
    isbn: '', // TODO: Bowker ISBN
    price: null,
    status: 'soon',
    statusText: 'Coming soon',
    url: null,
    schemaFormat: 'https://schema.org/Paperback',
  },
  {
    format: 'Hardcover · dust jacket',
    channel: 'IngramSpark (Amazon, bookstores & libraries)',
    idLabel: 'ISBN',
    id: null,
    isbn: '', // TODO: Bowker ISBN
    price: null,
    status: 'soon',
    statusText: 'Coming soon',
    url: null,
    schemaFormat: 'https://schema.org/Hardcover',
  },
];

const PLACES = ['Panama', 'Florida', 'Germany', 'California', 'The DC region', 'Texas', 'Colorado', 'The Northern Neck of Virginia'];

const PARTS = [
  { n: 'I', title: 'Before Felton', body: 'Twenty-three years across five places, before the persona had a name.' },
  { n: 'II', title: 'Felton Muggs', body: 'The table never closes. Offshore poker, ghost money, and the drive to stay awake longest.' },
  { n: 'III', title: 'Proof of Worth', body: 'Same drive, new ledger. Pointing that energy at systems nobody can rig.' },
];

const PILLARS = [
  {
    title: 'Our own ISBNs',
    body: 'Print editions carry ISBNs bought from Bowker, the official U.S. ISBN agency, so Proof of Worth Press, not "Independently published," is the publisher of record everywhere the book is listed.',
  },
  {
    title: 'Kindle first, on KDP',
    body: 'The eBook is published through Amazon Kindle Direct Publishing and enrolled in KDP Select, so it is in Kindle Unlimited from day one.',
  },
  {
    title: 'Print everywhere',
    body: 'Paperback and hardcover are distributed through IngramSpark to Amazon, independent bookstores and libraries, under the same imprint and metadata.',
  },
];

const SOCIALS = [
  { label: 'YouTube', handle: '@FeltonMuggs', href: 'https://www.youtube.com/@FeltonMuggs' },
  { label: 'TikTok', handle: '@feltonmuggs', href: 'https://www.tiktok.com/@feltonmuggs' },
  { label: 'Instagram', handle: '@feltonmuggs', href: 'https://www.instagram.com/feltonmuggs/' },
  { label: 'X', handle: '@FeltonMuggs', href: 'https://x.com/FeltonMuggs' },
  { label: 'Facebook', handle: 'Cocaine & Blockchain', href: 'https://www.facebook.com/profile.php?id=61594709701612' },
  { label: 'Amazon', handle: 'Felton Muggs author page', href: AMAZON_AUTHOR },
];

const PAGE_URL = 'https://cloudcontrolllc.com/pow/';
const AUTHOR_ID = `${PAGE_URL}#felton-muggs`;
const PUBLISHER_ID = `${PAGE_URL}#publisher`;
const BOOK_ID = `${PAGE_URL}#book`;

// Sends a GA4 event (through the site's GTM container) whenever someone clicks
// through to Amazon, so the page's pre-order clicks are measurable in Analytics.
const AMAZON_CLICK_SCRIPT = `document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href*="amazon.com"]');
  if (!a) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'amazon_click', link_url: a.href, link_text: (a.textContent || '').trim().slice(0, 80), page: 'pow' });
});`;

function bookJsonLd() {
  const workExample = EDITIONS.map((e) => {
    const ed = {
      '@type': 'Book',
      bookFormat: e.schemaFormat,
      datePublished: '2027-01-27',
      inLanguage: 'en',
    };
    if (e.isbn) ed.isbn = e.isbn;
    if (e.url) {
      ed.offers = {
        '@type': 'Offer',
        price: (e.price || '').replace('$', ''),
        priceCurrency: 'USD',
        availability: 'https://schema.org/PreOrder',
        url: e.url,
      };
    }
    return ed;
  });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Book',
        '@id': BOOK_ID,
        name: 'Cocaine & Blockchain: A Proof of Worth Story',
        alternateName: 'Cocaine and Blockchain',
        author: { '@id': AUTHOR_ID },
        publisher: { '@id': PUBLISHER_ID },
        genre: ['Memoir', 'Autobiography'],
        about: ['Online poker', 'Blockchain', 'Proof of worth'],
        inLanguage: 'en',
        image: `${PAGE_URL}cocaine-and-blockchain-cover.webp`,
        url: PAGE_URL,
        sameAs: [AMAZON_KINDLE_PLAIN],
        workExample,
      },
      {
        '@type': 'Person',
        '@id': AUTHOR_ID,
        name: 'Felton Muggs',
        description: 'Author of Cocaine & Blockchain: A Proof of Worth Story.',
        url: PAGE_URL,
        sameAs: SOCIALS.map((s) => s.href),
      },
      {
        '@type': 'Organization',
        '@id': PUBLISHER_ID,
        name: 'Proof of Worth Press',
        url: PAGE_URL,
        logo: `${PAGE_URL}cocaine-and-blockchain-cover.webp`,
        email: BOOK_EMAIL,
      },
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'Cocaine & Blockchain by Felton Muggs | Proof of Worth Press',
        mainEntity: { '@id': BOOK_ID },
        isPartOf: { '@type': 'WebSite', name: 'Cloud Control LLC', url: 'https://cloudcontrolllc.com/' },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Cloud Control LLC', item: 'https://cloudcontrolllc.com/' },
            { '@type': 'ListItem', position: 2, name: 'Proof of Worth Press', item: PAGE_URL },
          ],
        },
      },
    ],
  };
}

function Dot({ live }) {
  return <span className={`h-1.5 w-1.5 rounded-full ${live ? 'bg-field' : 'bg-wheat'}`} />;
}

export default function ProofOfWorthPressPage() {
  return (
    <main id="top" className="relative min-h-screen bg-navy-900 text-cream">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bookJsonLd()) }} />
      <script dangerouslySetInnerHTML={{ __html: AMAZON_CLICK_SCRIPT }} />
      <SongPlayer />

      {/* ---------- header ---------- */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy-900/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-8xl items-center justify-between px-6 py-3.5 md:px-10">
          <div className="flex items-center gap-4">
            <a href="/" className="group flex items-center gap-3">
              <img src="/logo.png" alt="Cloud Control LLC" className="h-10 w-auto opacity-90 transition-opacity group-hover:opacity-100" />
            </a>
            <span className="text-lg text-white/20" aria-hidden="true">/</span>
            <span className="flex items-center gap-2 rounded-full border border-wheat/50 bg-wheat/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-wheat">
              <span className="h-1.5 w-1.5 rounded-full bg-wheat" />
              Proof of Worth Press
            </span>
          </div>
          <a
            href={AMAZON_KINDLE}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-wheat px-5 py-2.5 text-sm font-semibold text-navy-900 shadow-lg shadow-wheat/20 transition-transform hover:scale-[1.04] active:scale-95 sm:inline-block"
          >
            Pre-order on Kindle
          </a>
        </div>
      </header>

      {/* ---------- hero: the first title ---------- */}
      <section className="relative overflow-hidden px-6 pb-24 pt-32 md:px-10 md:pb-32 md:pt-40">
        <div className="pointer-events-none absolute -right-40 top-10 h-144 w-xl rounded-full bg-wheat/10 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-120 w-120 rounded-full bg-sky/10 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-wheat">Proof of Worth Press &middot; First title</p>
            <h1 className="mt-5 font-serif text-5xl font-medium leading-[1.02] tracking-tight text-cream md:text-7xl">
              Cocaine <span className="text-wheat">&amp;</span> Blockchain
            </h1>
            <p className="mt-4 font-serif text-2xl italic text-sky-light md:text-3xl">A Proof of Worth Story</p>
            <p className="mt-2 text-lg text-sky-light/80">by <span className="font-semibold text-cream">Felton Muggs</span></p>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-sky-light/85">
              It&apos;s 4:12 a.m. Eight poker tables on one screen. No pit boss, no ledger, just whoever can stay awake longest. That&apos;s
              where Felton Muggs was born.
            </p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-sky-light/85">
              This isn&apos;t a redemption story. It&apos;s about redirection: taking the drive that ran offshore poker tables and pointing it at
              systems nobody can rig. Every transaction verified. Every record permanent.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={AMAZON_KINDLE}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-wheat px-7 py-3.5 text-sm font-semibold text-navy-900 shadow-xl shadow-wheat/30 transition-transform hover:scale-[1.04] active:scale-95"
              >
                Pre-order the Kindle edition &middot; $9.99
              </a>
              <a
                href={AMAZON_FOLLOW}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:border-wheat/60 hover:text-wheat-light"
              >
                Follow Felton Muggs on Amazon
              </a>
            </div>
            <p className="mt-4 text-sm text-sky-light/60">
              Kindle release {RELEASE_DATE} &middot; Included with Kindle Unlimited &middot;{' '}
              <a href="#excerpt" className="font-semibold text-wheat hover:text-wheat-light">Read the opening free &rarr;</a>
            </p>
          </div>

          <div className="mx-auto w-full max-w-sm lg:max-w-none">
            <a href={AMAZON_KINDLE} target="_blank" rel="noopener noreferrer" className="group block" title="Pre-order on Amazon Kindle">
              {/* 3D book: hover (or keyboard focus) turns it over to show the back cover */}
              <div className="relative perspective-[1800px]">
                <div className="relative transform-3d transition-transform duration-1100 ease-[cubic-bezier(0.22,0.8,0.25,1)] motion-reduce:duration-0 transform-[rotateY(-14deg)_rotateX(2deg)] group-hover:transform-[rotateY(-180deg)_rotateX(0deg)_scale(1.02)] group-focus-visible:transform-[rotateY(-180deg)_rotateX(0deg)_scale(1.02)]">
                  {/* front cover */}
                  <div className="relative backface-hidden transform-[translateZ(11px)]">
                    <img
                      src="/pow/cocaine-and-blockchain-cover.webp"
                      alt="Cover of Cocaine and Blockchain by Felton Muggs: glowing gold and blue hexagonal circuit lines around the title"
                      width="585"
                      height="961"
                      fetchPriority="high"
                      className="block w-full rounded-r-md rounded-l-sm shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/10"
                    />
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-3 rounded-l-sm bg-linear-to-r from-black/50 to-transparent" aria-hidden="true" />
                  </div>
                  {/* back cover */}
                  <div className="absolute inset-0 backface-hidden transform-[rotateY(180deg)_translateZ(11px)]">
                    <img
                      src="/pow/cocaine-and-blockchain-back.webp"
                      alt="Back cover of Cocaine and Blockchain: The Felton Muggs Story, a digital persona's evolution, with support for BlockAide Union Foundation at blockaide.org"
                      width="585"
                      height="961"
                      loading="lazy"
                      className="block h-full w-full rounded-l-md rounded-r-sm shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/10"
                    />
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-3 rounded-r-sm bg-linear-to-l from-black/50 to-transparent" aria-hidden="true" />
                  </div>
                  {/* spine (left edge) */}
                  <div className="absolute inset-y-0 left-[-11px] w-[22px] bg-linear-to-r from-[#0b1322] via-[#1c2a44] to-[#0b1322] transform-[rotateY(-90deg)]" aria-hidden="true" />
                  {/* page block (right edge) */}
                  <div className="absolute inset-y-[3px] right-[-11px] w-[22px] bg-[repeating-linear-gradient(90deg,#efe6d2_0px,#efe6d2_1px,#d9cdb3_1px,#d9cdb3_2px)] transform-[rotateY(90deg)]" aria-hidden="true" />
                </div>
              </div>
              <p className="mt-5 hidden text-center font-mono text-[11px] uppercase tracking-[0.25em] text-sky-light/50 [@media(hover:hover)]:block">
                Hover to turn the book over
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* ---------- editions ---------- */}
      <section id="editions" className="border-t border-white/10 bg-navy-deep px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-wheat">Editions</p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-cream md:text-4xl">One story, three formats, one imprint.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {EDITIONS.map((e) => {
              const live = e.status === 'live';
              const idValue = e.idLabel === 'ISBN' ? e.isbn : e.id;
              return (
                <div key={e.format} className={`flex flex-col rounded-2xl border p-6 ${live ? 'border-wheat/50 bg-wheat/[0.07]' : 'border-white/10 bg-navy/60'}`}>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-serif text-xl font-medium text-cream">{e.format}</h3>
                    <span className={`flex flex-none items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${live ? 'bg-field/20 text-field' : 'bg-wheat/15 text-wheat'}`}>
                      <Dot live={live} />
                      {e.statusText}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-sky-light/70">{e.channel}</p>
                  <dl className="mt-5 space-y-2 border-t border-white/10 pt-4 font-mono text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-sky-light/60">{e.idLabel}</dt>
                      <dd className={idValue ? 'text-cream' : 'text-sky-light/50'}>{idValue || 'Pending'}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-sky-light/60">Price</dt>
                      <dd className={e.price ? 'text-cream' : 'text-sky-light/50'}>{e.price || 'TBA'}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-sky-light/60">Publisher</dt>
                      <dd className="text-right text-cream">Proof of Worth Press</dd>
                    </div>
                  </dl>
                  <div className="mt-auto pt-6">
                    {live ? (
                      <a href={e.url} target="_blank" rel="noopener noreferrer" className="block rounded-full bg-wheat px-5 py-3 text-center text-sm font-semibold text-navy-900 transition-transform hover:scale-[1.03]">
                        Pre-order on Amazon
                      </a>
                    ) : (
                      <a href={AMAZON_FOLLOW} target="_blank" rel="noopener noreferrer" className="block rounded-full border border-white/20 px-5 py-3 text-center text-sm font-semibold text-cream transition-colors hover:border-wheat/60 hover:text-wheat-light">
                        Get notified on Amazon
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-sm text-sky-light/60">
            A portion of the proceeds from every hardcover copy supports BlockAide Union.
          </p>
        </div>
      </section>

      {/* ---------- the book ---------- */}
      <section id="book" className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-wheat">Inside the book</p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-cream md:text-4xl">One chapter per place. Three parts. One ledger.</h2>
            <p className="mt-6 text-lg leading-relaxed text-sky-light/80">
              From a childhood in Panama to the Northern Neck of Virginia, every chapter is a place Felton lived, and every place adds a
              line to the ledger. This is the proof of work behind a proof of worth.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {PLACES.map((p) => (
                <li key={p} className="rounded-full border border-white/15 bg-navy/60 px-3.5 py-1.5 text-sm text-cream">{p}</li>
              ))}
            </ul>
          </div>
          <ol className="space-y-4">
            {PARTS.map((p) => (
              <li key={p.n} className="flex gap-5 rounded-2xl border border-white/10 bg-navy/60 p-6">
                <span className="font-serif text-3xl font-medium leading-none text-wheat">{p.n}</span>
                <div>
                  <h3 className="font-serif text-xl font-medium text-cream">{p.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-sky-light/75">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- free excerpt + reader signup ---------- */}
      <section id="excerpt" className="border-t border-white/10 bg-navy-deep px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
          <article>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-wheat">Read the opening &middot; free</p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-cream md:text-4xl">{EXCERPT_TITLE}</h2>
            <div className="mt-8 space-y-5 font-serif text-lg leading-relaxed text-sky-light/90">
              {EXCERPT.slice(0, 5).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <details className="group mt-5">
              <summary className="cursor-pointer list-none font-semibold text-wheat hover:text-wheat-light [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">Keep reading &darr;</span>
                <span className="hidden group-open:inline">Show less &uarr;</span>
              </summary>
              <div className="mt-5 space-y-5 font-serif text-lg leading-relaxed text-sky-light/90">
                {EXCERPT.slice(5).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
                <p className="text-sky-light/80">The rest of the story starts in Panama.</p>
                <a
                  href={AMAZON_KINDLE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-wheat px-6 py-3 text-sm font-semibold text-navy-900 transition-transform hover:scale-[1.04]"
                >
                  Pre-order the Kindle edition &middot; $9.99
                </a>
              </div>
            </details>
          </article>
          <aside id="signup" className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-wheat/40 bg-wheat/[0.07] p-7">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-wheat">Release-day alert</p>
              <h2 className="mt-3 font-serif text-2xl font-medium leading-tight text-cream md:text-3xl">Be first to know on January 27.</h2>
              <p className="mt-3 leading-relaxed text-sky-light/80">
                One email on launch day. Want to read it early? Tick the box for a free advance copy in exchange for an honest review.
              </p>
              <div className="mt-6">
                <ReaderSignup />
              </div>
            </div>
          </aside>
        </div>
      </section>

      <ProofOfWorthLive />

      {/* ---------- the imprint ---------- */}
      <section id="imprint" className="border-t border-white/10 bg-navy-deep px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-wheat">About the imprint</p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-cream md:text-4xl">
              Proof of Worth Press publishes stories that have to earn their keep.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-sky-light/80">
              An independent imprint for memoir and nonfiction at the edges of technology, money and second acts. We own our ISBNs, our
              metadata and our publisher name, and we put every edition where readers already buy books.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {PILLARS.map((p) => (
              <div key={p.title} className="rounded-2xl border border-white/10 bg-navy/60 p-6">
                <h3 className="font-serif text-xl font-medium text-cream">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-sky-light/75">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- follow + contact ---------- */}
      {/* ---------- about the author ---------- */}
      <section id="author" className="px-6 pt-20 md:px-10 md:pt-28">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-wheat">About the author</p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-cream md:text-4xl">Who is Felton Muggs?</h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-sky-light/85">
            <p>
              Felton Muggs started as a screen name: the persona that sat down at offshore online poker tables at 4 a.m. and didn&apos;t get up
              until the sun did. Behind it was a kid who grew up in Panama, Florida, Germany and California, then spent years in the DC
              region selling technology to the federal government and chasing every edge he could find.
            </p>
            <p>
              The drive never went away. It just needed a better ledger. A long stretch of recovery sent him back to a childhood coin
              collection, and studying what money really is led him straight into blockchain: systems where every record is permanent
              and nobody can rig the table.
            </p>
            <p>
              <span className="font-semibold text-cream">Cocaine &amp; Blockchain: A Proof of Worth Story</span> is his first book, written
              from the Northern Neck of Virginia.
            </p>
          </div>
        </div>
      </section>

      <section id="follow" className="px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-wheat">Follow Felton Muggs</p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-cream">Trailers, storytime and release-day news.</h2>
            <ul className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10 bg-navy/60">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between px-5 py-4 transition-colors hover:bg-white/3">
                    <span className="font-semibold text-cream">{s.label}</span>
                    <span className="text-sm text-sky-light/70 transition-colors group-hover:text-wheat-light">{s.handle} &rarr;</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-between rounded-2xl border border-wheat/40 bg-wheat/[0.07] p-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-wheat">Press, rights &amp; bulk orders</p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-cream">Talk to the publisher.</h2>
              <p className="mt-4 leading-relaxed text-sky-light/80">
                Review copies, interviews, podcast bookings, sponsorships and bulk orders for events all go through one inbox.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={`mailto:${BOOK_EMAIL}?subject=Proof%20of%20Worth%20Press%20inquiry`}
                className="rounded-full bg-wheat px-6 py-3 text-sm font-semibold text-navy-900 transition-transform hover:scale-[1.04]"
              >
                {BOOK_EMAIL}
              </a>
              <a href={AMAZON_KINDLE} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:border-wheat/60">
                Pre-order on Kindle
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-navy-900 px-6 py-10 md:px-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm text-sky-light/70">
          <p>&copy; 2026 Proof of Worth Press &middot; Site hosted by Cloud Control LLC</p>
          <div className="flex gap-6">
            <a href="/" className="hover:text-cream">Cloud Control</a>
            <a href={AMAZON_AUTHOR} target="_blank" rel="noopener noreferrer" className="hover:text-cream">Amazon author page</a>
            <a href={`mailto:${BOOK_EMAIL}`} className="hover:text-cream">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

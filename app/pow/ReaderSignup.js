'use client';

/* Reader signup for /pow/: release-day alert + optional advance reader copy.
 * Posts to the "Proof of Worth Readers" Base44 app, which stores each signup
 * as a Reader record that only the admin can see (pow-readers.base44.app).
 */

import { useState } from 'react';

const SIGNUP_URL = 'https://pow-readers.base44.app/api/public-routes/pow-signup';

export default function ReaderSignup({ source = 'pow' }) {
  const [state, setState] = useState({ status: 'idle', error: '' });

  async function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState({ status: 'sending', error: '' });
    try {
      const res = await fetch(SIGNUP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: String(f.get('email') || ''),
          first_name: String(f.get('first_name') || ''),
          wants_arc: f.get('wants_arc') === 'on',
          consent: f.get('consent') === 'on',
          website: String(f.get('website') || ''),
          source,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.ok) throw new Error(body.error || 'Something went wrong. Please try again.');
      setState({ status: 'done', error: '' });
      try {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'pow_signup', wants_arc: f.get('wants_arc') === 'on' });
      } catch {}
    } catch (err) {
      setState({ status: 'idle', error: err?.message || 'Something went wrong. Please try again.' });
    }
  }

  if (state.status === 'done') {
    return (
      <div className="rounded-2xl border border-field/40 bg-field/10 p-6">
        <p className="font-serif text-2xl text-cream">You&apos;re on the list.</p>
        <p className="mt-2 leading-relaxed text-sky-light/80">
          You&apos;ll hear from Felton Muggs on release day, January 27, 2027. Nothing else, and you can unsubscribe any time.
        </p>
      </div>
    );
  }

  const sending = state.status === 'sending';
  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-3 sm:grid-cols-[0.8fr_1.2fr]">
        <label className="block">
          <span className="sr-only">First name (optional)</span>
          <input
            name="first_name"
            type="text"
            autoComplete="given-name"
            maxLength={60}
            placeholder="First name (optional)"
            className="w-full rounded-full border border-white/15 bg-navy/70 px-5 py-3 text-cream placeholder:text-sky-light/40 focus:border-wheat/60 focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="sr-only">Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={254}
            placeholder="you@example.com"
            className="w-full rounded-full border border-white/15 bg-navy/70 px-5 py-3 text-cream placeholder:text-sky-light/40 focus:border-wheat/60 focus:outline-none"
          />
        </label>
      </div>
      {/* honeypot: hidden from people, bots fill it in */}
      <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className="flex items-start gap-3 text-sm text-sky-light/80">
        <input name="wants_arc" type="checkbox" className="mt-1 h-4 w-4 accent-[#d9b26f]" />
        <span>Send me a free advance reader copy before launch. I&apos;ll leave an honest review on Amazon in release week.</span>
      </label>
      <label className="flex items-start gap-3 text-sm text-sky-light/80">
        <input name="consent" type="checkbox" required className="mt-1 h-4 w-4 accent-[#d9b26f]" />
        <span>Email me about this book. No spam, never shared, unsubscribe any time.</span>
      </label>
      <button
        type="submit"
        disabled={sending}
        className="rounded-full bg-wheat px-7 py-3.5 text-sm font-semibold text-navy-900 shadow-xl shadow-wheat/20 transition-transform hover:scale-[1.04] active:scale-95 disabled:cursor-wait disabled:opacity-70"
      >
        {sending ? 'Signing you up…' : 'Get the release-day alert'}
      </button>
      {state.error && <p className="text-sm text-red-300">{state.error}</p>}
    </form>
  );
}

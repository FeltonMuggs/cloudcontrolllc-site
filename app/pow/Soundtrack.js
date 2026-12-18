'use client';

/* The official song, in three parts: one version per part of the book.
 * Permission: written OK from the songwriter (Dec 17, 2026). Credit exactly
 * "Written by William Terry" — he wrote the songs but did not sing on them.
 *
 * TO ADD OR CHANGE A TRACK: drop the MP3 in public/pow/song/ and set `src`
 * on its part below. A part with no `src` shows "Coming soon".
 */

import { useEffect, useRef, useState } from 'react';

export const SONGWRITER_CREDIT = 'Written by William Terry';

export const TRACKS = [
  // Parts follow Bill's version order: v1 (Dec 12), v2 (Dec 14), v3 (Dec 14).
  {
    part: 'I',
    name: 'Cocaine and Blockchain',
    place: 'Panama',
    line: "Been to Panama, put in the work. I proved my worth.",
    cover: '/pow/song/part-1-cover.webp',
    src: '/pow/song/part-1-cocaine-and-blockchain-v1.mp3',
  },
  {
    part: 'II',
    name: 'Cocaine and Blockchain (Never Gave Up)',
    place: 'The fast lane',
    line: 'Storms came hard, but I survived.',
    cover: '/pow/song/part-2-cover.webp',
    src: '/pow/song/part-2-cocaine-and-blockchain-v2.mp3',
  },
  {
    part: 'III',
    name: 'Cocaine to Blockchain',
    place: 'The block',
    line: 'What you build with love, it only comes back to you.',
    cover: '/pow/song/part-3-cover.webp',
    src: '/pow/song/part-3-cocaine-to-blockchain-v3.mp3',
  },
];

const fmt = (s) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00');

function PlayIcon({ playing }) {
  return playing ? (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
    </svg>
  );
}

export default function Soundtrack() {
  const audio = useRef(null);
  const [current, setCurrent] = useState(null); // index of loaded track
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState({ t: 0, d: 0 });

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    const onTime = () => setTime({ t: a.currentTime, d: a.duration });
    const onEnd = () => {
      // roll on to the next released part, like an album
      const next = TRACKS.findIndex((x, i) => i > current && x.src);
      if (next >= 0) select(next, true);
      else setPlaying(false);
    };
    const onPause = () => setPlaying(false);
    const onPlay = () => setPlaying(true);
    a.addEventListener('timeupdate', onTime);
    a.addEventListener('loadedmetadata', onTime);
    a.addEventListener('ended', onEnd);
    a.addEventListener('pause', onPause);
    a.addEventListener('play', onPlay);
    return () => {
      a.removeEventListener('timeupdate', onTime);
      a.removeEventListener('loadedmetadata', onTime);
      a.removeEventListener('ended', onEnd);
      a.removeEventListener('pause', onPause);
      a.removeEventListener('play', onPlay);
    };
  });

  function select(i, autoplay = true) {
    const a = audio.current;
    const track = TRACKS[i];
    if (!a || !track.src) return;
    if (current === i) {
      a.paused ? a.play().catch(() => {}) : a.pause();
      return;
    }
    a.src = track.src;
    setCurrent(i);
    setTime({ t: 0, d: 0 });
    if (autoplay) a.play().catch(() => {});
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'song_play', song_part: track.part, song_name: track.name, page: 'pow' });
    } catch {}
  }

  const seek = (e) => {
    const a = audio.current;
    if (!a || !time.d) return;
    a.currentTime = (Number(e.target.value) / 1000) * time.d;
  };

  const now = current != null ? TRACKS[current] : null;

  return (
    <section id="soundtrack" className="px-6 pb-20 md:px-10 md:pb-28">
      <div className="mx-auto max-w-6xl rounded-3xl border border-wheat/30 bg-linear-to-br from-wheat/[0.08] via-navy/60 to-sky/[0.06] p-6 md:p-12">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-wheat">The official song · three parts</p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-cream md:text-4xl">One song, told three ways.</h2>
          <p className="mt-5 text-lg leading-relaxed text-sky-light/80">
            One version for each part of the book: where it started, the fast lane, and the new ledger.
          </p>
        </div>

        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {TRACKS.map((t, i) => {
            const isNow = current === i;
            const live = !!t.src;
            return (
              <li key={t.part}>
                <button
                  type="button"
                  onClick={() => select(i)}
                  disabled={!live}
                  aria-label={live ? `${isNow && playing ? 'Pause' : 'Play'} Part ${t.part}: ${t.name}` : `Part ${t.part}: coming soon`}
                  className={`group block w-full overflow-hidden rounded-2xl border text-left transition-colors ${
                    isNow ? 'border-wheat/70 bg-wheat/[0.08]' : 'border-white/10 bg-navy/60 hover:border-wheat/40'
                  } disabled:cursor-default disabled:hover:border-white/10`}
                >
                  <div className="relative aspect-square">
                    <img src={t.cover} alt={`Cover art for Part ${t.part} of the song: ${t.place}`} width="900" height="900" loading="lazy" className={`h-full w-full object-cover ${live ? '' : 'opacity-50 grayscale'}`} />
                    <span
                      className={`absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full shadow-xl transition-transform ${
                        live ? 'bg-wheat text-navy-900 group-hover:scale-110' : 'bg-navy-900/80 text-sky-light/60'
                      }`}
                    >
                      {live ? <PlayIcon playing={isNow && playing} /> : <span className="font-mono text-[10px] uppercase">Soon</span>}
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-wheat">
                      Part {t.part} · {t.place}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl font-medium text-cream">{t.name}</h3>
                    <p className="mt-1.5 text-sm italic text-sky-light/70">{live ? `“${t.line}”` : 'Coming soon'}</p>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>

        {/* now playing bar */}
        <div className={`mt-6 rounded-2xl border border-white/10 bg-navy-900/70 px-5 py-4 transition-opacity ${now ? 'opacity-100' : 'opacity-60'}`}>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => select(current ?? TRACKS.findIndex((x) => x.src))}
              className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-wheat text-navy-900 transition-transform hover:scale-105"
              aria-label={playing ? 'Pause' : 'Play'}
            >
              <PlayIcon playing={playing} />
            </button>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-cream">
                {now ? (
                  <>
                    <span className="text-wheat">Part {now.part}</span> · {now.name}
                  </>
                ) : (
                  'Press play to start with Part I'
                )}
              </p>
              <div className="mt-2 flex items-center gap-3">
                <span className="w-9 font-mono text-[11px] text-sky-light/60">{fmt(time.t)}</span>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={time.d ? Math.round((time.t / time.d) * 1000) : 0}
                  onChange={seek}
                  aria-label="Seek"
                  className="h-1 flex-1 cursor-pointer accent-[#d9b45a]"
                />
                <span className="w-9 text-right font-mono text-[11px] text-sky-light/60">{fmt(time.d)}</span>
              </div>
            </div>
          </div>
          <audio ref={audio} preload="none" />
        </div>
        <p className="mt-4 font-mono text-xs text-sky-light/60">{SONGWRITER_CREDIT} · Used with permission</p>
      </div>
    </section>
  );
}

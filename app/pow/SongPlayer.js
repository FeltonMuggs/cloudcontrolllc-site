'use client';

/* Theme song for the /pow page: "Cocaine to Blockchain".
 * Tries to start playing as soon as the page opens. Most browsers block
 * sound until the visitor interacts with the page, so if autoplay is
 * refused the song starts on the visitor's first click, tap or key press.
 * A floating pill (bottom-right) lets anyone pause / resume at any time,
 * and a visitor who pauses is never auto-restarted.
 */

import { useEffect, useRef, useState } from 'react';

const SONG_SRC = '/pow/cocaine-to-blockchain.mp3';
const SONG_TITLE = 'Cocaine to Blockchain';
const START_EVENTS = ['pointerdown', 'keydown', 'touchstart'];

export default function SongPlayer() {
  const audioRef = useRef(null);
  const userPausedRef = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;
    audio.volume = 0.6;

    const startOnInteraction = () => {
      removeListeners();
      if (!userPausedRef.current && audio.paused) audio.play().catch(() => {});
    };
    const removeListeners = () => START_EVENTS.forEach((ev) => window.removeEventListener(ev, startOnInteraction));

    audio.play().catch(() => {
      // Autoplay with sound was blocked: wait for the first interaction.
      START_EVENTS.forEach((ev) => window.addEventListener(ev, startOnInteraction, { once: true, passive: true }));
    });

    return removeListeners;
  }, []);

  const toggle = (e) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      userPausedRef.current = false;
      audio.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      audio.pause();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={SONG_SRC}
        autoPlay
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={toggle}
        aria-label={playing ? `Pause theme song: ${SONG_TITLE}` : `Play theme song: ${SONG_TITLE}`}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full border border-wheat/50 bg-navy-900/90 py-2.5 pl-3 pr-5 text-sm text-cream shadow-xl shadow-black/40 backdrop-blur-md transition-colors hover:border-wheat"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-wheat text-navy-900">
          {playing ? (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-4 w-4 translate-x-px" fill="currentColor" aria-hidden="true">
              <path d="M7 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 7 5.5Z" />
            </svg>
          )}
        </span>
        <span className="flex flex-col text-left leading-tight">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-wheat">{playing ? 'Now playing' : 'Theme song'}</span>
          <span className="font-semibold">{SONG_TITLE}</span>
        </span>
      </button>
    </>
  );
}

'use client';

import { useEffect } from 'react';

/**
 * A soft "pop" when the mouse moves onto a tutoring card (`.hover-card-lift`)
 * or the header logo (`.header-logo-link`).
 *
 * - Made in the browser with the Web Audio API: no sound file to download.
 * - Browsers only allow sound after the visitor has clicked, tapped or pressed
 *   a key on the page, so it stays silent until then.
 * - Only on devices with a real mouse, and never for visitors who ask their
 *   device for reduced motion.
 */
export default function CardHoverSound() {
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    let ctx: AudioContext | null = null;
    let unlocked = false;
    let current: Element | null = null;
    let lastPlayed = 0;

    const unlock = () => {
      unlocked = true;
      try {
        if (!ctx) ctx = new AudioCtx();
        if (ctx.state === 'suspended') void ctx.resume();
      } catch {
        // No sound available: ignore
      }
    };

    const play = (audio: AudioContext) => {
      const t = audio.currentTime;
      const gain = audio.createGain();
      // Loud enough for laptop speakers, short enough not to annoy
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.35, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      gain.connect(audio.destination);
      // A bright main note plus a softer note an octave up: small speakers carry these well
      const notes: [OscillatorType, number, number][] = [
        ['triangle', 660, 1320],
        ['sine', 1320, 1980],
      ];
      notes.forEach(([type, from, to]) => {
        const osc = audio.createOscillator();
        osc.type = type;
        osc.frequency.setValueAtTime(from, t);
        osc.frequency.exponentialRampToValueAtTime(to, t + 0.07);
        osc.connect(gain);
        osc.start(t);
        osc.stop(t + 0.24);
      });
    };

    const pop = () => {
      if (!ctx) return;
      const audio = ctx;
      if (audio.state === 'running') {
        play(audio);
      } else {
        // The browser may pause sound when the tab was in the background: wake it first
        audio.resume().then(() => play(audio)).catch(() => undefined);
      }
    };

    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const target = e.target as Element | null;
      const card = target && typeof target.closest === 'function' ? target.closest('.hover-card-lift, .header-logo-link') : null;
      if (card === current) return;
      current = card;
      if (!card || !unlocked || reduced.matches) return;
      const now = performance.now();
      if (now - lastPlayed < 120) return; // no rattle when sweeping across cards
      lastPlayed = now;
      pop();
    };

    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock);
    document.addEventListener('pointerover', onOver, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
      document.removeEventListener('pointerover', onOver);
      if (ctx) void ctx.close().catch(() => undefined);
    };
  }, []);

  return null;
}

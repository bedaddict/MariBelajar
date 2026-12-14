import { useCallback, useEffect, useRef } from 'react';

export function useQuizSounds() {
  const ctxRef = useRef(null);

  const ensureContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, []);

  const playTone = useCallback((ctx, freq, startOffset, duration, peakGain, type = 'sine') => {
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }, []);

  /* Smooth 2-note ascending marimba chime (~280ms) */
  const playCorrect = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx) return;
    playTone(ctx, 523.25, 0, 0.16, 0.11, 'sine'); // C5
    playTone(ctx, 659.25, 0.09, 0.22, 0.12, 'triangle'); // E5
  }, [ensureContext, playTone]);

  /* Soft, gentle 2-note wooden nudge (~240ms) — encouraging, never harsh */
  const playWrong = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx) return;
    playTone(ctx, 311.13, 0, 0.12, 0.08, 'triangle'); // Eb4
    playTone(ctx, 261.63, 0.09, 0.16, 0.07, 'sine'); // C4
  }, [ensureContext, playTone]);

  /* Brief confetti pop + bright 4-note celebratory sparkle (~650ms) */
  const playConfetti = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx) return;

    // 1. Soft paper confetti pop burst (short filtered noise)
    const popSamples = Math.floor(ctx.sampleRate * 0.14);
    const buffer = ctx.createBuffer(1, popSamples, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < popSamples; i += 1) {
      const env = Math.exp(-i / (popSamples * 0.28));
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(3400, ctx.currentTime + 0.12);
    filter.Q.value = 1.2;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.14, ctx.currentTime);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.14);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(ctx.currentTime);

    // 2. Cheerful marimba arpeggio (C5 -> E5 -> G5 -> C6)
    playTone(ctx, 523.25, 0.04, 0.18, 0.1, 'sine');
    playTone(ctx, 659.25, 0.13, 0.2, 0.11, 'sine');
    playTone(ctx, 783.99, 0.22, 0.24, 0.11, 'triangle');
    playTone(ctx, 1046.5, 0.31, 0.34, 0.12, 'sine');
  }, [ensureContext, playTone]);

  useEffect(() => () => {
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
  }, []);

  return { playCorrect, playWrong, playConfetti };
}

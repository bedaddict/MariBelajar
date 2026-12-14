import { useCallback, useEffect, useRef } from 'react';

export function useSandAudio(enabled = true) {
  const ctxRef = useRef(null);
  const gainRef = useRef(null);
  const filterRef = useRef(null);
  const stopTimerRef = useRef(null);

  const ensureContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!ctxRef.current) {
      const ctx = new AudioCtx();

      // Create 2-second soft granular sand noise buffer
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);

      // Blend white noise with gentle pink-ish smoothing for warm fine sand grain
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < bufferSize; i += 1) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        output[i] = (b0 + b1 + b2 + white * 0.42) * 0.65;
      }

      const source = ctx.createBufferSource();
      source.buffer = noiseBuffer;
      source.loop = true;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.value = 2100;
      bandpass.Q.value = 0.85;

      const highpass = ctx.createBiquadFilter();
      highpass.type = 'highpass';
      highpass.frequency.value = 650;

      const gain = ctx.createGain();
      gain.gain.value = 0.0001;

      source.connect(highpass);
      highpass.connect(bandpass);
      bandpass.connect(gain);
      gain.connect(ctx.destination);
      source.start(0);

      ctxRef.current = ctx;
      filterRef.current = bandpass;
      gainRef.current = gain;
    }

    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }

    return ctxRef.current;
  }, []);

  const updateGrain = useCallback(
    (speedPx) => {
      if (!enabled) return;
      const ctx = ensureContext();
      const gain = gainRef.current;
      const filter = filterRef.current;
      if (!ctx || !gain || !filter) return;

      const now = ctx.currentTime;
      // Map pointer speed to gentle volume & brighter frequency
      const normalized = Math.min(1, Math.max(0.08, speedPx / 28));
      const targetGain = 0.025 + normalized * 0.12;
      const targetFreq = 1500 + normalized * 1700;

      gain.gain.cancelScheduledValues(now);
      gain.gain.setTargetAtTime(targetGain, now, 0.025);

      filter.frequency.cancelScheduledValues(now);
      filter.frequency.setTargetAtTime(targetFreq, now, 0.03);

      if (stopTimerRef.current) window.clearTimeout(stopTimerRef.current);
      stopTimerRef.current = window.setTimeout(() => {
        if (!ctxRef.current || !gainRef.current) return;
        const t = ctxRef.current.currentTime;
        gainRef.current.gain.setTargetAtTime(0.0001, t, 0.045);
      }, 70);
    },
    [enabled, ensureContext],
  );

  const silence = useCallback(() => {
    if (stopTimerRef.current) window.clearTimeout(stopTimerRef.current);
    const ctx = ctxRef.current;
    const gain = gainRef.current;
    if (!ctx || !gain) return;
    const now = ctx.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setTargetAtTime(0.0001, now, 0.035);
  }, []);

  const playSweep = useCallback(() => {
    if (!enabled) return;
    const ctx = ensureContext();
    const gain = gainRef.current;
    const filter = filterRef.current;
    if (!ctx || !gain || !filter) return;

    if (stopTimerRef.current) window.clearTimeout(stopTimerRef.current);

    const now = ctx.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.14);
    gain.gain.linearRampToValueAtTime(0.085, now + 0.42);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);

    filter.frequency.cancelScheduledValues(now);
    filter.frequency.setValueAtTime(1100, now);
    filter.frequency.exponentialRampToValueAtTime(2400, now + 0.28);
    filter.frequency.exponentialRampToValueAtTime(950, now + 0.62);
  }, [enabled, ensureContext]);

  useEffect(() => {
    if (!enabled) silence();
  }, [enabled, silence]);

  useEffect(() => () => {
    if (stopTimerRef.current) window.clearTimeout(stopTimerRef.current);
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
  }, []);

  return { updateGrain, silence, playSweep };
}

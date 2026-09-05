'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

type AtelierAudio = {
  context: AudioContext;
  master: GainNode;
  noise: AudioBuffer;
};

// Authored synthesis: a four-second white-noise buffer, low-pass filtered for
// soft rain. Short high-pass bursts suggest paper; a sine envelope clicks the
// lamp. No recordings, network requests, or third-party sound assets are used.
function createAtelierAudio(): AtelierAudio {
  const context = new AudioContext();
  try {
    const master = context.createGain();
    master.gain.value = 0;
    master.connect(context.destination);

    const noise = context.createBuffer(1, context.sampleRate * 4, context.sampleRate);
    const samples = noise.getChannelData(0);
    for (let index = 0; index < samples.length; index++) samples[index] = Math.random() * 2 - 1;

    const rain = context.createBufferSource();
    rain.buffer = noise;
    rain.loop = true;
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 700;
    const level = context.createGain();
    level.gain.value = 0.14;
    rain.connect(filter).connect(level).connect(master);
    rain.start();
    return { context, master, noise };
  } catch (error) {
    void context.close().catch(() => {});
    throw error;
  }
}

export function useAtelierSound() {
  const [enabled, setEnabled] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const audioRef = useRef<AtelierAudio | null>(null);
  const requestedRef = useRef(false);
  const mountedRef = useRef(true);
  const requestVersionRef = useRef(0);

  const applySound = useCallback(async () => {
    const version = ++requestVersionRef.current;
    if (!requestedRef.current || document.hidden) {
      const audio = audioRef.current;
      if (audio) {
        audio.master.gain.value = 0;
        try { await audio.context.suspend(); } catch { /* Muted gain remains the safe fallback. */ }
      }
      return;
    }

    try {
      const audio = audioRef.current ?? createAtelierAudio();
      audioRef.current = audio;
      await audio.context.resume();
      if (!mountedRef.current || version !== requestVersionRef.current || audioRef.current !== audio) return;
      if (audio.context.state !== 'running') throw new Error('Audio did not start');
      audio.master.gain.value = 0.22;
      setEnabled(true);
      setUnavailable(false);
    } catch {
      if (!mountedRef.current || version !== requestVersionRef.current) return;
      requestedRef.current = false;
      if (audioRef.current) audioRef.current.master.gain.value = 0;
      setEnabled(false);
      setUnavailable(true);
    }
  }, []);

  const toggleSound = useCallback(() => {
    requestedRef.current = !requestedRef.current;
    if (!requestedRef.current) setEnabled(false);
    void applySound();
  }, [applySound]);

  useEffect(() => {
    mountedRef.current = true;
    const onVisibilityChange = () => { void applySound(); };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      mountedRef.current = false;
      requestedRef.current = false;
      document.removeEventListener('visibilitychange', onVisibilityChange);
      const audio = audioRef.current;
      audioRef.current = null;
      if (audio) {
        audio.master.gain.value = 0;
        void audio.context.close().catch(() => {});
      }
    };
  }, [applySound]);

  const playPaper = useCallback(() => {
    const audio = audioRef.current;
    if (!requestedRef.current || document.hidden || audio?.context.state !== 'running') return;
    const source = audio.context.createBufferSource();
    source.buffer = audio.noise;
    const filter = audio.context.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 1600;
    const level = audio.context.createGain();
    const now = audio.context.currentTime;
    level.gain.setValueAtTime(0, now);
    level.gain.linearRampToValueAtTime(0.12, now + 0.025);
    level.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    source.connect(filter).connect(level).connect(audio.master);
    source.onended = () => { source.disconnect(); filter.disconnect(); level.disconnect(); };
    source.start(now);
    source.stop(now + 0.2);
  }, []);

  const playLamp = useCallback(() => {
    const audio = audioRef.current;
    if (!requestedRef.current || document.hidden || audio?.context.state !== 'running') return;
    const oscillator = audio.context.createOscillator();
    const level = audio.context.createGain();
    const now = audio.context.currentTime;
    oscillator.frequency.setValueAtTime(440, now);
    oscillator.frequency.exponentialRampToValueAtTime(180, now + 0.04);
    level.gain.setValueAtTime(0.12, now);
    level.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    oscillator.connect(level).connect(audio.master);
    oscillator.onended = () => { oscillator.disconnect(); level.disconnect(); };
    oscillator.start(now);
    oscillator.stop(now + 0.06);
  }, []);

  return { enabled, unavailable, toggleSound, playPaper, playLamp };
}

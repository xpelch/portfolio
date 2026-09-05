'use client';

import { useState } from 'react';
import type { Translations } from '@/types';
import '@/app/atelier-objects.css';

type AtelierObjectsProps = {
  copy: Translations['atelier'];
  onOpenNotebook: () => void;
  onPaperSound?: () => void;
  onLampSound?: () => void;
};

export function AtelierObjects({ copy, onOpenNotebook, onPaperSound, onLampSound }: AtelierObjectsProps) {
  const [lampOn, setLampOn] = useState(true);
  const [takingPause, setTakingPause] = useState(false);

  return (
    <div className="atelier-objects" data-lamp-on={lampOn}>
      <div className="atelier-lamp-light" aria-hidden="true" />
      <button
        type="button"
        className="atelier-lamp-cord"
        data-proof="atelier-lamp"
        aria-label={copy.lampLabel}
        aria-pressed={lampOn}
        onClick={() => { setLampOn(!lampOn); onLampSound?.(); }}
      >
        <span className="atelier-cord" aria-hidden="true" />
        <span className="atelier-object-caption">{lampOn ? copy.lampOn : copy.lampOff}</span>
      </button>
      <button
        type="button"
        className="atelier-coffee-object"
        data-proof="atelier-coffee"
        aria-label={copy.coffeeLabel}
        aria-pressed={takingPause}
        onClick={() => setTakingPause(!takingPause)}
      >
        {takingPause && <span className="atelier-cup-steam" aria-hidden="true"><i /><i /><i /></span>}
        <span>{takingPause ? copy.coffeeWarm : copy.coffeeRest}</span>
      </button>
      <button
        type="button"
        className="atelier-small-notebook"
        data-proof="atelier-notebook"
        aria-label={copy.notebookLabel}
        onClick={() => { onPaperSound?.(); onOpenNotebook(); }}
      >
        <span className="atelier-notebook-binding" aria-hidden="true" />
        <span>{copy.notebookLabel}</span>
        <kbd aria-hidden="true">/</kbd>
      </button>
      <span className="sr-only" role="status">{takingPause ? copy.coffeeWarm : ''}</span>
    </div>
  );
}

type AtelierSoundToggleProps = {
  copy: Translations['atelier'];
  enabled: boolean;
  unavailable: boolean;
  onToggle: () => void;
};

export function AtelierSoundToggle({ copy, enabled, unavailable, onToggle }: AtelierSoundToggleProps) {
  return (
    <div className="atelier-sound-control">
      <button type="button" data-proof="atelier-sound-toggle" aria-label={copy.soundLabel} aria-pressed={enabled} onClick={onToggle}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m11 4-6 5H2v6h3l6 5V4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />{enabled ? <path d="M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /> : <path d="m16 9 6 6m0-6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />}</svg>
        <span>{enabled ? copy.soundOn : copy.soundOff}</span>
      </button>
      {unavailable && <p role="status">{copy.soundUnavailable}</p>}
    </div>
  );
}

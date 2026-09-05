'use client';

import { useEffect, useRef } from 'react';
import { containDialogFocus } from '@/lib/dialog-focus';

export type CommandDeckItem = {
  key: string;
  label: string;
  meta: string;
  action: () => void;
};

export function CommandDeck({ open, onClose, title, status, closeLabel, commands }: {
  open: boolean;
  onClose: () => void;
  title: string;
  status: string;
  closeLabel: string;
  commands: CommandDeckItem[];
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstCommandRef = useRef<HTMLButtonElement>(null);
  const releaseDialogRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!open || !dialogRef.current) return;
    const dialog = dialogRef.current;
    const body = document.body;
    const scrollX = window.scrollX;
    const scrollY = window.scrollY;
    const previous = { position: body.style.position, top: body.style.top, left: body.style.left, width: body.style.width, overflow: body.style.overflow };
    let released = false;
    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.left = `-${scrollX}px`;
    body.style.width = '100%';
    body.style.overflow = 'hidden';
    dialog.showModal();
    firstCommandRef.current?.focus({ preventScroll: true });

    const release = () => {
      if (released) return;
      released = true;
      dialog.close();
      Object.assign(body.style, previous);
      window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' });
      releaseDialogRef.current = null;
    };
    releaseDialogRef.current = release;
    return release;
  }, [open]);

  const close = () => {
    releaseDialogRef.current?.();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="command-deck-title"
      aria-describedby="command-deck-status"
      data-proof="command-deck"
      className="atelier-command"
      onKeyDown={containDialogFocus}
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close();
      }}
    >
      <header className="atelier-command-heading">
        <div>
          <h2 id="command-deck-title">{title}</h2>
          <p id="command-deck-status">{status}</p>
        </div>
        <button type="button" aria-label={closeLabel} data-proof="command-deck-close" onClick={close} className="atelier-command-close">ESC</button>
      </header>
      <div className="atelier-command-pages">
        {commands.map((command, index) => (
          <button key={command.key} ref={index === 0 ? firstCommandRef : undefined} type="button" onClick={() => {
            // Unlock the document before a command moves to another destination.
            close();
            command.action();
          }}>
            <span>{command.label}</span>
            <span className="atelier-command-meta">{command.meta}</span>
          </button>
        ))}
      </div>
    </dialog>
  );
}

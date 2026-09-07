import { useEffect, useState, type RefObject } from 'react';

export function useTypingLoop(messages: string[], terminalRef?: RefObject<HTMLElement | null>) {
  const [messageIndex, setMessageIndex] = useState(0);
  const [visibleLength, setVisibleLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [documentHidden, setDocumentHidden] = useState(false);
  const [terminalVisible, setTerminalVisible] = useState(true);

  const messageSignature = messages.join('\u0000');

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setReducedMotion(media.matches);
    const syncDocumentVisibility = () => setDocumentHidden(document.hidden);
    syncPreference();
    syncDocumentVisibility();
    media.addEventListener('change', syncPreference);
    document.addEventListener('visibilitychange', syncDocumentVisibility);
    return () => {
      media.removeEventListener('change', syncPreference);
      document.removeEventListener('visibilitychange', syncDocumentVisibility);
    };
  }, []);

  useEffect(() => {
    const animationFrame = window.requestAnimationFrame(() => {
      setMessageIndex(0);
      setVisibleLength(0);
      setDeleting(false);
    });

    return () => window.cancelAnimationFrame(animationFrame);
  }, [messageSignature]);

  useEffect(() => {
    if (!terminalRef) return;

    const terminal = terminalRef.current;
    if (!terminal || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      setTerminalVisible(Boolean(entry?.isIntersecting));
    });
    observer.observe(terminal);

    return () => {
      observer.disconnect();
    };
  }, [messageSignature, terminalRef]);

  useEffect(() => {
    if (reducedMotion || documentHidden || !terminalVisible || messages.length === 0) return;

    const safeMessageIndex = messageIndex < messages.length ? messageIndex : 0;
    const current = messages[safeMessageIndex] ?? '';
    const isComplete = visibleLength === current.length;
    const isEmpty = visibleLength === 0;
    const delay = isComplete && !deleting ? 1050 : deleting ? 34 : 58;

    const timeout = window.setTimeout(() => {
      if (!deleting && isComplete) {
        setDeleting(true);
        return;
      }

      if (deleting && isEmpty) {
        setDeleting(false);
        setMessageIndex((index) => (index + 1) % messages.length);
        return;
      }

      setVisibleLength((length) => length + (deleting ? -1 : 1));
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [deleting, documentHidden, messageIndex, messages, reducedMotion, terminalVisible, visibleLength]);

  if (messages.length === 0) return '';
  if (reducedMotion) return messages[0];

  return (messages[messageIndex] ?? messages[0]).slice(0, visibleLength);
}

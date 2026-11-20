import { useEffect, useMemo, useRef, useState } from 'react';

export type CommandDeckItem = {
  key: string;
  group: string;
  label: string;
  meta: string;
  action: () => void;
};

function CommandDeckPanel({
  onClose,
  title,
  status,
  closeLabel,
  searchPlaceholder,
  emptyLabel,
  commands,
}: {
  onClose: () => void;
  title: string;
  status: string;
  closeLabel: string;
  searchPlaceholder: string;
  emptyLabel: string;
  commands: CommandDeckItem[];
}) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const commandRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const focusTimer = window.setTimeout(
      () => searchInputRef.current?.focus(),
      0,
    );
    return () => window.clearTimeout(focusTimer);
  }, []);

  const filteredCommands = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(trimmed) ||
        item.meta.toLowerCase().includes(trimmed) ||
        item.group.toLowerCase().includes(trimmed),
    );
  }, [commands, query]);

  const groupedCommands = useMemo(() => {
    const groups: Array<{
      name: string;
      items: Array<{ item: CommandDeckItem; flatIndex: number }>;
    }> = [];
    let flatIndex = 0;

    for (const item of filteredCommands) {
      let existing = groups.find((entry) => entry.name === item.group);
      if (!existing) {
        existing = { name: item.group, items: [] };
        groups.push(existing);
      }
      existing.items.push({ item, flatIndex });
      flatIndex += 1;
    }

    return groups;
  }, [filteredCommands]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }

    const commandButtons = commandRefs.current
      .slice(0, filteredCommands.length)
      .filter((element): element is HTMLButtonElement => Boolean(element));

    if (commandButtons.length > 0) {
      const currentIndex = commandButtons.findIndex(
        (element) => element === document.activeElement,
      );

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        const nextIndex =
          currentIndex < 0 ? 0 : (currentIndex + 1) % commandButtons.length;
        commandButtons[nextIndex]?.focus();
        return;
      }

      if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (currentIndex === 0) {
          searchInputRef.current?.focus();
          return;
        }
        const prevIndex =
          currentIndex < 0 ? commandButtons.length - 1 : currentIndex - 1;
        commandButtons[prevIndex]?.focus();
        return;
      }

      if (event.key === 'Home' && document.activeElement !== searchInputRef.current) {
        event.preventDefault();
        commandButtons[0]?.focus();
        return;
      }

      if (event.key === 'End' && document.activeElement !== searchInputRef.current) {
        event.preventDefault();
        commandButtons[commandButtons.length - 1]?.focus();
        return;
      }

      if (
        event.key === 'Enter' &&
        document.activeElement === searchInputRef.current &&
        filteredCommands[0]
      ) {
        event.preventDefault();
        filteredCommands[0].action();
        onClose();
        return;
      }
    }

    if (event.key !== 'Tab') return;

    const focusable = Array.from(
      dialogRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      ) ?? [],
    ).filter((element) => !element.hasAttribute('disabled'));

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
      return;
    }

    if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      className="fixed inset-0 z-40 grid place-items-center overflow-y-auto bg-surface-100/82 px-4 py-8"
      role="presentation"
      onMouseDown={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="command-deck-title"
        aria-describedby="command-deck-status"
        data-proof="command-deck"
        className="my-auto max-h-[calc(100dvh-2rem)] w-full max-w-xl overflow-hidden border border-border bg-surface-200 shadow-2xl"
        onMouseDown={(event) => event.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border p-4 sm:p-5">
          <div>
            <p
              id="command-deck-title"
              className="mono-copy text-xs tracking-[0.16em] text-secondary-300"
            >
              {title}
            </p>
            <p
              id="command-deck-status"
              className="mt-1.5 text-sm text-text-secondary"
            >
              {status}
            </p>
          </div>
          <button
            type="button"
            aria-label={closeLabel}
            data-proof="command-deck-close"
            onClick={onClose}
            className={[
              'mono-copy inline-flex min-h-11 min-w-11 items-center justify-center rounded',
              'border border-border text-xs text-text-secondary transition',
              'hover:border-secondary-300 hover:text-secondary-300',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-secondary-300 focus-visible:text-secondary-300',
            ].join(' ')}
          >
            ESC
          </button>
        </div>

        <div className="border-b border-border bg-surface-100/50 px-4 py-2.5 sm:px-5">
          <input
            ref={searchInputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="w-full min-h-10 bg-transparent text-sm text-on-surface placeholder:text-text-muted focus:outline-none"
          />
        </div>

        <div className="max-h-[min(28rem,calc(100dvh-14rem))] overflow-y-auto">
          {groupedCommands.length === 0 ? (
            <p className="px-5 py-6 text-sm text-text-muted">{emptyLabel}</p>
          ) : (
            groupedCommands.map((group) => (
              <div
                key={group.name}
                className="border-b border-border/70 last:border-b-0"
              >
                <p className="mono-copy bg-surface-100/35 px-4 py-2 text-[0.7rem] uppercase tracking-[0.14em] text-text-muted sm:px-5">
                  {group.name}
                </p>
                <div className="divide-y divide-border/60">
                  {group.items.map(({ item, flatIndex }) => (
                    <button
                      key={item.key}
                      ref={(node) => {
                        commandRefs.current[flatIndex] = node;
                      }}
                      type="button"
                      onClick={() => {
                        item.action();
                        onClose();
                      }}
                      className={[
                        'group grid w-full min-h-12 gap-2 px-4 py-3.5 text-left transition',
                        'hover:bg-surface-300 focus-visible:bg-surface-300',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-secondary-300',
                        'sm:grid-cols-[1fr_auto] sm:items-center sm:px-5',
                      ].join(' ')}
                    >
                      <span className="font-semibold text-on-surface group-hover:text-secondary-300 group-focus-visible:text-secondary-300">
                        {item.label}
                      </span>
                      <span className="mono-copy text-xs text-text-muted">
                        {item.meta}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export function CommandDeck({
  open,
  onClose,
  title,
  status,
  closeLabel,
  searchPlaceholder,
  emptyLabel,
  commands,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  status: string;
  closeLabel: string;
  searchPlaceholder: string;
  emptyLabel: string;
  commands: CommandDeckItem[];
}) {
  if (!open) return null;

  return (
    <CommandDeckPanel
      onClose={onClose}
      title={title}
      status={status}
      closeLabel={closeLabel}
      searchPlaceholder={searchPlaceholder}
      emptyLabel={emptyLabel}
      commands={commands}
    />
  );
}

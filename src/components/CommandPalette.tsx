import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  Compass,
  Copy,
  FileText,
  Github,
  Moon,
  Search,
  Sun,
  User,
} from 'lucide-react';

export interface SearchItem {
  id: string;
  title: string;
  subtitle?: string;
  href?: string;
  group: 'Navigate' | 'Projects' | 'Writing' | 'Actions';
  external?: boolean;
  action?: 'toggle-theme' | 'copy-url';
}

interface CommandPaletteProps {
  items: SearchItem[];
}

export default function CommandPalette({ items }: CommandPaletteProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-command-palette', onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-command-palette', onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle?.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const executeItem = (item: SearchItem) => {
    if (item.action === 'toggle-theme') {
      const root = document.documentElement;
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch {}
      window.dispatchEvent(new CustomEvent('theme-changed', { detail: next }));
      setOpen(false);
      return;
    }

    if (item.action === 'copy-url') {
      navigator.clipboard?.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setOpen(false);
      }, 650);
      return;
    }

    if (item.href) {
      if (item.external) {
        window.open(item.href, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = item.href;
      }
      setOpen(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      executeItem(filtered[activeIndex]);
    }
  };

  if (!open) return null;

  const grouped = filtered.reduce<Record<string, SearchItem[]>>((acc, item) => {
    (acc[item.group] ||= []).push(item);
    return acc;
  }, {});

  const getIcon = (item: SearchItem) => {
    if (item.action === 'toggle-theme') return <Sun className="h-4 w-4" />;
    if (item.action === 'copy-url')
      return copied ? <Check className="h-4 w-4 text-[var(--accent)]" /> : <Copy className="h-4 w-4" />;
    if (item.external) return <Github className="h-4 w-4" />;
    if (item.group === 'Projects') return <Code2 className="h-4 w-4" />;
    if (item.group === 'Writing') return <BookOpen className="h-4 w-4" />;
    if (item.href === '/about') return <User className="h-4 w-4" />;
    if (item.href === '/resume') return <FileText className="h-4 w-4" />;
    return <Compass className="h-4 w-4" />;
  };

  let flatIdx = -1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-[14vh] backdrop-blur-[3px]"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[var(--muted)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to posts, projects, or actions..."
            className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
          />
          <kbd className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--muted)]">
            ESC
          </kbd>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-sm text-[var(--muted)]">
              No matches for “{query}”
            </p>
          ) : (
            Object.entries(grouped).map(([group, groupItems]) => (
              <div key={group} className="mb-2 last:mb-0">
                <div className="px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  {group}
                </div>
                {groupItems.map((item) => {
                  flatIdx += 1;
                  const idx = flatIdx;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => executeItem(item)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        isActive
                          ? 'bg-[var(--surface)] text-[var(--ink)]'
                          : 'text-[var(--muted)] hover:bg-[var(--surface)]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className={isActive ? 'text-[var(--accent)]' : 'text-[var(--muted)]'}>
                          {getIcon(item)}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-[var(--ink)]">
                            {item.action === 'copy-url' && copied ? 'Copied link!' : item.title}
                          </div>
                          {item.subtitle && (
                            <div className="truncate text-xs text-[var(--muted)]">
                              {item.subtitle}
                            </div>
                          )}
                        </div>
                      </div>
                      <ArrowRight
                        className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
                          isActive ? 'opacity-100 text-[var(--accent)]' : 'opacity-0'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface)]/60 px-4 py-2 font-mono text-[11px] text-[var(--muted)]">
          <span className="flex items-center gap-2">
            <span>↑↓ navigate</span>
            <span>·</span>
            <span>↵ open</span>
          </span>
          <span className="flex items-center gap-1">
            <Moon className="h-3 w-3" /> / <Sun className="h-3 w-3" /> theme
          </span>
        </div>
      </div>
    </div>
  );
}

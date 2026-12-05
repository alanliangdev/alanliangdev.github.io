import React, { useEffect, useState } from 'react';
import { Command, Moon, Sun } from 'lucide-react';

interface HeaderProps {
  currentPath: string;
}

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Writing', href: '/blog' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
];

export default function Header({ currentPath }: HeaderProps) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const current =
      document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    setTheme(current);

    const onThemeChange = (e: Event) => {
      const next = (e as CustomEvent).detail;
      if (next === 'dark' || next === 'light') setTheme(next);
    };
    window.addEventListener('theme-changed', onThemeChange);
    return () => window.removeEventListener('theme-changed', onThemeChange);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {}
    window.dispatchEvent(new CustomEvent('theme-changed', { detail: next }));
  };

  const openPalette = () => {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  const isActive = (href: string) => {
    if (href === '/') return currentPath === '/';
    return currentPath.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)]/80 bg-[var(--bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-5 sm:px-6">
        <a
          href="/"
          className="group flex items-center gap-2.5 text-sm font-medium tracking-tight text-[var(--ink)]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-xs font-semibold text-[var(--ink)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
            AL
          </span>
          <span className="hidden sm:inline">Alan Liang</span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-1.5">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-lg px-2.5 py-1.5 text-sm transition-colors sm:px-3 ${
                  active
                    ? 'bg-[var(--surface)] font-medium text-[var(--ink)]'
                    : 'text-[var(--muted)] hover:bg-[var(--surface)]/60 hover:text-[var(--ink)]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={openPalette}
            aria-label="Open command palette"
            className="flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)]/70 px-2.5 py-1.5 font-mono text-xs text-[var(--muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
          >
            <Command className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">K</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)]/70 text-[var(--muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
          >
            {mounted && theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

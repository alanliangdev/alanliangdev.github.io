import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';

export interface BlogEntry {
  id: string;
  title: string;
  description: string;
  pubDate: string;
  tags: string[];
  readingTime: string;
}

interface BlogExplorerProps {
  posts: BlogEntry[];
}

export default function BlogExplorer({ posts }: BlogExplorerProps) {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [query, setQuery] = useState<string>('');

  const tags = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return ['All', ...Array.from(set).sort()];
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTag = selectedTag === 'All' || post.tags.includes(selectedTag);
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesTag && matchesQuery;
    });
  }, [posts, selectedTag, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`rounded-lg border px-2.5 py-1 font-mono text-xs transition-colors ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                    : 'border-[var(--border)] bg-[var(--surface)]/60 text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-56">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter posts..."
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)]/60 py-1.5 pl-8 pr-3 text-xs text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/40 py-12 text-center text-sm text-[var(--muted)]">
          No posts match your filter yet.
        </div>
      ) : (
        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {filtered.map((post) => (
            <a
              key={post.id}
              href={`/blog/${post.id}`}
              className="group flex flex-col gap-2 py-5 transition-colors sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                    {post.title}
                  </h2>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--muted)] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)] group-hover:opacity-100" />
                </div>
                <p className="text-sm text-[var(--muted)]">{post.description}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {post.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-[var(--border)] bg-[var(--surface)]/60 px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3 font-mono text-xs text-[var(--muted)] sm:flex-col sm:items-end sm:gap-1">
                <time>{post.pubDate}</time>
                <span className="text-[11px] opacity-75">{post.readingTime}</span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

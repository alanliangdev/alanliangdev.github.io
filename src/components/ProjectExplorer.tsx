import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';

export interface ProjectEntry {
  id: string;
  title: string;
  summary: string;
  category: 'Platform' | 'Open Source' | 'Experiment';
  status: 'Active' | 'Production' | 'Archived';
  year: string;
  metrics?: string;
  tags: string[];
  repoUrl?: string;
}

interface ProjectExplorerProps {
  projects: ProjectEntry[];
}

const CATEGORIES = ['All', 'Platform', 'Open Source', 'Experiment'] as const;

export default function ProjectExplorer({ projects }: ProjectExplorerProps) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered = useMemo(() => {
    if (category === 'All') return projects;
    return projects.filter((p) => p.category === category);
  }, [projects, category]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg border px-3 py-1 font-mono text-xs transition-colors ${
                active
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                  : 'border-[var(--border)] bg-[var(--surface)]/60 text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="group relative flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)]/55 p-5 transition-all hover:border-[var(--accent)]/60 hover:bg-[var(--surface)]"
          >
            <div>
              <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[11px]">
                <span className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[var(--muted)]">
                  {project.category}
                </span>
                <span className="flex items-center gap-1.5 text-[var(--muted)]">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      project.status === 'Archived' ? 'bg-[var(--muted)]' : 'bg-[var(--accent)]'
                    }`}
                  />
                  {project.status} · {project.year}
                </span>
              </div>

              <a href={`/projects/${project.id}`} className="block space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-lg font-semibold tracking-tight text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                    {project.title}
                  </h2>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                </div>
                <p className="text-sm leading-relaxed text-[var(--muted)]">{project.summary}</p>
              </a>

              {project.metrics && (
                <div className="mt-3 inline-block rounded-md bg-[var(--accent-soft)] px-2 py-1 font-mono text-[11px] text-[var(--accent)]">
                  {project.metrics}
                </div>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] text-[var(--muted)]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className="rounded-md p-1 text-[var(--muted)] transition-colors hover:bg-[var(--bg)] hover:text-[var(--ink)]"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

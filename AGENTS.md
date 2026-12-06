# AGENTS.md — UX Craft & Content Guidelines

This repository is Alan Liang’s personal site (`alanliangdev.github.io`), built with **Astro 5 + Tailwind CSS v4 + React + Motion + MDX**.

When modifying UI, adding components, or writing content, follow these rules strictly. They are inspired by Emil Kowalski’s *"You Don’t Need Animations"* and *"Agents with Taste"* principles.

## 1. Visual & Aesthetic Restraint
- **Warm Editorial Infrastructure:** Stick to the existing tokens in `src/styles/global.css` (`#FAF9F6` light / `#111110` dark, single Telemetry Emerald accent `#059669` / `#10B981`).
- **No AI Slop:** Never add neon/purple gradients, floating glassmorphism cards, decorative blobs, fake social-proof counters, or stock illustrations.
- **Typography Craft:**
  - Headings use `Instrument Serif` with `text-wrap: balance`.
  - Body text uses `Figtree` with `text-wrap: pretty`, and long-form prose stays constrained to `max-width: 65ch`.
  - Dates, metrics, years, tags, and code use `Geist Mono` with `font-variant-numeric: tabular-nums`.
- **Theme Switching:** Theme changes must be instant (no sluggish `body` background crossfade) and zero-flash on initial load via the inline `<head>` script.

## 2. Motion Discipline ("You Don't Need Animations")
Before adding any animation, answer: **What is its job, and how often will a user trigger it?**
- **High-frequency interactions (zero animation):** Keyboard shortcuts (`⌘K` command palette open/close), theme toggling, filter tab clicks, and list hover highlights must respond **instantly**.
- **Low-frequency / spatial transitions (< 200–300ms):** Only animate when it clarifies layout change (e.g., accordion expand/collapse) using a strong `ease-out` curve (`[0.22, 1, 0.36, 1]`). Never use `ease-in` for entrances, and never scale UI elements up from `0`.
- **Tactile feedback:** Subtle `:active` press scale (`0.98`) is fine on primary interactive controls; avoid bouncy hover scaling on static cards.
- **No peripheral noise:** Avoid `animate-ping`, `animate-bounce`, or pulsing badges that compete with reading.
- **Always respect `prefers-reduced-motion`:** Guard Motion animations with `useReducedMotion()` and keep the global CSS reduced-motion media query intact.
- **No `transition-all`:** Always transition explicit properties (`transition-colors`, `transition-opacity`, `transition-transform`).

## 3. Accessibility & Keyboard-First UX
- Maintain crisp `:focus-visible` outlines (`var(--accent)`).
- Keep the `⌘K` / `Ctrl+K` command palette fast, keyboard-navigable (`↑`, `↓`, `↵`, `ESC`), and wired to all pages, projects, and blog posts.
- All interactive elements must use semantic `<button>` or `<a>` elements with clear labels.

## 4. Public-Safety & Content Hygiene
- This site is public and indexed. **Never** publish internal employer program acronyms, unreleased executive/vendor partnerships, internal security/cyber control specifics, exact confidential financial/traffic figures, or personal phone numbers.
- Keep blog posts in `src/content/blog/` (`.md` or `.mdx`) and projects in `src/content/projects/`.
- Run `npm run build` before committing to verify Astro content schemas, TypeScript, and static output.

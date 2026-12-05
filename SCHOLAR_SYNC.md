# Google Scholar citation synchronization

The website stays on GitHub Pages. The deployment workflow runs at minute 17 of
each hour, on pushes to `main`, and through **Run workflow**. GitHub may delay
scheduled runs; this is hourly synchronization rather than an instant live feed.

`npm run build` first runs `npm run sync:scholar`. The script reads the public
Google Scholar profile in `content/config.toml`, follows the author-list
pagination, and writes `public/data/google-scholar.json`. The homepage total and
per-paper citation badges both use this snapshot. Open pages check the published
snapshot every ten minutes and when a hidden page becomes visible again.

The workflow caches the last successful snapshot. If Scholar is unavailable or
returns a blocked or incomplete page, the previous counts and their actual
synchronization timestamp are retained. A fresh build without any valid snapshot
fails rather than publishing invented counts. The tracked snapshot provides the
initial fallback for new checkouts and cache misses.

Each linked paper has a `scholar_id` field in `content/publications.bib`; this is
the full `citation_for_view` value from its Google Scholar article URL. Stable IDs
keep the mapping intact when titles or publication years change. New papers
without an ID are matched only by an unambiguous, exact normalized title. A paper
missing from the profile shows **Cited by —**, not zero; clicking it searches its
title. A verified, listed article with no citations shows **Cited by 0**.
Display-only Scholar IDs are excluded from exported BibTeX.

Run `npm run test:scholar` to check parsing, pagination and failure retention.
No API keys or additional hosting service are required. The hourly workflow only
becomes active after these files are pushed to the repository's default branch.

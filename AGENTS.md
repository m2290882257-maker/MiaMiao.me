## Ask Mia AI project rule

Before implementing or changing anything related to Ask Mia AI, RAG, its knowledge base, model provider, credentials, logging, privacy, or deployment, read `docs/2026-11-23-ask-mia-rag-agent-plan.md` completely. Also read `knowledge/README.md` before editing knowledge files. Never write API keys or other secrets into source files, Markdown, logs, browser storage, or Git.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

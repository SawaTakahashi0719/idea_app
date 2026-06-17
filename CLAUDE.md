# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
node server.js          # start server (port 3000)
npx nodemon server.js   # start with auto-reload on file changes
```

No test framework is configured yet.

## Architecture

SNS-style personal knowledge management app. Backend serves both API and static files.

**Stack:** Node.js (ES Modules) + Hono + mysql2 → MariaDB

**Entry point:** `server.js` — creates the Hono app, registers routes, and starts the server via `@hono/node-server`.

**Database:** `db/connection.js` exports a mysql2 connection pool. Local MariaDB, user `sawa`, no password, database `idea`. The pool is imported directly in route handlers.

**Routes:** Currently defined inline in `server.js`. `routes/post.js` exists but is empty — intended for future extraction.

**Frontend:** `public/` contains static HTML/CSS/JS (vanilla, no framework). Currently empty; planned to be served by the Hono app.

## Data model (target schema)

`posts` (id, user_id, type, title, content, created_at, updated_at) — type is one of `memo`, `todo`, `image`, `video`  
`tags` / `post_tags` — many-to-many tag relationship  
`files` — attachments linked to posts  
`notifications` — scheduled notifications per post  
`users` — added in Step 2 (auth not yet implemented)

## Development roadmap

Currently at **Step 1** (basic CRUD, no auth, memos only). Planned steps:
- Step 2: JWT auth + user association
- Step 3: tags + keyword/fulltext search
- Step 4: file uploads (images/videos to `uploads/`)
- Step 5: scheduled notifications
- Step 6: responsive/PWA

## JWT strategy

JWTs will be stored in browser localStorage (not httpOnly cookies). Search history also stored in localStorage.

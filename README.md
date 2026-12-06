# Website for a small business with a request form

A ready multi-page website you run in one command and change in plain words with your AI agent — for a studio, a
clinic, a salon, a repair service or any local business.

**Run it:**

```bash
npm install && npm run dev
```

Open http://localhost:3000. No account, no keys, no database to set up — it uses a built-in database in `.data/`.
With Docker and Postgres instead: `docker compose up`.

**Put it online:**

```bash
npx -y apiway deploy
```

Publish anywhere. Easiest: the command above — hosting, a database and an address in a minute, free to start.
No account yet: `npx -y apiway deploy --anonymous`.

## What is inside

- **Pages** — home, a page for every service, a page for every project, prices, questions, contacts.
- **A request form** with a consent tick; every request is kept in the site's own admin (`/admin`).
- **SEO** — a title and description per page, structured data, a sitemap, social previews, a favicon.
- **Legal pages** for your country (privacy, terms, cookies).
- **Themes** — the look lives in `style.json`; the words live in `site.config.ts`.
- Fast on a phone: the first screen comes whole, no loading spinner.

## Make it yours

Everything the site says is in one file, `site.config.ts`: the business, services and prices, projects, reviews,
questions. It ships with a fictional interior studio as an example. Tell your agent what your business is —
`AGENTS.md` tells it how to rewrite the example. Set `example: false` when the texts are yours.

## On Apiway

Run on Apiway, requests also go to your Telegram, your email list and your Google Sheet, and you get a private
preview, publishing and your own domain. Without Apiway requests stay in `/admin` and the rest works the same.

Before a self-hosted copy is on the internet, set `ADMIN_PASSWORD` (and `ADMIN_USER`, default `admin`): without
it `/admin` stays closed.

## Your agent and Apiway

The folder carries the Apiway MCP config for Claude Code, Cursor, VS Code / Copilot, Codex, Gemini CLI, Qwen Code,
Roo Code, Kilo Code, Kiro, Zed, Continue, OpenCode and Crush — open it and allow `apiway`. Any other agent: see
`AGENTS.md` → «Connect Apiway to your agent».

## Hosting on Apiway

Hosting, a Postgres database, an address and your own domain in one command, free to start:
https://apiway.ai/go/template/website

## Self-hosting

- Set `DATABASE_URL` to your Postgres (required in production); migrations run by themselves on start.
- The server listens on `PORT` (3000). `Dockerfile` and `docker-compose.yml` included.
- AI, email and SMS features run through Apiway; without it they stay quietly off and the rest works the same.

License: MIT.

# Portfolio — Mac Millan Abrenica

Next.js + SQLite (better-sqlite3). Light/dark mode, gradient aurora design.

    npm install
    npm run dev        # http://localhost:3000
    # edit content at http://localhost:3000/admin

- Set `ADMIN_PASSWORD` and `SESSION_SECRET` in `.env.local` (change the defaults!).
- Data lives in `data/portfolio.db` (created and seeded automatically on first run).
- Deploy to a host with a persistent disk (VPS, Railway/Fly volume). Vercel's disk is read-only, so there you'd swap SQLite for Turso/Postgres.

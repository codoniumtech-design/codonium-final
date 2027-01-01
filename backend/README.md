# Codonium — Backend

Node/Express + MongoDB API for the Codonium contact/booking form, newsletter
capture, and a small admin review UI. Deployed separately from the static
frontend.

```bash
npm install
cp .env.example .env     # fill in MONGODB_URI etc.
npm run hash-password -- "your-password"   # -> paste result into ADMIN_PASSWORD_HASH
npm run dev               # http://localhost:4000
```

## Endpoints

- `POST /api/leads` — public, contact/booking form submissions
- `GET/PATCH /api/leads` — admin only, review and update lead status
- `POST /api/newsletter` — public, email capture
- `GET /api/newsletter` — admin only, list subscribers
- `POST /api/admin/login` / `/logout` / `GET /api/admin/me` — cookie session auth
- `GET /admin/` — static admin page (login + leads/subscribers tables)

Set `ALLOWED_ORIGINS` to the frontend URL(s) that are allowed to call this API.

# GigFlow

A modern white Next.js marketing site for a gig marketplace — **7 pages**, tidy animations, and **Google Sign-In** (frontend only).

## Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/about` | About |
| `/gigs` | Browse gigs |
| `/how-it-works` | How it works |
| `/categories` | Categories |
| `/pricing` | Pricing |
| `/contact` | Contact |

## Run locally

```bash
npm install
cp .env.local.example .env.local
# Add your Google OAuth Client ID to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Google Sign-In setup

1. [Google Cloud Console](https://console.cloud.google.com/apis/credentials) → Create OAuth 2.0 Client ID (Web).
2. **Authorized JavaScript origins:** `http://localhost:3000`
3. Copy Client ID into `.env.local` as `NEXT_PUBLIC_GOOGLE_CLIENT_ID`.

Sign-in stores the user profile in `sessionStorage` only (no backend).

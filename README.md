# ByabasAI

An AI-powered conversational operating system and business intelligence workspace for small business owners in India.

## Tech Stack

- **Frontend:** React 19 + Vite + Tailwind CSS v4
- **Backend:** Express (server-side Gemini API proxy)
- **AI:** Google Gemini (chat + intent extraction)
- **Database:** Supabase (Postgres + Auth + Storage + RLS)
- **Design:** Dark theme, glass morphism, responsive (desktop + mobile)

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```
   npm install
   ```
2. Set the `GEMINI_API_KEY` in `.env.local` to your Gemini API key
3. Run the app:
   ```
   npm run dev
   ```

The server starts on `http://localhost:3000`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (Express + Vite) |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | TypeScript type check |

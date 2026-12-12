# Kinza Noor — Developer Portfolio
Next.js (App Router) · TypeScript · Tailwind · Framer Motion · React Three Fiber · Supabase

## Run
1. `npm install`
2. `cp .env.example .env.local` and fill values (chatbot needs ANTHROPIC_API_KEY; contact form needs Supabase vars + run `supabase.sql`)
3. `npm run dev`

## Add content
- Screenshots: put `public/screenshots/<slug>.png` (slugs in `src/lib/data.ts`). They appear automatically on project pages.
- Edit all content in `src/lib/data.ts`.

## Deploy
Push to GitHub, import in Vercel, add the env vars.

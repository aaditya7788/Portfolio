# Aaditya Sahani Portfolio

The portfolio frontend and its API run together as a single Next.js application.

## Development

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and set the Supabase credentials and admin password.
3. Start the app with `npm run dev`.

The site is available at `http://localhost:3000`. Next.js serves the portfolio and the `/api/projects`, `/api/resume`, and `/api/admin/login` endpoints from the same origin.

## Environment variables

- `SUPABASE_URL`: Supabase project URL.
- `SUPABASE_KEY`: Supabase anon/public key for public reads.
- `SUPABASE_SERVICE_KEY`: Supabase service-role key used for administrative writes and Storage uploads. Without it, writes may fail when RLS is enabled.
- `ADMIN_PASSWORD`: Server-only password used by the admin panel. Do not prefix this value with `NEXT_PUBLIC_`.

The admin login uses an HTTP-only session cookie, and project/resume write endpoints require that session.

## Production

Run `npm run build`, then `npm start` to serve the production build. Configure the environment variables in the hosting provider. Vercel can deploy the Next.js app directly without a separate backend service.

## Supabase setup

Run the SQL scripts in `supabase/migrations` in the Supabase SQL editor to create the projects table and required settings/storage resources.

# Enkode Site

Marketing site and inquiry flow for Enkode, built with Next.js Pages Router, Chakra UI, and Supabase.

## Scripts

```bash
npm run dev
npm run build
npm run start
```

## Main Areas

- `pages/` - site routes and API routes
- `components/` - shared UI components
- `lib/` - content loaders, SEO helpers, brand tokens, and admin helpers
- `content/blog/` - markdown blog posts
- `supabase/` - SQL migrations and edge function code
- `public/` - static assets and images

## Content Sources

- blogs come from `content/blog/` and optional Supabase blog rows
- free sessions and paid programs come from Supabase with local fallbacks in `lib/programs.ts`

## Important Routes

- `/` - homepage
- `/free-sessions` - free session catalog
- `/courses` - all programs
- `/request-info` - inquiry form
- `/admin` - authenticated admin portal

## Environment Notes

The site uses Supabase for program content, request storage, and admin auth. Set the required Supabase and email environment variables before deploying admin or form flows.

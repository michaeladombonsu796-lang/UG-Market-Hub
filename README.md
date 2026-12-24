# UG Market Hub

A responsive, open-source campus marketplace starter for University of Ghana students and alumni.

## Current status

This repository contains the branded responsive storefront, login/registration screen scaffolds, Supabase client setup and an initial PostgreSQL/RLS schema for shops, products, conversations, messages and price offers.

**This is a foundation, not yet a production-ready full platform.** The UI auth forms, product upload workflow, live chat screens, offer actions, graphics editor, moderation/admin console and official affiliation verification still need implementation and testing before public launch.

## Stack

- Next.js App Router + TypeScript
- Supabase Auth, PostgreSQL, Row Level Security and Realtime
- Vercel deployment
- MIT licence

## Run locally

1. Install Node.js (LTS).
2. Extract this project.
3. In the project folder run `npm install`.
4. Copy `.env.example` to `.env.local`.
5. Create a Supabase project and add its URL and anon/public key to `.env.local`.
6. In Supabase SQL Editor, run `supabase/schema.sql`.
7. Run `npm run dev` and open http://localhost:3000.

## Authentication and student verification

Do not ask users for their MIS Web PIN, university password, or other login secrets. Use email verification and a university-approved affiliation check. Until an official verification integration exists, keep new profiles in `pending` status and have an authorized admin verify them through a controlled process. Never let users self-set `verification_status='verified'`.

The supplied SQL policies protect shop creation and product uploads to verified profiles, but production hardening is still required. In particular, review profile-field update policies and offer-status transitions before launch.

## Next implementation milestones

1. Complete Supabase sign-up/login flows and profile creation.
2. Add a secure admin verification workflow.
3. Build seller shop and product CRUD pages with image storage.
4. Build conversations, realtime messages and offer/counteroffer actions.
5. Build a product graphics studio (canvas editor, text, price, templates and export).
6. Add moderation, reporting, rate limits, notifications and audit logs.
7. Add tests, accessibility checks, security review and production monitoring.

## Deploy

Push the repository to GitHub, import it into Vercel, set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel Project Settings → Environment Variables, then deploy.

## Open source

MIT licence. See `LICENSE`.

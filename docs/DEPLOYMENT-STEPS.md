DEPLOYMENT & SETUP STEPS (step-by-step)

This document explains, step-by-step, how to prepare Supabase, Vercel, GitHub, Hookdeck, and Google AI Studio for autonomous development. It assumes no development experience.

1) Create accounts
- Sign up for GitHub, Supabase, Vercel, Hookdeck (you already have Hookdeck), and Google AI Studio.

2) GitHub repository
- You already created the repository and connected it to this project.
- In the repository Settings → Branches, ensure `main` is the default branch.

3) Add GitHub Secrets (Settings → Secrets and variables → Actions)
Add the following secrets exactly as named:
- SUPABASE_SERVICE_ROLE_KEY — Supabase service_role key (retrieve from Supabase Project → Settings → API)
- SUPABASE_PROJECT_REF — Supabase project ref (found in Supabase project URL)
- SUPABASE_DB_URL — Full Postgres URL for CI (see env.example for format)
- HOOKDECK_WEBHOOK_URL — Your centralized Hookdeck webhook URL
- HOOKDECK_SIGNING_SECRET — Hookdeck signing secret to verify incoming webhooks
- WHATSAPP_API_TOKEN — WhatsApp Business API token (provider)
- WHATSAPP_PHONE_NUMBER_ID — WhatsApp sender phone number ID
- MANAGER_WHATSAPP_NUMBER — Manager phone number in E.164 format
- PAYMENT_OFFICER_WHATSAPP_NUMBER — Payment officer phone number(s)

4) Connect repository to Vercel
- In Vercel, Import Project → Git Repository → select this repository.
- In Vercel Project Settings → Environment Variables, add the same variables as needed:
  - NEXT_PUBLIC_SUPABASE_URL
  - NEXT_PUBLIC_SUPABASE_ANON_KEY
  - SUPABASE_SERVICE_ROLE_KEY (server only)
  - HOOKDECK_WEBHOOK_URL
  - HOOKDECK_SIGNING_SECRET
  - WHATSAPP_API_TOKEN
  - WHATSAPP_PHONE_NUMBER_ID
  - MANAGER_WHATSAPP_NUMBER
  - PAYMENT_OFFICER_WHATSAPP_NUMBER
- Set variables for each environment (Production, Preview, Development) appropriately.

5) Supabase setup
- Create a Supabase project.
- Go to Project → Settings → API and copy the `service_role` key and the project ref.
- Add your initial DB schema by running migrations (the GitHub Action will do this automatically when migrations are detected in `supabase/migrations/`).

6) Hookdeck
- You already use a centralized Hookdeck webhook. Ensure Hookdeck forwards WhatsApp events to the Hookdeck webhook URL you added to GitHub Secrets. In your Hookdeck routing, configure the destination to point to this application's /api/webhook endpoint (if you want direct delivery), or keep centralized routing and let the app read from Hookdeck as documented.

7) Google AI Studio
- In Google AI Studio, open a new project and connect the repository (choose to allow read/write if Studio will push commits).
- Provide the following environment variables inside Google AI Studio's runtime if it executes code that needs them:
  - GITHUB_PAT (if required)
  - SUPABASE_SERVICE_ROLE_KEY (for local migrations during dev)
  - HOOKDECK_SIGNING_SECRET
  - WHATSAPP_API_TOKEN
- Use the prompts (see README) to instruct Studio to produce code and commit directly to main only after your approval.

8) Testing the workflow
- After all secrets are set, push a change that adds a new migration file under `supabase/migrations/` (this repository includes `0001_initial.sql`).
- The `supabase-migrations` GitHub Action will detect the new file and run `supabase db push` using the provided secrets.
- Vercel will auto-deploy on push to `main`.

If you need screenshots or more hand-holding for each step, ask and I will expand each step into clickable instructions and exact UI paths.

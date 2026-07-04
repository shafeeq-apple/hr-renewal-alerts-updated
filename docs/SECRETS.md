SECRETS & ENVIRONMENT VARIABLES (exact names and where to add them)

This file lists every secret and environment variable required by the project, explains why it is required, and where to set it (GitHub Actions Secrets or Vercel Environment Variables).

A) GitHub Actions Secrets (Repository → Settings → Secrets and variables → Actions)
- SUPABASE_SERVICE_ROLE_KEY
  - Why: used by CI to run Supabase migrations with full privileges.
  - Value: Supabase `service_role` key (copy from Supabase Project → Settings → API).

- SUPABASE_PROJECT_REF
  - Why: identifies your Supabase project in CI.
  - Value: the short project ref (visible in the Supabase project URL).

- SUPABASE_DB_URL
  - Why: DB URL used by Supabase CLI in CI to apply migrations.
  - Example format: postgres://postgres:<SERVICE_ROLE_KEY>@db.<PROJECT_REF>.supabase.co:5432/postgres

- HOOKDECK_WEBHOOK_URL
  - Why: centralized Hookdeck webhook used to route and inspect incoming WhatsApp events.
  - Value: your Hookdeck webhook URL (do NOT change this - we integrate with your centralized Hookdeck).

- HOOKDECK_SIGNING_SECRET
  - Why: used by the app to verify incoming webhook signatures from Hookdeck.

- WHATSAPP_API_TOKEN
  - Why: used to send WhatsApp messages via your WhatsApp Business API provider.

- WHATSAPP_PHONE_NUMBER_ID
  - Why: the sender phone number ID used in WhatsApp API calls.

- MANAGER_WHATSAPP_NUMBER
  - Why: convenience variable to identify the manager's number.

- PAYMENT_OFFICER_WHATSAPP_NUMBER
  - Why: convenience variable for the payment officer number.

B) Vercel Environment Variables (Project → Settings → Environment Variables)
Add these for Production and Preview as needed:
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY (set as Environment Variable but ensure it is marked "Encrypted" / "Protected")
- HOOKDECK_WEBHOOK_URL
- HOOKDECK_SIGNING_SECRET
- WHATSAPP_API_TOKEN
- WHATSAPP_PHONE_NUMBER_ID
- MANAGER_WHATSAPP_NUMBER
- PAYMENT_OFFICER_WHATSAPP_NUMBER
- NEXT_PUBLIC_APP_URL (set to your Vercel app URL)

C) Google AI Studio runtime secrets
- If Google AI Studio runs code that needs external access, add these in Studio's environment settings:
  - SUPABASE_SERVICE_ROLE_KEY
  - HOOKDECK_SIGNING_SECRET
  - WHATSAPP_API_TOKEN
  - GITHUB_PAT (if Studio needs to push directly via GitHub API)

Security notes
- Never commit keys to source control.
- Limit the SUPABASE_SERVICE_ROLE_KEY usage to CI and server-side environments only.
- Rotate keys if you suspect any leak.

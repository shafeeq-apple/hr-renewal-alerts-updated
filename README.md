# HR Renewal Alerts (Preflight)

This repository contains preflight scaffolding for the HR Renewal Alerts application. The project uses Next.js + Supabase and is designed to be developed and maintained autonomously by an AI agent (Google AI Studio). This branch (preflight/drafts) is used to stage preflight files. When you approve, a single atomic commit will be made to main.

Overview
- Tech: Next.js, Supabase, Vercel
- WhatsApp flows: integrated via existing Hookdeck webhook and WhatsApp Business API
- CI: GitHub Actions will detect Supabase migrations and run them automatically using a service role key
- Deployment: Vercel auto-deploys from main

Quick start (for reviewers)
1. Add required secrets (see docs/SECRETS.md).
2. Review files in this branch and request changes.
3. When ready, instruct the assistant to "commit to main" and the assistant will create one atomic commit to main.

Files included in preflight scaffolding:
- README.md (this)
- docs/DEPLOYMENT-STEPS.md
- docs/SECRETS.md
- docs/WHATSAPP_TEMPLATES.md
- env.example
- .github/workflows/supabase-migrations.yml
- .github/workflows/ci.yml
- supabase/migrations/0001_initial.sql
- src/ (app scaffolding and server API handlers)

Please review the docs/ files first; they explain exactly what secrets and configuration steps are required for non-developers.

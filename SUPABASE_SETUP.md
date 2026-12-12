# JGT Supabase setup

The Next.js account routes are scaffolded in this project. Before account registration can work on a deployed Preview:

1. Open the JGT Supabase project and go to SQL Editor.
2. Run the complete contents of supabase/schema.sql once. It creates member profiles, lesson progress, row-level security policies and a profile-on-sign-up trigger.
3. In Supabase Authentication > URL Configuration, set the Site URL to the V10 Preview URL and add this Redirect URL:
   https://japan-green-tea-time-9-git-v10-preview-japan-green-tea-time.vercel.app/auth/callback
4. In Vercel project Environment Variables, ensure NEXT_PUBLIC_SITE_URL is set to the V10 Preview URL for Preview. The public Supabase URL and anon/publishable key are already expected to be configured for Preview.
5. Redeploy the V10 Preview after the code is approved and pushed.

Security notes:
- The browser and server use only the public anon/publishable key.
- Never expose SUPABASE_SERVICE_ROLE_KEY or SUPABASE_SECRET_KEY in client code.
- Membership plan and subscription status are read-only to members. Later, a verified Stripe webhook using a server-only secret will assign paid entitlements.
- Do not manually mark a profile active for testing on a live environment.

# Harborline Cards — free-host migration (Render Free), prep 2026-12-14

Personal Vercel team `atim` is paused until 13 Jan 2027; no paid plan.
Heaven Reptiles takes the single Netlify Free slot (revenue evidence:
$199 order pending); Harborline (no confirmed sales yet) goes to
Render Free: Next 15.5 as a Node web service, Frankfurt region.
Trade-offs accepted: sleeps after 15 min idle (first visitor waits
~1 min), 5 GB bandwidth/month, 750 instance-hours/month, 500 build
minutes/month. Daily blog push = one Render build/day (fine within
500 min if builds stay under ~15 min; watch the meter).
Fallbacks: Northflank Sandbox (always-on, 2 services) ONLY if a card
for verification is acceptable and billing alerts are set — usage past
the sandbox allowance is pay-as-you-go, so it is not the no-paid default.
Netlify config is in netlify.toml as a second fallback.

## Env vars to set in Render (names only — values via secure flow)
SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (Supabase dashboard ->
Project Settings -> API; service-role key can also be read from the
paused Vercel project's env if the dashboard is accessible),
ADMIN_TOKEN (regenerable: any long random string; admin login token),
RESEND_API_KEY (regenerable in Resend), EMAIL_FROM, SELLER_EMAIL,
SITE_URL=https://tradingcardstore.shop,
VERCEL_DEPLOY_HOOK_URL = Render deploy hook URL (created after service).
Build note: prebuild pulls catalog/blog from Supabase; without the two
SUPABASE_* vars the build keeps the committed catalog (stale, not broken).
@vercel/analytics is inert off Vercel. middleware.ts China block reads
x-vercel-ip-country (absent on Render): geo-block off until rewritten.

## DNS (zone currently in paused Vercel DNS; edit there if accessible,
## otherwise move nameservers at registrar to a free DNS host and
## recreate ALL records below)
Change only: www CNAME -> <service>.onrender.com,
apex ALIAS/ANAME/flattened CNAME -> <service>.onrender.com, or if the
DNS host has no ALIAS: apex A -> 216.24.57.1 (confirm in Render
dashboard). Delete apex/www AAAA records.
Preserve untouched: MX 10 mx.zoho.com / 20 mx2.zoho.com / 50 mx3.zoho.com,
TXT SPF + zoho-verification + google-site-verification,
_dmarc TXT, zmail._domainkey TXT (Zoho DKIM).
Render Hobby workspace includes 2 custom domains: apex+www for this
store fits; a second store on the same workspace would not.

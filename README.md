# kestro-ai

The kestro.co.nz website and job-capture Worker. One Cloudflare Worker (`src/worker.js`) serves the
pages, takes the website form, and receives the Vapi and Twilio webhooks. Static files (the `/try`
page, audio clips, share image) are in `public/`.

## Run it locally

```bash
npm install
npx wrangler dev
```

Opens on http://localhost:8787. Texts and emails will not send locally unless you put test values
in a `.dev.vars` file (git ignores it). Never commit real secrets.

## Deploy checklist

Nothing in this branch has been deployed. Do these, in this order, when you decide to deploy.

### 1. Secrets (Cloudflare: Workers > kestro-ai > Settings > Variables and Secrets, or `wrangler secret put`)

| Secret | New? | What it does | If missing |
|---|---|---|---|
| `JOB_TOKEN` | **New, required** | The secret part of the webhook URLs Vapi and Twilio call (`/api/job/<token>`, `/api/sms/<token>`, `/api/demo/<token>`, `/api/vapi/<token>`). At least 16 characters. | Every webhook is refused with 403: no job texts. |
| `TWILIO_AUTH_TOKEN` | Already set (used to send texts) | Now also used to check the `X-Twilio-Signature` on inbound texts to `/api/sms/<token>`. | Inbound texts refused; outbound texts fail. |
| `TWILIO_ACCOUNT_SID`, `TWILIO_FROM_NUMBER`, `OWNER_PHONE_NUMBER` | Already set | Unchanged. | |
| `ALERT_EMAIL_TO` | Already set (optional) | Email copy of leads and failed job texts. | Email backup skipped. |

`JOB_TOKEN` must be a **new** value. The old one was hard-coded in this repo's history
(commit 5409212 and later), so treat it as public.

```bash
# makes a random 32-character token; paste it when wrangler asks
openssl rand -base64 24 | tr -d '/+=' | cut -c1-32
npx wrangler secret put JOB_TOKEN
```

### 2. Update the webhook URLs to the new token (same moment you deploy)

- **Vapi**: every assistant's / phone number's Server URL that points at `kestro.co.nz/api/job/...`,
  `/api/demo/...` or `/api/vapi/...`.
- **Twilio**: the "A message comes in" webhook on the sending number, `kestro.co.nz/api/sms/...`.
  The URL in Twilio must match exactly (https, no trailing slash) or the signature check fails.

Order that avoids downtime: set the secret, deploy, then change the URLs in Vapi and Twilio straight
away. Between deploy and the URL change, webhooks using the old token are refused.

### 3. Optional: a KV namespace for the rate limits (free tier is enough)

Without it, the limits (5 website requests per visitor per 10 minutes; 3 demo-line texts per caller
number per day) use Cloudflare's edge cache, which counts per data centre and is best-effort. With
it, the count is shared everywhere.

```bash
npx wrangler kv namespace create LIMITS
```

Then add the id it prints to `wrangler.jsonc` (the commented `kv_namespaces` block) and deploy.
The code checks for the binding and falls back to the cache if it is not there.

### 4. After deploying, check

- `https://kestro.co.nz/`, `/try`, `/blog`, `/privacy`, `/terms` load.
- Submit the form once with your own mobile: you get the text.
- Ring the demo line once: the job text arrives.
- Reply `W` to a job text: it is recorded (proves the Twilio signature check passes).
- Next morning: the 7am health check stays quiet (it now also texts if `JOB_TOKEN` is missing).

## Rollback

`git checkout live-2026-12-15 && npx wrangler deploy` puts back exactly what was live on
15 December 2026. Cloudflare also keeps previous versions under Workers > kestro-ai > Deployments.
Note: that old version only accepts the old, hard-coded token, so after a rollback the Vapi and
Twilio webhook URLs must be pointed back at the old token too.

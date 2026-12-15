# Test report: branch `phase1-fixes` (15 Dec 2026)

Tested locally only, with `npx wrangler dev` (wrangler 4.122.0) on macOS. **Nothing was deployed.**
No real texts, emails or calls were made: there were no Twilio credentials locally, so every send
path failed by design and the fallback was checked instead.

Local run command (the extra flags make the Worker see `localhost` instead of kestro.co.nz, so it
doesn't redirect to https):

```bash
npx wrangler dev --local-upstream localhost:8787 --upstream-protocol http
```

## Confirmed working (tested locally)

| Area | Test | Result |
|---|---|---|
| Pages | `/`, `/try`, `/blog`, 3 blog posts, `/privacy`, `/terms`, `/robots.txt`, `/sitemap.xml`, `/og.png`, both audio clips | 200 |
| Pages | Unknown path `/nope` | 404 page |
| Audio | `Range: bytes=0-99` on a clip | 206 Partial Content |
| Links | Every internal link and `#anchor` on all 9 pages (script) | All resolve |
| Tel links | Only two tel targets on the site | `tel:+6498737227` (demo line, shown as 09 873 7227) and `tel:+64273474600` (contact) |
| Copy | Home page no longer contains: 62%, 80%, 2016, Unlimited, "put you through", "pays for itself", "Three spots", "three founding" | Absent |
| Forms | Number of forms | Home 1, /try 0 (links to /#start) |
| Landmarks | `<main>` and one `<h1>` on every page | Yes, all 9 pages |
| Headings | /try heading order | h1, then h2 x4, no skips |
| Labels | Every slider and form field has a `<label for>` | Yes (9 of 9) |
| Contrast | Script check of every text element against its background (WCAG AA: 4.5, or 3 for large) on home and /try | Home: 0 failures. /try: 1 failure ("Full terms" link), fixed and recolour verified in CSS |
| Console | Browser console errors on home and /try | None, other than the expected 502 from the form test below |
| Lead form | No Origin and no Referer | 403 |
| Lead form | Origin `https://evil.example`, and lookalike `https://kestro.co.nz.evil.example` | 403 both |
| Lead form | Honeypot `website` filled | 200 `{ok:true}`, nothing sent |
| Lead form | Missing name / URL as name / 100-char name / phone `12345` / trade `builder` / network `vodafone` | 400 with a specific error each |
| Lead form | Malformed JSON, JSON array, 5 KB body | 400, 400, 413 |
| Lead form | Valid JSON, valid via Referer only, valid no-JavaScript form post | Accepted, then 502 because Twilio isn't configured locally |
| Lead form | Fallback when the text fails: JSON | `{"error":"delivery failed"}` (no internal detail leaked) |
| Lead form | Fallback when the text fails: no-JS page | "That didn't send ... Please ring me on 027 347 4600" |
| Lead form | Fallback when the text fails: in the browser | Message shown: "That didn't send. Please ring me on 027 347 4600 — I answer it myself." |
| Lead form | Empty submit in the browser | "Please put your name in." (no request sent) |
| Rate limit | 7 valid posts from one IP | 5 accepted, 6th and 7th 429. A different IP still accepted. Note: invalid attempts count too. |
| Webhook token | `/api/job`, `/api/demo`, `/api/vapi`, `/api/sms` with wrong token | 403 all |
| Webhook token | Same with the right token (a test value in a temporary `.dev.vars`, deleted after) | 200 / accepted |
| Webhook token | The old hard-coded token | 403 |
| Twilio signature | `/api/sms/<token>` with no signature / signature made with the wrong key / valid signature but body changed | 403 all |
| Twilio signature | Valid signature | 200, TwiML reply ("logged as won") |
| Demo cap | 5 demo-line jobs from one caller number | Jobs 1–3 routed to the caller; 4–5 routed to Jaxon's number with a "DEMO CAP" note |
| Calculator | Defaults 5 calls, $500, 50%, 30% | $1,650/month, $19,800/year; verdict "One extra $500 job a month covers Growth." |
| Layout | 1280px: hero, demo, calculator, pricing (2 cards), founding offer, form | Looked right (screenshots) |
| Layout | 375px: hero, demo, pricing, founding offer, form, /try | Looked right; no horizontal scroll (scrollWidth 375). Sticky call bar shows at the bottom. Found and fixed: demo button text wrapped badly at 375px, now stacks "Ring the demo line / 09 873 7227". |

## Partially working

| Area | What's missing |
|---|---|
| Rate limits without the KV binding | Uses Cloudflare's edge cache, which counts per data centre. Fine for one Auckland visitor, but not a hard global limit. Create the `LIMITS` KV namespace (README, step 3) to make it global. Tested only in the local simulator. |
| Contrast | Checked with my own script, not Lighthouse. Lighthouse wasn't installed and I didn't install it. |

## Not tested

- Anything on the live site, real phones or real carriers. Nothing was deployed.
- Real Twilio delivery (lead text, job texts, thank-you texts), real email backup.
- The Twilio signature check against Twilio's real requests. It follows Twilio's published method
  and passed with requests I signed myself. **The URL set in Twilio must exactly match the Worker URL**
  or every inbound text is refused. Test once after deploy by replying W to a job text.
- Vapi calls through the demo line (09 873 7227) and the end-of-call report path.
- Safari / iOS and Android hardware. Only Chromium emulation at 375px and 1280px.
- The KV-backed limiter path (`env.LIMITS`): the code is there, but the binding doesn't exist yet.
- Keyboard-only walkthrough and screen reader.

## Broken

- Nothing found broken in what was tested.

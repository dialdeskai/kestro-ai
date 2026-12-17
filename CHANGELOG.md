# Changelog

## Unreleased: branch `phase1-fixes` (15–16 Dec 2026, not deployed)

Rollback point: tag `live-2026-12-15` is exactly what was live on kestro.co.nz on 15 Dec 2026
(the live /try page was checked byte-for-byte against it).

### Mobile tap targets (17 Dec 2026)
- Checked every page at 375px: no sideways scrolling anywhere; nav strip, calculator, FAQ, audio clips and lead form all work.
- Made small touch targets bigger: FAQ questions (44px rows), calculator sliders (36px touch area, bigger thumb), contact links, footer links, /try footer links, blog "All posts" link.

### New pricing (17 Dec 2026, approved by Jaxon)
- Plans: Solo $129 (60 answered calls), Busy $199 (150), Crew $299 (300, up to 3 numbers);
  founding $99 for 60 calls, locked in. Three cards again (grid back to 3 columns). Schema price
  range $99–$299.
- No setup fee anywhere (the $149 block, founding box, /try and Terms paragraph removed).
- Free trial: 14 days or the first 20 answered calls, whichever is later. Every "free week" is now
  "free trial" (nav, buttons, form, lead text and email subject) or "two weeks free" (blog).
- Over the limit: $1 a call, never more than the next plan up; texts at 80% and 100%. Guarantee:
  no real job in the first 30 days of paid service, first paid month free. Both on the pricing
  section, FAQ "What does it cost me" and Terms.
- Terms: trial, new Guarantee section, Call allowances rewritten (15-second rule, $1 extras, Crew
  fair use), founding paragraph says 60 calls and a $199 monthly cap.
- Calculator verdict now compares against Solo ($129). Growth's "Written transcript of every
  call" and "Priority support" are not on the new cards.

### Copy fixes (16 Dec 2026)
- Turning the divert off: "one short code" was wrong on Spark once the busy divert is set (Spark
  cancels each divert separately; One NZ's `##002#` clears them all). Now "a short code ... (one code
  on One NZ, one per divert on Spark)" in How it works step 1, the "On when you want it" card, the
  voicemail and "answer everything myself" FAQs, and the /try list.
- Transcripts: "deleted after 90 days" / "for 90 days" changed to "up to 90 days" (FAQ "Are calls
  recorded?" and the Legal summary), matching the privacy page.
- New FAQ "What about my mates and family ringing?" (personal-callers list, PERSONAL text, still
  counts towards monthly calls). The FAQ structured data picks it up automatically.
- Plan limits (`#which-plan`): added "That includes calls from friends and family."

### Carried over (commit 50ca50e)
Edits that were sitting uncommitted on top of the live snapshot, from an earlier session. They
were never deployed. Included: honeypot and Origin check on the lead form, daily caps on demo texts,
Twilio signature check on `/api/sms`, constant-time token comparison, contrast fixes, `<main>`
landmarks, demo-line copy, iPhone audio byte ranges, FAQ structured data, privacy page updates
for the demo line and Cloudflare Web Analytics.

### Security
- Hard-coded `JOB_TOKEN` removed. Webhooks now need the `JOB_TOKEN` secret and refuse everything
  if it is missing. Same URL shapes (`/api/job|demo|vapi|sms/<token>`).
- `/api/sms`: `X-Twilio-Signature` checked with `TWILIO_AUTH_TOKEN`; 403 on mismatch.
- `/api/lead`: Origin or Referer must be kestro.co.nz (localhost only when running locally);
  4 KB body cap; 5 submissions per IP per 10 minutes; server-side checks on name, NZ phone number,
  trade and network; error replies no longer include internal error text.
- Demo line: no more than 3 texts per caller number per day; over that, the job goes to Jaxon.
- Rate-limit counters use a `LIMITS` KV namespace if bound, otherwise Cloudflare's edge cache.
- Daily health check now texts if `JOB_TOKEN` or `TWILIO_AUTH_TOKEN` is missing.
- Removed stale `src/worker.js.bak` from the repo (still in git history).
- README with a deploy checklist.

### Website: home page
- Primary CTA everywhere: "Ring the demo line" (tel:+6498737227, shows 09 873 7227).
  Secondary: "Start my free week" to the one form. Desktop and mobile nav have the same links.
- Sticky "Ring the demo line" bar at the bottom on mobile only (home, /try, blog, legal pages).
- Hero subhead: "For Auckland plumbers, gasfitters and sparkies. When you can't pick up, Kestro
  answers, gets the name, address and job, and texts it to you."
- Stats block (62% / 80% / "1st") and the 2016 study references removed.
- Calculator: the fixed 62% replaced by a slider "Share you'd lose to someone else" (default 30%),
  labelled as the visitor's own estimate. Verdict now "One extra $500 job a month covers Growth."
  Moved below the demo section.
- Section order: hero, how it works, demo, calculator, features, setup, networks, pricing,
  founding offer, form, FAQ, contact, legal.
- Pricing: Unlimited card and the plan-fit table removed. Added "Sole traders: Starter. Crews with
  a busy phone: Growth." and "More than one number or location? Talk to me." Setup box uses the
  Terms' sentence: "The $149 setup fee is waived if you continue onto a paid plan at the end of your
  trial." Prices $197 / $297, "no GST to add".
- Founding offer: 10 spots for Auckland plumbers, gasfitters, electricians and appliance repairers;
  $99/month Starter locked; in return for a short case study and two feedback calls.
  "Spots left: 10" (hard-coded, with a comment saying where to edit it).
- Every sample business, job and address labelled "Example, fictional business" (or addresses).
- "Answers diverted calls 24/7" replaces the old feature heading. Busy divert added to How it works
  step 1 and the setup section. "I'll set it up with you on a 15-minute call."
- One lead form: name, mobile, trade (plumber, gasfitter, electrician, appliance repair, other),
  network (Spark, One NZ, 2degrees, other), button "Start my free week". Visible labels. If the text
  to Jaxon fails, the visitor is told to ring 027 347 4600.
- 027 347 4600 now only in the contact section, footer and error fallbacks.
- Placeholder comment for the founder photo (not added; Jaxon to supply).
- JSON-LD price range $197–$297; meta description updated.

### Website: /try
- Demo line as the primary CTA (top and middle), mobile call bar, new subhead.
- Second form removed; "Start my free week" links to the form on the home page.
- Founding offer updated to 10 spots, four trades, case study and feedback calls.
- Sample text labelled "Example, fictional business". Link contrast fixed.

### Blog and legal pages
- Blog nav matches the home nav; CTA "Ring the demo line".
- Terms: Unlimited plan removed (call allowance line and fair-use paragraph); founding customers
  "three" to "ten". No other legal text changed.

## 2026-12-17 — Vapi demo assistant v24 (applied in Vapi, pricing approved by Jaxon)
- Assistant 946c4b95 published as v24 ("New pricing: Solo/Busy/Crew, two weeks free, no setup fee"); every call goes to it.
- Only the "- Price:" line changed: founding $99 for 60 calls (said first), two weeks free, Solo $129/60, Busy $199/150, Crew $299/300, $1 a call over (never more than the next plan), no setup fee, no contract, first month free if no real job. Vapi's publish diff showed only the system prompt.
- vapi/production-assistant-prompt.proposed.md matches v24; vapi/production-assistant-prompt.md (v21 reference) got the same Price line.
- Rollback: Vapi dashboard > assistant > version history > Restore v23, or route 100% of traffic to v23.

## 2026-12-16 — Vapi demo assistant v23 (applied in Vapi)
- Assistant 946c4b95 "Kestro Electrical (DEMO)" published as v23 ("Mobile-only text promise, demo line wording, up to 90 days"). Every call goes to it (no traffic split).
- Text promise now "if you're on a mobile" (job-path line, example call, sales-lead success line): landlines, hidden numbers and a 4th demo text in a day go to Jaxon instead.
- Opening line and First message: "This is a demo line: pretend you're ringing a tradie, or ask me about Kestro." replaces "This is a demo line, so the business is made up."
- Recording line: "A written transcript is kept for up to ninety days" (was "for ninety days").
- Prompt and First message match vapi/production-assistant-prompt.proposed.md. Vapi's publish diff showed only those two fields changed.
- Phone number label was already "Kestro Electrical (DEMO)", so the planned rename to "Kestro demo line" was skipped.
- Rollback: Vapi dashboard > assistant > version history > Restore v22 (makes a new version with v22's config), or route 100% of traffic to v22.

## 2026-12-15 — Vapi demo assistant v22 (applied in Vapi, approved by Jaxon)
- Assistant 946c4b95 "Kestro Electrical (DEMO)" published as v22 ("111 rule, demo disclosure, current pricing"), 100% traffic.
- System prompt replaced with vapi/production-assistant-prompt.proposed.md (prompt part only); first message now includes "This is a demo line, so the business is made up."; max duration 300 -> 420 s.
- Unchanged: model, voice, transcriber, tool, server URLs, phone numbers.
- Rollback: Vapi dashboard > assistant > Traffic, route 100% to v21 (or paste vapi/production-assistant-prompt.md back and set max duration 300).

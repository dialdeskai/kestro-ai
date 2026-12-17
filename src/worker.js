/* =============================================================
   KESTRO AI - website + demo-request handler
   Serves kestro.co.nz and texts you every lead from the form.

   To change the site: edit the HTML inside the backticks below.
   To make the form work: add these secrets in
   Settings > Variables and Secrets (same values as the
   kestro-receptionist worker):
     TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN,
     TWILIO_FROM_NUMBER, OWNER_PHONE_NUMBER
   Until those exist the form still accepts submissions and
   logs them - it just cannot text you.
   ============================================================= */

const HTML = `<!DOCTYPE html>
<html lang="en-NZ">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Kestro AI — AI Phone Receptionist for New Zealand Trades</title>
<meta name="description" content="For Auckland plumbers, gasfitters and sparkies. When you can't pick up, Kestro answers, gets the name, address and job, and texts it to you.">
<meta name="theme-color" content="#0a1119">
<meta property="og:title" content="Kestro AI — AI Phone Receptionist for NZ Trades">
<meta property="og:description" content="Kestro answers the calls you miss and texts you the job — name, address and what's gone wrong. You keep your number.">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_NZ">
<meta property="og:url" content="https://kestro.co.nz/">
<meta property="og:site_name" content="Kestro AI">
<meta property="og:image" content="https://kestro.co.nz/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Kestro AI - an AI phone receptionist for New Zealand plumbers and electricians">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"ProfessionalService","name":"Kestro AI","url":"https://kestro.co.nz/","description":"AI phone receptionist for New Zealand plumbers, electricians and gasfitters.","telephone":"+64273474600","email":"hello@kestro.co.nz","image":"https://kestro.co.nz/og.png","founder":{"@type":"Person","name":"Jaxon Humphrey"},"address":{"@type":"PostalAddress","addressLocality":"Auckland","addressCountry":"NZ"},"areaServed":{"@type":"City","name":"Auckland"},"priceRange":"$99–$299 NZD/month"}</script>
<link rel="canonical" href="https://kestro.co.nz/">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='%230e7c68'/><text x='50' y='72' font-size='62' font-family='system-ui,sans-serif' font-weight='800' fill='white' text-anchor='middle'>K</text></svg>">
<style>
  :root{
    --ink:#0a1119; --ink-2:#16202c;
    --body:#465a6e; --body-2:#5b6e82;
    --line:#e2e8ee; --line-dark:#22303f;
    --bg:#ffffff; --bg-alt:#f6f9fb;
    --brand:#0e7c68; --brand-dark:#0a5d4e; --brand-soft:#e6f4f0; --brand-glow:#3ddcb6;
    --warn:#b4531a; --warn-soft:#fdf1e7;
    --r:16px; --max:1120px;
  }
  *{box-sizing:border-box;margin:0;padding:0}
  html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
  body{
    font:16px/1.65 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Inter,Helvetica,Arial,sans-serif;
    color:var(--ink);background:var(--bg);-webkit-font-smoothing:antialiased;overflow-x:hidden;
  }
  .wrap{max-width:var(--max);margin:0 auto;padding:0 24px}
  a{color:var(--brand);text-decoration:none}
  h1,h2,h3{letter-spacing:-.02em;line-height:1.12}
  ::selection{background:var(--brand);color:#fff}

  /* ---------- buttons ---------- */
  .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:var(--brand);color:#fff !important;
       padding:14px 26px;border-radius:999px;font-weight:650;font-size:15.5px;border:0;cursor:pointer;
       transition:transform .15s ease,background .15s ease,box-shadow .15s ease;box-shadow:0 6px 20px rgba(14,124,104,.22)}
  .btn:hover{background:var(--brand-dark);transform:translateY(-1px);box-shadow:0 10px 26px rgba(14,124,104,.3)}
  .btn-ghost{background:transparent;color:#fff !important;border:1.5px solid rgba(255,255,255,.32);box-shadow:none}
  .btn-ghost:hover{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.5)}
  .btn-line{background:transparent;color:var(--brand) !important;border:1.5px solid var(--brand);box-shadow:none}
  .btn-line:hover{background:var(--brand-soft)}

  /* ---------- header ---------- */
  header{position:sticky;top:0;z-index:100;background:rgba(10,17,25,.86);backdrop-filter:blur(14px);
         border-bottom:1px solid rgba(255,255,255,.08)}
  .nav{display:flex;align-items:center;justify-content:space-between;height:68px}
  .logo{font-weight:800;font-size:20.5px;letter-spacing:-.03em;color:#fff}
  .logo i{color:var(--brand-glow);font-style:normal}
  .nav ul{display:flex;gap:28px;list-style:none;align-items:center}
  .nav ul a{color:#a9bccd;font-size:15px;font-weight:500}
  .nav ul a:hover{color:#fff}
  .nav .btn{padding:11px 20px;font-size:14.5px}
  @media(max-width:840px){.nav ul li:not(.cta){display:none}}

  /* Honest limits, sitting with the claim rather than buried in the terms. */
  .lim{margin-top:10px;font-size:13.5px;line-height:1.55;color:var(--body-2)}
  .planpick{margin-top:22px;padding:24px 26px;border:1px solid var(--line);border-radius:var(--r);background:var(--bg)}
  .planpick h3{font-size:20px;margin-bottom:10px;color:var(--ink)}
  .planpick p{font-size:15.5px;line-height:1.6;color:var(--body);margin:10px 0}
  .planpick b{color:var(--ink)}
  @media(max-width:560px){.planpick{padding:18px 16px}}
  .spots{display:inline-block;margin-top:16px;font-weight:700;color:var(--ink);background:#fff;border:1px solid var(--line);
         border-radius:999px;padding:6px 16px;font-size:15px}
  .offer{margin:22px auto 0;max-width:62ch;text-align:left;padding:18px 20px;
         border:1px solid var(--line);border-radius:var(--r);background:var(--brand-soft)}
  .offer b{color:var(--ink)}
  .offer ul{margin:10px 0 0 18px;padding:0}
  .offer li{margin-bottom:8px;font-size:15px;line-height:1.6;color:var(--body)}

  /* Mobile section bar. The nav links vanish under 840px, so on a page this
     long a phone visitor had no way to reach pricing or the FAQ except by
     scrolling the lot. Horizontally scrolling strip under the header. */
  .mnav{display:none}
  @media(max-width:840px){
    .mnav{display:block;position:sticky;top:68px;z-index:48;
          background:var(--ink);border-top:1px solid var(--line-dark);
          border-bottom:1px solid var(--line-dark)}
    .mnav ul{display:flex;list-style:none;overflow-x:auto;
             -webkit-overflow-scrolling:touch;scrollbar-width:none}
    .mnav ul::-webkit-scrollbar{display:none}
    .mnav li{flex:0 0 auto}
    .mnav a{display:block;padding:12px 15px;font-size:14px;font-weight:600;
            color:#a9bccd;white-space:nowrap}
    .mnav a:active{color:#fff}
  }

  /* ---------- hero ---------- */
  .hero{position:relative;background:var(--ink);color:#fff;padding:100px 0 108px;overflow:hidden}
  .hero:before{content:"";position:absolute;width:820px;height:820px;right:-260px;top:-380px;border-radius:50%;
               background:radial-gradient(circle,rgba(14,124,104,.42) 0%,rgba(14,124,104,0) 68%)}
  .hero:after{content:"";position:absolute;width:560px;height:560px;left:-220px;bottom:-320px;border-radius:50%;
              background:radial-gradient(circle,rgba(61,220,182,.16) 0%,rgba(61,220,182,0) 70%)}
  .hero .wrap{position:relative;z-index:2}
  .pill{display:inline-flex;align-items:center;gap:9px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);
        color:#cfe3dc;font-weight:600;font-size:13px;padding:7px 16px;border-radius:999px;margin-bottom:26px}
  .dot{width:7px;height:7px;border-radius:50%;background:var(--brand-glow);box-shadow:0 0 0 0 rgba(61,220,182,.6);
       animation:pulse 2.4s infinite}
  @keyframes pulse{0%{box-shadow:0 0 0 0 rgba(61,220,182,.55)}70%{box-shadow:0 0 0 11px rgba(61,220,182,0)}100%{box-shadow:0 0 0 0 rgba(61,220,182,0)}}
  h1{font-size:clamp(38px,6vw,66px);font-weight:800;max-width:15ch}
  h1 em{font-style:normal;color:var(--brand-glow)}
  .lede{font-size:clamp(17px,2vw,20.5px);color:#a9bccd;margin-top:24px;max-width:54ch;line-height:1.6}
  .hero-cta{margin-top:38px;display:flex;gap:14px;flex-wrap:wrap}
  .microcopy{margin-top:20px;font-size:14px;color:#9fb3c6}

  /* ---------- generic section ---------- */
  section{padding:96px 0}
  .alt{background:var(--bg-alt);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
  .kicker{display:inline-block;color:var(--brand);font-weight:700;font-size:12.5px;letter-spacing:.14em;
          text-transform:uppercase;margin-bottom:16px}
  h2{font-size:clamp(28px,4.2vw,42px);font-weight:800;max-width:19ch}
  .sub{color:var(--body);margin-top:18px;max-width:62ch;font-size:17.5px}
  .center{text-align:center}
  .center h2,.center .sub{margin-left:auto;margin-right:auto}

  /* ---------- calculator ---------- */
  .calc{display:grid;grid-template-columns:1fr 1fr;gap:34px;margin-top:52px;align-items:stretch}
  @media(max-width:900px){.calc{grid-template-columns:1fr}}
  .calc-in{background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:34px}
  .field{margin-bottom:30px}
  .field:last-child{margin-bottom:0}
  .field label{display:flex;justify-content:space-between;align-items:baseline;font-weight:650;font-size:15.5px;margin-bottom:14px}
  .field .val{color:var(--brand);font-weight:800;font-size:19px}
  input[type=range]{width:100%;-webkit-appearance:none;appearance:none;height:36px;background:transparent;outline:0;touch-action:pan-y;margin:0}
  input[type=range]::-webkit-slider-runnable-track{height:6px;border-radius:99px;background:var(--line)}
  input[type=range]::-moz-range-track{height:6px;border-radius:99px;background:var(--line)}
  input[type=range]:focus-visible::-webkit-slider-thumb{outline:3px solid var(--brand-glow);outline-offset:2px}
  input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:28px;height:28px;margin-top:-11px;border-radius:50%;
    background:var(--brand);cursor:pointer;border:4px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.22)}
  input[type=range]::-moz-range-thumb{width:24px;height:24px;border-radius:50%;background:var(--brand);cursor:pointer;
    border:4px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.22)}
  .hint{font-size:13.5px;color:var(--body-2);margin-top:10px}
  .calc-out{background:var(--ink);color:#fff;border-radius:var(--r);padding:34px;display:flex;flex-direction:column;justify-content:center}
  .calc-out .lbl{color:#8fa4b8;font-size:14.5px;font-weight:600;letter-spacing:.02em}
  .bignum{font-size:clamp(44px,7vw,68px);font-weight:800;letter-spacing:-.04em;color:var(--brand-glow);line-height:1.05;margin:10px 0 4px}
  .peryear{color:#a9bccd;font-size:16px}
  .working{margin-top:28px;padding-top:24px;border-top:1px solid var(--line-dark);display:grid;gap:11px}
  .wrow{display:flex;justify-content:space-between;font-size:14.5px;color:#a9bccd;gap:14px}
  .wrow b{color:#fff;font-weight:650;white-space:nowrap}
  .verdict{margin-top:26px;background:rgba(61,220,182,.1);border:1px solid rgba(61,220,182,.28);
           border-radius:12px;padding:18px 20px;font-size:15px;color:#d6f5ec;line-height:1.55}
  .verdict b{color:#fff}

  /* ---------- sticky scroll story ---------- */
  .story{background:var(--ink);color:#fff;padding:0}
  .story .wrap{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:start}
  @media(max-width:960px){.story .wrap{grid-template-columns:1fr;gap:0}}
  .story-left{position:sticky;top:68px;height:100vh;display:flex;flex-direction:column;justify-content:center}
  @media(max-width:960px){.story-left{position:relative;height:auto;padding:60px 0 0}}
  .counter{font-size:13px;font-weight:700;letter-spacing:.16em;color:var(--brand-glow);margin-bottom:20px}
  .story-left h2{color:#fff;font-size:clamp(28px,3.8vw,40px)}
  .story-left p{color:#a9bccd;margin-top:20px;max-width:44ch;font-size:17px;line-height:1.65}
  .steps{padding:12vh 0}
  @media(max-width:960px){.steps{padding:0 0 60px}}
  .step{min-height:78vh;display:flex;align-items:center;opacity:.24;transition:opacity .45s ease}
  .step.on{opacity:1}
  @media(max-width:960px){.step{min-height:auto;opacity:1;margin-bottom:44px}}
  .panel{background:linear-gradient(160deg,#16202c 0%,#101a24 100%);border:1px solid var(--line-dark);
         border-radius:20px;padding:30px;width:100%;box-shadow:0 30px 70px rgba(0,0,0,.4)}
  .panel h3{font-size:19px;margin-bottom:8px}
  .panel .pd{color:#8fa4b8;font-size:15px;line-height:1.6}
  .mob-title{display:none}
  @media(max-width:960px){.mob-title{display:block;font-size:13px;font-weight:700;letter-spacing:.14em;
    color:var(--brand-glow);margin-bottom:12px}}

  /* phone/sms mock */
  .sms{background:#0c141d;border:1px solid var(--line-dark);border-radius:14px;padding:20px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;
       font-size:13.5px;line-height:1.7;color:#cfe3dc;white-space:pre-wrap}
  .sms .hd{color:#ff8f6b;font-weight:700}
  .sms .ok{color:var(--brand-glow)}
  .convo{display:grid;gap:12px}
  .bub{max-width:82%;padding:12px 16px;border-radius:16px;font-size:14.5px;line-height:1.55}
  .bub.them{background:#1d2937;color:#dbe7f1;border-bottom-left-radius:5px}
  .bub.us{background:var(--brand);color:#fff;margin-left:auto;border-bottom-right-radius:5px}
  .meta{font-size:12.5px;color:#9fb3c6;margin-bottom:2px}
  .ex{display:inline-block;font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;font-weight:700;
      color:#ffcf9e;border:1px solid rgba(255,207,158,.4);border-radius:6px;padding:2px 8px;margin:10px 0 0}

  /* ---------- feature grid ---------- */
  .grid{display:grid;gap:24px;margin-top:52px}
  .g3{grid-template-columns:repeat(3,1fr)}
  .g2{grid-template-columns:repeat(2,1fr)}
  @media(max-width:900px){.g3,.g2{grid-template-columns:1fr}}
  .card{background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:30px;transition:transform .18s ease,box-shadow .18s ease}
  .card:hover{transform:translateY(-3px);box-shadow:0 16px 40px rgba(10,17,25,.08)}
  .ic{width:44px;height:44px;border-radius:12px;background:var(--brand-soft);display:grid;place-items:center;margin-bottom:18px}
  .ic svg{width:22px;height:22px;stroke:var(--brand);fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
  .card h3{font-size:18.5px;margin-bottom:10px}
  .card p{color:var(--body);font-size:15.5px}
  .num{width:40px;height:40px;border-radius:12px;background:var(--brand);color:#fff;display:grid;place-items:center;
       font-weight:800;font-size:16px;margin-bottom:18px}

  /* ---------- pricing ---------- */
  .prices{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:52px;align-items:start}
  @media(max-width:960px){.prices{grid-template-columns:1fr}}
  .plan{background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:34px;position:relative}
  .plan.hot{border:2px solid var(--brand);box-shadow:0 24px 60px rgba(14,124,104,.14);transform:scale(1.02)}
  @media(max-width:960px){.plan.hot{transform:none}}
  .badge{position:absolute;top:-13px;left:50%;transform:translateX(-50%);background:var(--brand);color:#fff;
         font-size:11.5px;font-weight:800;letter-spacing:.1em;padding:6px 16px;border-radius:999px;white-space:nowrap}
  .plan h3{font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:var(--body-2);font-weight:800}
  .price{font-size:46px;font-weight:800;letter-spacing:-.04em;margin:16px 0 2px}
  .price small{font-size:16px;font-weight:600;color:var(--body-2);letter-spacing:0}
  .planfor{color:var(--body);font-size:15px;min-height:44px}
  .plan ul{list-style:none;margin:24px 0 0;display:grid;gap:12px}
  .plan li{font-size:15px;color:var(--body);padding-left:28px;position:relative;line-height:1.5}
  .plan li:before{content:"";position:absolute;left:2px;top:7px;width:12px;height:6px;
    border-left:2.5px solid var(--brand);border-bottom:2.5px solid var(--brand);transform:rotate(-45deg)}
  .plan .btn{margin-top:28px;width:100%}
  .setup{margin-top:34px;background:var(--warn-soft);border:1px solid #f0d9c4;border-radius:12px;padding:20px 24px;
         font-size:15px;color:#6b3a12;line-height:1.6}
  .setup b{color:var(--warn)}

  /* ---------- demo / lead form ---------- */
  .demo{background:var(--ink);color:#fff;border-radius:24px;padding:56px;position:relative;overflow:hidden}
  .demo:before{content:"";position:absolute;width:520px;height:520px;right:-200px;top:-240px;border-radius:50%;
               background:radial-gradient(circle,rgba(14,124,104,.4) 0%,rgba(14,124,104,0) 70%)}
  .demo .inner{position:relative;z-index:2;display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}
  @media(max-width:900px){.demo{padding:36px 26px}.demo .inner{grid-template-columns:1fr;gap:34px}}
  .demo h2{color:#fff}
  .demo .sub{color:#a9bccd}
  .clips{display:flex;flex-direction:column;gap:12px}
  .clipcard{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:14px 16px}
  .clipcard.lead{border-color:rgba(61,220,182,.45)}
  .cliptop{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:3px}
  .clipname{font-weight:650;font-size:15.5px;color:#fff}
  .clipvoice{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--brand-glow);font-weight:700;white-space:nowrap}
  .clipdesc{font-size:13.5px;color:#a9bccd;margin-bottom:10px;line-height:1.5}
  .clipcard audio{width:100%;height:34px;display:block}
  .clipcard .broke{display:none;font-size:12.5px;color:#ffb4a2;margin-top:6px}
  .clipcard.broken .broke{display:block}
  .clipnote{font-size:12.5px;color:#9fb3c6;margin-top:14px;line-height:1.5}
  form{display:grid;gap:14px}
  .frow{display:grid;grid-template-columns:1fr 1fr;gap:14px}
  @media(max-width:560px){.frow{grid-template-columns:1fr}}
  input[type=text],input[type=tel],input[type=email],select,textarea{
    width:100%;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);color:#fff;
    border-radius:11px;padding:14px 16px;font-size:16px;font-family:inherit;transition:border .15s}
  .sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
  input::placeholder,textarea::placeholder{color:#7d94a8}
  input:focus,select:focus,textarea:focus{outline:0;border-color:var(--brand-glow);background:rgba(255,255,255,.09)}
  select option{background:var(--ink);color:#fff}
  .formnote{font-size:13.5px;color:#9fb3c6;margin-top:4px}
  .msg{display:none;padding:15px 18px;border-radius:11px;font-size:15px;margin-top:6px;line-height:1.55}
  .msg.ok{display:block;background:rgba(61,220,182,.12);border:1px solid rgba(61,220,182,.32);color:#d6f5ec}
  .msg.bad{display:block;background:rgba(255,120,90,.12);border:1px solid rgba(255,120,90,.32);color:#ffd8cd}

  /* ---------- faq ---------- */
  details{border-bottom:1px solid var(--line);padding:15px 0}
  summary{font-weight:650;font-size:17.5px;cursor:pointer;list-style:none;display:flex;justify-content:space-between;
          align-items:center;gap:22px;min-height:44px}
  summary::-webkit-details-marker{display:none}
  summary:after{content:"";width:11px;height:11px;border-right:2.5px solid var(--brand);border-bottom:2.5px solid var(--brand);
                transform:rotate(45deg);flex:none;transition:transform .2s;margin-bottom:4px}
  details[open] summary:after{transform:rotate(-135deg);margin-bottom:0}
  details p{color:var(--body);margin-top:16px;max-width:74ch;font-size:16px}

  /* ---------- contact + legal ---------- */
  .contact-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:44px}
  @media(max-width:840px){.contact-grid{grid-template-columns:1fr}}
  .cc{background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:28px}
  .cc span{display:block;font-size:12.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--body-2);font-weight:700;margin-bottom:10px}
  .cc a,.cc p{font-size:17px;font-weight:650;color:var(--ink)}
  .cc a{display:inline-block;padding:12px 0;margin:-12px 0}
  .legal{font-size:14.5px;color:var(--body)}
  .legal h3{font-size:16.5px;color:var(--ink);margin:28px 0 8px}
  .legal p{margin-bottom:10px;max-width:80ch}
  .legal ul{margin:8px 0 14px 20px}
  .legal li{margin-bottom:6px}

  footer{background:var(--ink);color:#a9bccd;padding:52px 0;font-size:14.5px}
  label.fl{display:block;font-size:14px;font-weight:600;color:#cfdbe6;margin-bottom:6px}
  .fhint{font-size:13px;color:#9fb3c6;margin-top:6px}
  .startbox{max-width:620px;margin:40px auto 0;background:var(--ink);color:#fff;border-radius:24px;padding:40px}
  @media(max-width:560px){.startbox{padding:28px 20px}}
  .startbox .btn{width:100%;margin-top:6px}
  .btn-big{font-size:17px;padding:16px 28px}
  .btn .tn{font-weight:800;margin-left:4px;white-space:nowrap}
  @media(max-width:480px){.btn-big{width:100%;flex-direction:column;gap:0;line-height:1.3}.btn-big .tn{margin-left:0}}
  /* Mobile-only call bar, always in reach of a thumb. */
  .callbar{display:none}
  @media(max-width:840px){
    .callbar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:200;align-items:center;justify-content:center;gap:8px;
             background:var(--brand);color:#fff;font-weight:700;font-size:16.5px;padding:14px 16px calc(14px + env(safe-area-inset-bottom));
             box-shadow:0 -6px 20px rgba(0,0,0,.25)}
    .callbar:active{background:var(--brand-dark)}
    body{padding-bottom:64px}
    .nav .btn .tn{display:none}
  }
  .foot{display:flex;justify-content:space-between;gap:22px;flex-wrap:wrap;align-items:center}
  footer a{color:#a9bccd;display:inline-block;padding:10px 0}
  footer a:hover{color:#fff}

  .reveal{opacity:0;transform:translateY(22px);transition:opacity .6s ease,transform .6s ease}
  .reveal.on{opacity:1;transform:none}
  @media(prefers-reduced-motion:reduce){.reveal{opacity:1;transform:none}.step{opacity:1}}
</style>
</head>
<body>

<header>
  <div class="wrap nav">
    <a class="logo" href="#top">Kestro<i> AI</i></a>
    <ul>
      <li><a href="#how">How it works</a></li>
      <li><a href="#demo">Hear it</a></li>
      <li><a href="#pricing">Pricing</a></li>
      <li><a href="#faq">FAQ</a></li>
      <li><a href="#start">Free trial</a></li>
      <li><a href="/blog">Blog</a></li>
      <li class="cta"><a class="btn" href="tel:+6498737227">Ring the demo line<span class="tn">09 873 7227</span></a></li>
    </ul>
  </div>
  <nav class="mnav" aria-label="Sections">
    <ul>
      <li><a href="#how">How it works</a></li>
      <li><a href="#demo">Hear it</a></li>
      <li><a href="#pricing">Pricing</a></li>
      <li><a href="#faq">FAQ</a></li>
      <li><a href="#start">Free trial</a></li>
      <li><a href="/blog">Blog</a></li>
    </ul>
  </nav>
</header>

<main>
<!-- HERO -->
<div class="hero" id="top">
  <div class="wrap">
    <span class="pill"><span class="dot"></span> Auckland · built for New Zealand trades</span>
    <h1>The calls you miss are the jobs you <em>lose</em>.</h1>
    <p class="lede">
      For Auckland plumbers, gasfitters and sparkies. When you can't pick up, Kestro answers,
      gets the name, address and job, and texts it to you.
    </p>
    <div class="hero-cta">
      <a class="btn btn-big" href="tel:+6498737227">Ring the demo line<span class="tn">09 873 7227</span></a>
      <a class="btn btn-ghost btn-big" href="#start">Start my free trial</a>
    </div>
    <p class="microcopy">Ring it from your mobile and tell it a job, like a customer would. The job text lands on your phone about a minute later.</p>
  </div>
</div>

<!-- STICKY STORY -->
<div class="story" id="how">
  <div class="wrap">
    <div class="story-left">
      <div class="counter" id="counter">01 / 04</div>
      <h2 id="storyTitle">Your phone rings first. Every time.</h2>
      <p id="storyBody">
        Nothing about your number changes. Customers ring the same number that's on your van
        and your invoices. Kestro only picks up the calls you didn't.
      </p>
    </div>

    <div class="steps">
      <div class="step" data-i="0">
        <div class="panel">
          <div class="mob-title">01 / 04</div>
          <h3>Your number, unchanged</h3>
          <p class="pd">One short code on your handset sends calls you don't answer through to Kestro after your phone has rung for a while. A second (the busy divert) covers calls that come in while you're already on the phone. A short code turns it off whenever you want (one code on One NZ, one per divert on Spark).</p>
          <div style="margin-top:22px" class="sms">Incoming · <span class="ok">+64 21 ••• ••••</span>
Ringing your mobile... 1, 2, 3, 4
<span style="color:#9fb3c6">No answer — passing to Kestro</span></div>
        </div>
      </div>

      <div class="step" data-i="1">
        <div class="panel">
          <div class="mob-title">02 / 04</div>
          <h3>It has an actual conversation</h3>
          <p class="pd">A calm, clear voice. It asks what's happened, gets the full address, and works out how urgent it is.</p>
          <p class="ex">Example, fictional business</p>
          <div style="margin-top:22px" class="convo">
            <div>
              <div class="meta">Kestro</div>
              <div class="bub us">Hi there, you've reached Rapid Flow Plumbing — I'm their AI assistant, and this call is transcribed. What can I help you with?</div>
            </div>
            <div>
              <div class="meta">Caller</div>
              <div class="bub them">Yeah, hot water cylinder's burst, there's water everywhere.</div>
            </div>
            <div>
              <div class="meta">Kestro</div>
              <div class="bub us">Oh no, that sounds like a mess. Can I grab your name and the full address?</div>
            </div>
          </div>
        </div>
      </div>

      <div class="step" data-i="2">
        <div class="panel">
          <div class="mob-title">03 / 04</div>
          <h3>It reads the address back</h3>
          <p class="pd">Addresses get misheard. Kestro reads the address back to the caller and asks them to confirm it. If it couldn't get a confirmation, your text says so before you drive anywhere.</p>
          <p class="ex">Example, fictional addresses</p>
          <div style="margin-top:22px" class="sms">12 Beach Road, Milford, Auckland
<span class="ok">✓ Read back and confirmed by the caller</span>

14 Kowhai Street, Mount Eden
<span class="hd">^ CHECK ADDRESS - not confirmed</span></div>
        </div>
      </div>

      <div class="step" data-i="3">
        <div class="panel">
          <div class="mob-title">04 / 04</div>
          <h3>The job lands in your pocket</h3>
          <p class="pd">About a minute after the caller hangs up, you get a text with everything you need to ring back and win it.</p>
          <p class="ex">Example, fictional business</p>
          <div style="margin-top:22px" class="sms"><span class="hd">URGENT - Rapid Flow Plumbing 7:42am Tue</span>

Sarah Thompson
+64211234567

Hot water cylinder burst, flooding the hallway

12 Beach Road, Milford, Auckland

Ring back: ASAP
Reply W/L/N - won/lost/not a job</div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- DEMO -->
<section id="demo">
  <div class="wrap">
    <div class="demo reveal">
      <div class="inner">
        <div>
          <span class="kicker" style="color:var(--brand-glow)">Hear it yourself</span>
          <h2>Ring it. Tell it a job.</h2>
          <p class="sub">
            Ring the demo line from your mobile and talk to it the way one of your customers would.
            It takes the details, reads the address back, and the job text lands on your phone about
            a minute later &mdash; the only text we send you from it. The demo business is fictional.
          </p>
          <p style="margin-top:24px"><a class="btn btn-big" href="tel:+6498737227">Ring the demo line<span class="tn">09 873 7227</span></a></p>
          <p class="sub" style="font-size:15.5px">
            Rather listen first? There are two short clips here too. If it doesn't sound like someone you'd
            want answering your phone, that's a fair reason not to bother.
          </p>
        </div>

        <div class="clips">
          <div class="clipcard" data-clip>
            <div class="cliptop">
              <span class="clipname">What is Kestro AI?</span>
              <span class="clipvoice">36 sec</span>
            </div>
            <p class="clipdesc">
              The assistant explaining what it does, what it captures, and what it refuses to do.
            </p>
            <audio controls preload="none" src="/audio/kestro-intro.mp3"></audio>
            <p class="broke">Clip won't play? Ring the demo line on 09 873 7227 instead.</p>
          </div>

          <div class="clipcard lead" data-clip>
            <div class="cliptop">
              <span class="clipname">Hear it live &mdash; a gas leak</span>
              <span class="clipvoice">22 sec</span>
            </div>
            <p class="clipdesc">
              It stops the conversation dead and sends the caller to 111. It doesn't try to be
              clever, and it doesn't take a booking.
            </p>
            <audio controls preload="none" src="/audio/kestro-live.mp3"></audio>
            <p class="broke">Clip won't play? Ring the demo line on 09 873 7227 instead.</p>
          </div>

          <p class="ex">Example, fictional business</p>
          <p class="clipnote">
            Northside Gasfitting isn't a real business and nothing here is a recording of a real
            customer call &mdash; it's the assistant handling the scenario. One of several
            voices; you pick which one answers your phone.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- CALCULATOR -->
<section id="cost">
  <div class="wrap">
    <div class="center reveal">
      <span class="kicker">The maths nobody does</span>
      <h2>Work out what your missed calls are actually worth</h2>
      <p class="sub">
        Move the sliders to match your week. The numbers are yours, not ours — we've just done
        the arithmetic you've been avoiding.
      </p>
    </div>

    <div class="calc reveal">
      <div class="calc-in">
        <div class="field">
          <label for="calls">Calls you miss in a week <span class="val" id="vCalls">5</span></label>
          <input type="range" id="calls" min="1" max="25" value="5">
          <p class="hint">On the tools, driving, or after 5pm. Most solo operators underestimate this.</p>
        </div>
        <div class="field">
          <label for="job">Your average job value <span class="val" id="vJob">$500</span></label>
          <input type="range" id="job" min="120" max="3000" step="20" value="500">
          <p class="hint">Callout plus labour and parts, on a typical job.</p>
        </div>
        <div class="field">
          <label for="gen">Genuine new-job enquiries <span class="val" id="vGen">50%</span></label>
          <input type="range" id="gen" min="10" max="100" step="5" value="50">
          <p class="hint">The rest are suppliers, existing customers and spam. We assume half by default.</p>
        </div>
        <div class="field">
          <label for="lostp">Share you'd lose to someone else <span class="val" id="vLostp">30%</span></label>
          <input type="range" id="lostp" min="0" max="100" step="5" value="30">
          <p class="hint">Your own estimate: of the genuine callers who get no answer, how many ring the next tradie. Nobody has good data on this, so set it to what you think.</p>
        </div>
      </div>

      <div class="calc-out">
        <div class="lbl">Work that could be going elsewhere, on your numbers</div>
        <div class="bignum" id="lostMonth">$1,650</div>
        <div class="peryear" id="lostYear">roughly $19,800 a year</div>

        <div class="working">
          <div class="wrow"><span>Missed calls a month</span><b id="wCalls">21.7</b></div>
          <div class="wrow"><span>Genuine job enquiries</span><b id="wGen">10.9</b></div>
          <div class="wrow"><span>Lost to someone else (your estimate: <span id="wLostp">30%</span>)</span><b id="wLost">3.3</b></div>
          <div class="wrow"><span>At your average job value</span><b id="wJob">$500</b></div>
        </div>

        <div class="verdict" id="verdict">
          One extra $500 job a month covers Solo ($129) nearly four times over.
        </div>
      </div>
    </div>
    <p class="hint" style="margin-top:22px;max-width:70ch">
      Every number here is your own estimate, and the working is shown. It's a way to size the
      problem, not a promise of what Kestro will earn you.
    </p>
  </div>
</section>

<!-- SAFETY + FEATURES -->
<section class="alt">
  <div class="wrap">
    <div class="center reveal">
      <span class="kicker">What's included</span>
      <h2>Everything a good receptionist does. None of the sick days.</h2>
      <p class="sub">Built for plumbers, gasfitters, electricians and appliance repairers &mdash; not adapted from a generic office assistant.</p>
    </div>

    <div class="grid g3 reveal">
      <div class="card">
        <div class="ic"><svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg></div>
        <h3>Answers diverted calls 24/7</h3>
        <p>No hold music, no voicemail, no "leave a message after the tone". A real conversation, any time your divert is switched on.</p>
        <p class="lim">Not a guarantee. It answers calls your network forwards to it, when the phone and internet services it depends on are up.</p>
      </div>
      <div class="card">
        <div class="ic"><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>
        <h3>Texts you the job</h3>
        <p>Name, number, full address, what's wrong, how urgent. Formatted so you can read it at a glance and tap to call back.</p>
      </div>
      <div class="card">
        <div class="ic"><svg viewBox="0 0 24 24"><path d="M12 2 3 7v6c0 5 3.8 9.7 9 11 5.2-1.3 9-6 9-11V7z"/><path d="m9 12 2 2 4-4"/></svg></div>
        <h3>Built to stop, not to book</h3>
        <p>Gas, smoke, fire or live wiring and it is instructed to stop, tell the caller to hang up and dial 111, and not take a job.</p>
        <p class="lim">It is software and can misread a call. Kestro is not an emergency service &mdash; anyone in immediate danger should ring 111 themselves.</p>
      </div>
      <div class="card">
        <div class="ic"><svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></div>
        <h3>Reads the address back</h3>
        <p>The caller confirms it before they hang up. If they didn't, the text is marked CHECK ADDRESS so you know before you drive out.</p>
      </div>
      <div class="card">
        <div class="ic"><svg viewBox="0 0 24 24"><path d="M17 2v6M7 2v6"/><path d="M4 8h16v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/></svg></div>
        <h3>Flags who wants you</h3>
        <p>If a caller asks to speak to you, the text says WANTS TO SPEAK TO YOU at the top, so you know who to ring first.</p>
      </div>
      <div class="card">
        <div class="ic"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg></div>
        <h3>On when you want it</h3>
        <p>Short codes on your phone turn it on and off. Turning it off is one code on One NZ, or one per divert on Spark. How long your phone rings first depends on your network &mdash; <a href="/blog/call-forwarding-codes-nz">see the codes</a>.</p>
      </div>
    </div>
  </div>
</section>

<!-- SETUP -->
<section>
  <div class="wrap">
    <div class="center reveal">
      <span class="kicker">Setup</span>
      <h2>Running after one 15-minute call</h2>
      <p class="sub">No new hardware, no app for your customers, nothing to reprint. I'll set it up with you on a 15-minute call.</p>
    </div>
    <div class="grid g3 reveal">
      <div class="card">
        <div class="num">1</div>
        <h3>We build your greeting</h3>
        <p>Your business name, the work you do and don't take on, and your hours. We write it, you approve it.</p>
      </div>
      <div class="card">
        <div class="num">2</div>
        <h3>You dial two short codes</h3>
        <p>The no-answer divert sends calls you don't pick up to Kestro. The busy divert covers calls that come in while you're already on the phone &mdash; often where jobs get lost. I walk you through both on the call.</p>
      </div>
      <div class="card">
        <div class="num">3</div>
        <h3>You test it yourself</h3>
        <p>Ring your own number, let it go through, and read the text that arrives. Then get back to work.</p>
      </div>
    </div>
  </div>
</section>

<!-- TELCO -->
<section id="telco" style="padding-top:0">
  <div class="wrap">
    <div class="reveal" style="background:var(--bg-alt);border:1px solid var(--line);border-radius:var(--r);padding:34px 32px;text-align:center">
      <h3 style="font-size:22px;margin-bottom:10px">Works on most NZ pay-monthly plans &mdash; check yours first</h3>
      <p class="sub" style="max-width:64ch;margin:0 auto 18px">
        Conditional call forwarding is a standard network feature &mdash; not a workaround, and
        nothing to install. You dial a short code on your handset. Your number stays the same.
      </p>
      <p style="font-weight:650;letter-spacing:.02em;color:var(--ink);font-size:17px">
        Spark &nbsp;·&nbsp; One NZ &nbsp;·&nbsp; 2degrees
      </p>
      <p class="hint" style="margin-top:8px">
        Not every plan includes it. One NZ doesn't offer call divert on prepay. 2degrees sets it up
        through your phone's call settings. On Spark you can choose how long your phone rings first,
        but not from an iPhone. Resellers like Skinny set their own rules, especially on prepay.
        And the busy divert is a separate code from the no-answer one.
        <a href="/blog/call-forwarding-codes-nz">Check your network's codes</a> &mdash; I'll check
        your plan with you before you start.
      </p>
    </div>
  </div>
</section>

<!-- PRICING -->
<section class="alt" id="pricing">
  <div class="wrap">
    <div class="center reveal">
      <span class="kicker">Pricing</span>
      <h2>Priced against one job, not one hour</h2>
      <p class="sub">Two weeks free to start. Month to month after that, no contract, no exit fee. No setup fee.</p>
    </div>

    <div class="prices reveal">
      <div class="plan">
        <h3>Solo</h3>
        <div class="price">$129<small> /month</small></div>
        <p class="planfor">For sole traders on the tools all day.</p>
        <ul>
          <li>Up to 60 answered calls a month (about 14 a week)</li>
          <li>Job details texted to you instantly</li>
          <li>Name, address, issue and urgency captured</li>
          <li>Emergency callers told to ring 111</li>
          <li>Custom greeting in your business name</li>
          <li>Email support</li>
        </ul>
        <a class="btn btn-line" href="#start">Start my free trial</a>
      </div>

      <div class="plan hot">
        <span class="badge">BEST FOR BUSY PHONES</span>
        <h3>Busy</h3>
        <div class="price">$199<small> /month</small></div>
        <p class="planfor">For busy sole traders and 2-person teams.</p>
        <ul>
          <li>Everything in Solo</li>
          <li>Up to 150 answered calls a month (about 35 a week)</li>
        </ul>
        <a class="btn" href="#start">Start my free trial</a>
      </div>

      <div class="plan">
        <h3>Crew</h3>
        <div class="price">$299<small> /month</small></div>
        <p class="planfor">For crews, or up to 3 numbers.</p>
        <ul>
          <li>Everything in Solo</li>
          <li>Up to 300 answered calls a month (about 70 a week)</li>
          <li>Up to 3 phone numbers</li>
        </ul>
        <a class="btn btn-line" href="#start">Start my free trial</a>
      </div>
    </div>

    <div class="setup reveal">
      <b>Over your limit? $1 a call, and never more than the next plan up.</b> We text you at 80% and 100%.
      <b>Guarantee:</b> if it doesn't catch at least one real job in your first 30 days of paid service,
      your first paid month is free.
      All prices in New Zealand dollars. Kestro is not registered for GST, so there's no GST to add.
      <a href="/terms">How the trial works</a>.
    </div>

    <div class="planpick reveal" id="which-plan">
      <p><b>Sole traders: Solo. Busy sole traders and 2-person teams: Busy. Crews: Crew.</b></p>
      <p>Only the calls Kestro answers count towards the limit &mdash; your own phone rings first.
        That includes calls from friends and family.
        A call counts when it lasts 15 seconds or more and isn't spam or a wrong number.</p>
      <p>More than three numbers or locations? <a href="#contact">Talk to me.</a></p>
    </div>
  </div>
</section>

<!-- PROOF -->
<section id="proof">
  <div class="wrap">
    <div class="reveal" style="max-width:66ch;margin:0 auto;text-align:center">
      <span class="kicker">Founding customers</span>
      <h2 style="font-size:clamp(24px,3.4vw,32px);margin-bottom:14px">No testimonials here yet. Here's why.</h2>
      <p class="sub">
        Kestro is new. I could fill this space with stock photos and invented quotes like half
        the AI answering services out there, and you'd have no way to check any of it.
      </p>
      <p class="sub" style="margin-top:14px">
        Instead: I'm taking on <b>ten founding customers</b> in exchange for a short case study and
        two feedback calls &mdash; and, if it actually works for them, a quote with their real name
        and trade on it.
      </p>
      <div class="offer">
        <b>The founding-customer deal, in full:</b>
        <ul>
          <li><b>$99 a month</b> instead of $129, for 60 answered calls a month: job details
              texted to you, name, address, issue and urgency captured, emergency callers told to
              ring 111, your own greeting, email support.</li>
          <li><b>Locked in.</b> You keep $99 for as long as you stay a customer, even once the
              normal price applies to everyone else.</li>
          <li><b>In return:</b> a short case study about how it went, and two feedback calls with me.</li>
          <li><b>Two weeks free</b> first. No setup fee.</li>
          <li><b>Ten spots</b>, for Auckland plumbers, gasfitters, electricians and appliance
              repairers. After ten, it's $129.</li>
          <li>Month to month. No contract, no exit fee. Not registered for GST, so no GST to add.</li>
        </ul>
      </div>
      <!-- Edit this number as founding spots are taken. -->
      <p><span class="spots">Spots left: 10</span></p>
      <p class="sub" style="margin-top:14px">
        If it doesn't work for your business, I want to hear that too, and I'll say so on this page.
      </p>
      <p style="margin-top:24px"><a class="btn" href="#start">Start my free trial</a></p>
    </div>
  </div>
</section>

<!-- START: the one lead form on the site -->
<section class="alt" id="start" style="scroll-margin-top:80px">
  <div class="wrap">
    <div class="center reveal">
      <span class="kicker">Free trial</span>
      <h2>Start my free trial</h2>
      <p class="sub">Leave your details and I'll ring you back, usually the same day.</p>
    </div>
    <div class="startbox reveal">
      <form id="leadForm" method="post" action="/api/lead" novalidate>
        <div class="frow">
          <div>
            <label class="fl" for="leadName">Your name</label>
            <input id="leadName" type="text" name="name" required autocomplete="name" maxlength="80">
          </div>
          <div>
            <label class="fl" for="leadPhone">Mobile number</label>
            <input id="leadPhone" type="tel" name="phone" required autocomplete="tel" inputmode="tel" maxlength="20" placeholder="021 123 4567">
          </div>
        </div>
        <div class="frow">
          <div>
            <label class="fl" for="leadTrade">Trade</label>
            <select id="leadTrade" name="trade" required>
              <option value="">Choose one</option>
              <option value="plumber">Plumber</option>
              <option value="gasfitter">Gasfitter</option>
              <option value="electrician">Electrician</option>
              <option value="appliance repair">Appliance repair</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label class="fl" for="leadNetwork">Phone network</label>
            <select id="leadNetwork" name="network" required aria-describedby="netHint">
              <option value="">Choose one</option>
              <option value="spark">Spark</option>
              <option value="one nz">One NZ</option>
              <option value="2degrees">2degrees</option>
              <option value="other">Other</option>
            </select>
            <p class="fhint" id="netHint">So I can check your plan supports call divert. One NZ prepay doesn't.</p>
          </div>
        </div>
        <input type="hidden" name="source" value="home">
        <div style="position:absolute;left:-9999px" aria-hidden="true"><label for="leadWebsite">Leave this empty</label><input id="leadWebsite" name="website" tabindex="-1" autocomplete="off"></div>
        <button class="btn btn-big" type="submit" id="leadBtn">Start my free trial</button>
        <p class="formnote">
          <b>What happens next:</b> nothing starts automatically and there's no card. I ring you,
          usually the same day, and set it up with you on a 15-minute call. Your free trial starts
          the day it first answers a call for you, and runs for two weeks or your first 20 answered
          calls, whichever comes later.
        </p>
        <div class="msg" id="leadMsg" role="status" aria-live="polite"></div>
      </form>
    </div>
  </div>
</section>

<!-- FAQ -->
<section id="faq">
  <div class="wrap">
    <div class="center reveal">
      <span class="kicker">Questions</span>
      <h2>The things people actually ask</h2>
    </div>
    <div style="margin-top:44px;max-width:860px;margin-left:auto;margin-right:auto" class="reveal">
      <details open>
        <summary>Do my customers have to ring a different number?</summary>
        <p>No — and that's the whole point. You keep your existing number. Nothing on your van, your website or your invoices becomes wrong. Calls divert quietly behind the scenes, and only when you don't answer.</p>
      </details>
      <details>
        <summary>Does it pretend to be a person?</summary>
        <p>No. Its first sentence tells the caller it's your AI assistant. Getting caught faking it would cost you far more goodwill than a missed call ever would, so we don't.</p>
      </details>
      <details>
        <summary>How many rings before it picks up?</summary>
        <p>It depends on your network. Spark lets you set the delay in 5-second steps up to 25 seconds (though not from an iPhone). One NZ forwards after roughly 20 to 30 seconds and doesn't publish a way to change it. The exact codes are in <a href="/blog/call-forwarding-codes-nz">this guide</a>, and I'll set it up with you.</p>
      </details>
      <details>
        <summary>What if two people ring me at the same time?</summary>
        <p>Both get answered, as long as your busy divert is set up as well as the no-answer one. That's the part a human receptionist can't do — Kestro can take several calls at once (our phone providers set an upper limit, far above what a solo trade gets), so a second caller doesn't hear an engaged tone or get parked on hold while someone else finishes describing a blocked drain. On a busy morning that's usually where the jobs are being lost.</p>
      </details>
      <details>
        <summary>Will this mess up my existing voicemail?</summary>
        <p>No. Conditional forwarding sits <em>in front of</em> voicemail, not on top of it. Your phone rings as normal. If you don't pick up in time, the network passes the call to Kestro before it ever reaches your voicemail — so callers get a conversation instead of a beep.</p>
        <p style="margin-top:10px">Your voicemail box, greeting and saved messages are untouched. Turn the divert off with a short code on your phone (one code on One NZ, one per divert on Spark) and voicemail picks up again exactly as it did before. Nothing is deleted and nothing is reconfigured on your account.</p>
      </details>
      <details>
        <summary>What about my mates and family ringing?</summary>
        <p>Give me their numbers. When one of them rings and you don't pick up, it greets them by name, says it's your phone, takes a message, and you get a text marked PERSONAL instead of a job. Someone ringing from a number that isn't on the list gets your business greeting, though it switches to taking a message if they say they're a mate. Their calls still count towards your monthly calls. Or turn the divert off when you knock off.</p>
      </details>
      <details>
        <summary>What if I want to answer everything myself for a while?</summary>
        <p>Turn the divert off with a short code on your phone (one code on One NZ, one per divert on Spark), and back on the same way. You're never locked into having it running, and there's no penalty either way.</p>
      </details>
      <details>
        <summary>What happens if someone rings with a real emergency?</summary>
        <p>If a caller mentions gas, smoke, fire or exposed wiring, Kestro is instructed to stop the normal conversation, tell them to hang up and dial 111, and not take a booking. That is how it is built and how it is tested &mdash; but it is software reading a phone call, so it can get it wrong. <b>Kestro is not an emergency service.</b> Anyone in immediate danger should ring 111 themselves rather than relying on an assistant to recognise it.</p>
      </details>
      <details>
        <summary>Can a caller ask to speak to me directly?</summary>
        <p>They can ask, and Kestro takes their details and tells them you'll ring back. It doesn't put the call through to your mobile: it only answered because your phone wasn't picked up, so sending the call straight back would usually just ring out again. Instead, the text you get says <b>WANTS TO SPEAK TO YOU</b> at the top so you ring them first.</p>
      </details>
      <details>
        <summary>What if it mishears an address?</summary>
        <p>Kestro reads the address back to the caller and asks them to confirm it, and to spell the street name if it's unclear. If it couldn't get a confirmation, the text you receive says <b>CHECK ADDRESS</b> so you know to double-check before you drive out. It doesn't look addresses up on a map.</p>
      </details>
      <details>
        <summary>Are calls recorded?</summary>
        <p>No. Audio recording is switched off. What Kestro keeps is a written transcript, so the job details it texts you are accurate and there's a record if a caller ever disputes what was said. Callers are told in the first sentence that they're speaking to an AI assistant and that the call is transcribed. Transcripts are kept for up to 90 days, then deleted. Full detail in the <a href="/privacy">privacy policy</a>.</p>
      </details>
      <details>
        <summary>What does it cost me if it doesn't work out?</summary>
        <p>Nothing for the first two weeks (or your first 20 answered calls, whichever comes later), and nothing after it unless you tell me you want to carry on — there's no card on file and no subscription ticking away in the background. If you do carry on it's month to month with no contract, no setup fee and no exit fee, and if it doesn't catch at least one real job in your first 30 days of paid service, your first paid month is free. Cancel by email before your next billing date and the service runs to the end of the period you've paid for. Full detail in the <a href="/terms">terms</a>.</p>
      </details>
      <details>
        <summary>Is this actually run by a person in New Zealand?</summary>
        <p>Yes. Kestro AI is run by me — Jaxon Humphrey, sole trader, Auckland, NZBN 9429053898968. When you ring my number in the contact section, I answer it myself. That's not going to change as we grow.</p>
      </details>
    </div>
  </div>
</section>

<!-- CONTACT -->
<section id="contact">
  <div class="wrap">
    <div class="center reveal">
      <span class="kicker">Get in touch</span>
      <!-- TODO(Jaxon): founder photo goes here. A real photo you supply; no stock images.
      <img src="/jaxon.jpg" alt="Jaxon Humphrey, who runs Kestro AI" width="120" height="120" style="border-radius:50%;margin-bottom:16px"> -->
      <h2>Talk to a person, not a form</h2>
      <p class="sub">Tell me what you do and roughly how many calls you're missing. If Kestro isn't the right fit, I'll say so.</p>
    </div>
    <div class="contact-grid reveal">
      <div class="cc"><span>Email</span><a href="mailto:hello@kestro.co.nz">hello@kestro.co.nz</a></div>
      <div class="cc"><span>Phone</span><a href="tel:+64273474600">027 347 4600</a></div>
      <div class="cc"><span>Hours</span><p>Mon–Fri, 8am–6pm NZT</p></div>
    </div>
  </div>
</section>

<!-- LEGAL -->
<section class="alt" id="legal">
  <div class="wrap legal">
    <span class="kicker">Legal</span>
    <h2 style="font-size:28px;margin-bottom:6px">Privacy &amp; Terms</h2>
    <p style="margin-bottom:18px">
      Kestro AI is operated by <b>Jaxon Humphrey</b>, sole trader, Auckland, New Zealand,
      NZBN <b>9429053898968</b>. Two pages, in plain English rather than boilerplate. Worth
      two minutes before you hand us your customers' phone calls.
    </p>
    <p style="margin-bottom:10px">
      <a href="/privacy"><b>Privacy Policy</b></a> &mdash; what we collect, who overseas sees it,
      how long we keep it, and how to get it deleted. Audio recording is switched off; we keep a
      written transcript for up to 90 days.
    </p>
    <p>
      <a href="/terms"><b>Terms of Service</b></a> &mdash; the trial, what you pay, what we
      don't promise, and how to leave. No minimum term, no exit fee.
    </p>
  </div>
</section>
</main>

<a class="callbar" href="tel:+6498737227">Ring the demo line &middot; 09 873 7227</a>

<footer>
  <div class="wrap foot">
    <div>
      © 2026 Kestro AI &middot; built and run by <b>Jaxon Humphrey</b>, sole trader,
      Auckland, New Zealand &middot; NZBN 9429053898968
    </div>
    <div><a href="/privacy">Privacy Policy</a> &middot; <a href="/terms">Terms</a> &middot; <a href="mailto:hello@kestro.co.nz">hello@kestro.co.nz</a> &middot; <a href="tel:+64273474600">027 347 4600</a></div>
  </div>
</footer>

<script>
(function(){
  "use strict";

  /* ---- calculator ---- */
  var WEEKS = 4.33;
  var calls = document.getElementById('calls'),
      job   = document.getElementById('job'),
      gen   = document.getElementById('gen'),
      lostp = document.getElementById('lostp');

  function money(n){ return '$' + Math.round(n).toLocaleString('en-NZ'); }
  function round1(n){ return Math.round(n * 10) / 10; }

  function recalc(){
    /* Keep the slider value as a whole-number percent. Reading it as a fraction and
       multiplying back up for display gives 0.55 * 100 === 55.00000000000001. */
    var c = +calls.value, j = +job.value, gPct = +gen.value, lPct = +lostp.value;

    /* Round once and reuse, so the numbers shown are the numbers actually used. */
    var perMonth = round1(c * WEEKS);
    var genuine  = round1(perMonth * (gPct / 100));
    var lostJobs = round1(genuine * (lPct / 100));
    var lost     = Math.round(lostJobs * j);

    document.getElementById('vCalls').textContent = c;
    document.getElementById('vJob').textContent   = money(j);
    document.getElementById('vGen').textContent   = gPct + '%';
    document.getElementById('vLostp').textContent = lPct + '%';
    document.getElementById('wLostp').textContent = lPct + '%';

    document.getElementById('lostMonth').textContent = money(lost);
    /* Derive the annual from the ROUNDED monthly, so monthly x 12 always checks out. */
    document.getElementById('lostYear').textContent  = 'roughly ' + money(lost * 12) + ' a year';

    document.getElementById('wCalls').textContent = perMonth.toFixed(1);
    document.getElementById('wGen').textContent   = genuine.toFixed(1);
    document.getElementById('wLost').textContent  = lostJobs.toFixed(1);
    document.getElementById('wJob').textContent   = money(j);

  }
  [calls, job, gen, lostp].forEach(function(el){ el.addEventListener('input', recalc); });
  recalc();

  /* ---- sticky story ---- */
  var STORY = [
    ['Your phone rings first. Every time.',
     "Nothing about your number changes. Customers ring the same number that's on your van and your invoices. Kestro only picks up the calls you didn't."],
    ['It has a proper conversation.',
     "Not a menu, not a robot reading a script. A calm, clear voice that asks what's happened, gets the details, and treats your customer like a person."],
    ['It reads the address back.',
     "Mishearing a street name costs you a wasted morning. Kestro reads the address back to the caller, and your text says so if it couldn't get a confirmation."],
    ['The job lands in your pocket.',
     "One text with everything you need. Read it between jobs, tap the number, win the work."]
  ];
  var steps = [].slice.call(document.querySelectorAll('.step')),
      counter = document.getElementById('counter'),
      title = document.getElementById('storyTitle'),
      bodyEl = document.getElementById('storyBody'),
      current = -1;

  function setStory(i){
    if (i === current) return;
    current = i;
    counter.textContent = '0' + (i + 1) + ' / 04';
    title.textContent = STORY[i][0];
    bodyEl.textContent = STORY[i][1];
    steps.forEach(function(s, k){ s.classList.toggle('on', k === i); });
  }

  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) setStory(+e.target.dataset.i);
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
    steps.forEach(function(s){ so.observe(s); });

    var ro = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) { e.target.classList.add('on'); ro.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    [].slice.call(document.querySelectorAll('.reveal')).forEach(function(el){ ro.observe(el); });
  } else {
    setStory(0);
    [].slice.call(document.querySelectorAll('.reveal')).forEach(function(el){ el.classList.add('on'); });
  }
  setStory(0);

  /* ---- demo clips ---- */
  [].slice.call(document.querySelectorAll('[data-clip]')).forEach(function(card){
    var a = card.querySelector('audio');
    a.addEventListener('error', function(){ card.classList.add('broken'); });
    a.addEventListener('play', function(){
      [].slice.call(document.querySelectorAll('audio')).forEach(function(o){ if (o !== a) o.pause(); });
    });
  });

  /* ---- lead form ---- */
  var form = document.getElementById('leadForm'),
      btn  = document.getElementById('leadBtn'),
      msg  = document.getElementById('leadMsg');

  var CHECKS = {
    invalid_name: 'Please put your name in.',
    invalid_phone: "That doesn't look like a New Zealand mobile number.",
    invalid_trade: 'Please choose your trade.',
    invalid_network: 'Please choose your phone network.'
  };
  form.addEventListener('submit', function(ev){
    ev.preventDefault();
    var data = {};
    new FormData(form).forEach(function(v, k){ data[k] = v; });
    var problem = !String(data.name || '').trim() ? CHECKS.invalid_name
      : !/^(\\+64|0)[2-9]\\d{6,9}$/.test(String(data.phone || '').replace(/[\\s().-]/g, '')) ? CHECKS.invalid_phone
      : !data.trade ? CHECKS.invalid_trade
      : !data.network ? CHECKS.invalid_network : '';
    if (problem) { msg.className = 'msg bad'; msg.textContent = problem; return; }
    btn.disabled = true;
    btn.textContent = 'Sending...';
    msg.className = 'msg';

    fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    .then(function(r){ return r.json().catch(function(){ return {}; }).then(function(j){ return { ok: r.ok, j: j }; }); })
    .then(function(res){
      if (res.ok) {
        form.reset();
        msg.className = 'msg ok';
        msg.textContent = "Got it — I'll ring you back shortly, usually the same day.";
      } else if (res.j && /looks wrong|required/.test(res.j.error || '')) {
        throw new Error('Please check your details.');
      } else if (res.j && res.j.error === 'too many') {
        throw new Error("I've had a few requests from you already.");
      } else {
        throw new Error('bad');
      }
    })
    .catch(function(err){
      msg.className = 'msg bad';
      msg.innerHTML = (err && err.message && err.message !== 'bad' ? err.message + ' ' : "That didn't send. ") +
        "Please ring me on <a href='tel:+64273474600' style='color:#fff;text-decoration:underline'>027 347 4600</a> &mdash; I answer it myself.";
    })
    .then(function(){
      btn.disabled = false;
      btn.textContent = 'Start my free trial';
    });
  });
})();
</script>
</body>
</html>
`;

const POSTS = [{"slug": "what-missed-calls-cost-a-tradie", "title": "What missed calls actually cost a New Zealand tradie (with the maths)", "description": "Work out what your unanswered phone is really costing you. Real arithmetic, honest assumptions, no scary numbers pulled out of thin air.", "date": "2026-08-12", "html": "<p>Every answering service in the country will tell you missed calls are costing you a fortune.\nAlmost none of them show you the arithmetic. Here it is, including the bits that make the\nnumber smaller.</p>\n<h2>Start with how many you actually miss</h2>\n<p>Ask a solo plumber how many calls they miss in a week and you'll usually get \"oh, a couple.\"\nThen they check their phone.</p>\n<p>The honest number is higher than you think, because the calls you miss are the ones you don't\nnotice — you're under a house, on a roof, in a ceiling cavity, driving, or it's 6:40pm and\nyou've stopped looking. If you want the real figure, go into your call log and count the\noutgoing-missed entries for the last fortnight. Most solo operators land somewhere between\nfour and ten a week.</p>\n<p>Let's use <strong>five a week</strong>. That's 21.7 a month, because a month is 4.33 weeks, not four.</p>\n<h2>Now cut it down honestly</h2>\n<p>Not every missed call is a job. Some are:</p>\n<ul>\n<li>Suppliers chasing you</li>\n<li>Existing customers asking when you're coming back</li>\n<li>Your accountant</li>\n<li>Someone selling you SEO</li>\n<li>Wrong numbers</li>\n</ul>\n<p>In most trade businesses roughly <strong>half</strong> of inbound calls are genuine new-work enquiries.\nThat's a rule of thumb, not a measurement — but it's the honest direction to err in, and\nplenty of services quietly skip this step so the final number looks worse.</p>\n<p>21.7 × 50% = <strong>10.8 genuine new-job enquiries a month that ring out.</strong></p>\n<h2>What happens to those callers</h2>\n<p>Here's where you should be sceptical of anyone quoting you a percentage.</p>\n<p>The figure everyone in this industry cites — including us — comes from a 2016 study by\n411 Locals that monitored 85 businesses for 30 days. It found 62% of calls to small\nbusinesses went unanswered, and that around 80% of people who reach voicemail hang up without\nleaving a message. It's a small, decade-old, self-published study by a marketing agency. It's\nthe best-known number available and it is not strong evidence.</p>\n<p>What you don't need a study for: <strong>you already know what you do.</strong> When you ring a plumber and\nget voicemail, you ring the next plumber. Everyone does. The Google results page has four more\nof you on it and it's still open in the other tab.</p>\n<p>So rather than borrowing a percentage, use your own judgement. If you reckon <strong>six in ten</strong> of\nthose callers don't wait around, that's:</p>\n<p>10.8 × 60% = <strong>6.5 jobs a month going somewhere else.</strong></p>\n<h2>Multiply by what a job is worth</h2>\n<p>This is the bit that changes everything, and it's the number only you know.</p>\n<p>A callout plus labour and a couple of parts. For a lot of residential plumbers and sparkies\nthat's <strong>$300 to $700</strong>. Say <strong>$500</strong>.</p>\n<p>6.5 × $500 = <strong>$3,250 a month.</strong>\n<strong>About $39,000 a year.</strong></p>\n<h2>Before you get too excited about that number</h2>\n<p>Three honest caveats, because a number you don't trust is worth nothing:</p>\n<ol>\n<li><strong>Not every enquiry becomes a job.</strong> Some are tyre-kickers, some are outside your area,\n   some want a price you won't do. If you convert two-thirds of the ones you actually speak\n   to, knock a third off.</li>\n<li><strong>You'd never have done all of them anyway.</strong> There are only so many hours. Some of that\n   $39,000 is work you'd have turned down.</li>\n<li><strong>The average job value does the heavy lifting.</strong> Change $500 to $350 and the annual figure\n   drops by nearly $12,000. Use your real number, not a flattering one.</li>\n</ol>\n<p>Adjust for all three and you're probably looking at <strong>$15,000 to $25,000 a year</strong> of real,\nrecoverable work. Which is still a lot of money to lose to a phone ringing out.</p>\n<h2>What to do about it</h2>\n<p>You've got four options and they're all legitimate.</p>\n<p><strong>Answer more calls yourself.</strong> Free, and genuinely the right answer for some people. Doesn't\nwork if you're up a ladder with both hands full, which is most of the day.</p>\n<p><strong>Voicemail with a good greeting.</strong> Cheap. But you're relying on the caller to leave a message,\nand most won't.</p>\n<p><strong>A human answering service.</strong> Around $200 to $600 a month in New Zealand depending on volume.\nReal person, handles nuance well. Business hours only unless you pay more, and they can only\ntake one call at a time.</p>\n<p><strong>An AI receptionist.</strong> What we do. Answers day or night, handles several calls at once, texts\nyou the job details in seconds. It's not a human and it won't handle a genuinely weird\nconversation as well as one would.</p>\n<p>Whichever you pick, the maths above is yours to keep. Run it with your own numbers before you\npay anyone anything — including us.</p>\n<hr />\n<p><em>Kestro AI is an AI phone receptionist built for New Zealand trades. You keep your existing\nnumber, calls divert only when you don't answer, and the job details land as a text.\n<a href=\"/try\">Have a listen</a> — two weeks free on your own number.</em></p>", "blurb": "Every answering service says missed calls cost you a fortune. Almost none show the arithmetic — including the bits that make the number smaller.", "seoTitle": "What missed calls cost a NZ tradie, with the maths"}, {"slug": "call-forwarding-codes-nz", "title": "NZ call forwarding codes: Spark and One NZ divert codes, and what 2degrees actually publishes", "description": "The call-divert codes Spark and One NZ actually publish, why they differ, and what 2degrees documents instead. Sourced and dated.", "date": "2026-08-12", "html": "<p>If you want unanswered calls to go somewhere other than voicemail — an answering service, your\noffice, your partner's phone — you don't need an app or a new number. You dial a short code and\nyour network does the rest.</p>\n\n<p><b>What you'll read everywhere else, including on this page until recently, is that one set of\ncodes works on every New Zealand network.</b> It doesn't. Spark and One NZ publish different\nformats, their <em>off</em> codes are different, and One NZ doesn't offer call divert to prepay\ncustomers at all. Below are the codes each network actually publishes, with a link to the page I\ntook them from so you can check me.</p>\n\n<div class=\"callout\">\n<p><b>Before you start:</b> use the full number in <code>+64</code> format, dropping the leading\nzero — <code>+64211234567</code>, not <code>0211234567</code>. The short form works on some\nnetworks and silently fails on others.</p>\n</div>\n\n<h2>Which divert do you actually want?</h2>\n<p>There are four, and the distinction matters more than the codes do.</p>\n<ul>\n<li><b>No answer</b> — your phone rings first, every time, and the call moves on only if you\ndon't pick up. This is the one you want for an answering service. You keep first refusal on\nevery call.</li>\n<li><b>Busy</b> — covers the second caller while you're mid-conversation. Often where the work\nis actually being lost, and the one people forget.</li>\n<li><b>Unreachable</b> — phone off, flat battery, no coverage under a house or in a basement.</li>\n<li><b>All calls</b> — your phone stops ringing entirely. Almost never what you want, and it's\nthe only one most handset menus expose.</li>\n</ul>\n\n<h2>Spark</h2>\n<p>Spark's codes carry an extra <code>*11</code> on the end, which tells the network this applies\nto voice calls. Leave it off and the code may not take. Note the <em>off</em> codes especially\n— they are not the <code>##61#</code> form you'll see quoted on most websites.</p>\n\n<table>\n<thead><tr><th>What you want</th><th>Code</th></tr></thead>\n<tbody>\n<tr><td>Divert when you don't answer</td><td><code>*61*[number]*11#</code></td></tr>\n<tr><td>Divert when you're on a call</td><td><code>*67*[number]*11#</code></td></tr>\n<tr><td>Divert when your phone is off</td><td><code>*62*[number]*11#</code></td></tr>\n<tr><td>Divert everything, immediately</td><td><code>*21*[number]*11#</code></td></tr>\n<tr><td>Check the no-answer divert</td><td><code>*#61*11#</code></td></tr>\n<tr><td>Turn the no-answer divert off</td><td><code>#61**11#</code></td></tr>\n<tr><td>Turn the busy divert off</td><td><code>#67*11#</code></td></tr>\n<tr><td>Turn the unreachable divert off</td><td><code>#62*11#</code></td></tr>\n<tr><td>Turn the divert-everything off</td><td><code>#21**11#</code></td></tr>\n</tbody>\n</table>\n\n<p><b>Changing the ring delay on Spark.</b> Add <code>*[seconds]</code> before the final\n<code>#</code>. So <code>*61*[number]*11*25#</code> waits 25 seconds before forwarding. Spark\ndocuments <b>5-second increments up to a maximum of 25 seconds</b>, and says the delay setting\n<b>is not available on Apple iPhones</b>. If you've read that you can set 30 seconds, that's\nlonger than Spark says it supports.</p>\n\n<p>Spark also lets you point a divert at your own voicemail by using <code>083200000</code> as the\nnumber.</p>\n\n<p class=\"src\">Source: <a href=\"https://www.spark.co.nz/help/mobile/manage/mobile-call-features\"\nrel=\"nofollow\">Spark — Set up call diversion</a>. Spark's page was last modified\n12 August 2020.</p>\n\n<h2>One NZ</h2>\n<p>One NZ uses a <b>double</b> asterisk to activate and the <code>##</code> form to cancel — a\ngenuinely different pattern from Spark's. One NZ notes you may need to leave a two-second gap\nbetween the two <code>*</code> presses for the handset to register both.</p>\n\n<table>\n<thead><tr><th>What you want</th><th>Activate</th><th>Cancel</th></tr></thead>\n<tbody>\n<tr><td>Divert when you don't answer</td><td><code>**61*[number]#</code></td><td><code>##61#</code></td></tr>\n<tr><td>Divert when you're on a call</td><td><code>**67*[number]#</code></td><td><code>##67#</code></td></tr>\n<tr><td>Divert when your phone is off</td><td><code>**62*[number]#</code></td><td><code>##62#</code></td></tr>\n<tr><td>Divert everything, immediately</td><td><code>**21*[number]#</code></td><td><code>##21#</code></td></tr>\n<tr><td>Turn off every divert at once</td><td>—</td><td><code>##002#</code></td></tr>\n</tbody>\n</table>\n\n<p>To check a divert, dial <code>*#</code> then the divert number then <code>#</code> — so\n<code>*#61#</code> for the no-answer one.</p>\n\n<div class=\"callout warn\">\n<p><b>Three things One NZ states that change whether this works for you:</b></p>\n<ul>\n<li><b>Prepay customers can't use it.</b> One NZ says the service is not available on\nprepay. Pay Monthly only.</li>\n<li><b>It's already on</b> for On Account mobile customers, at no charge.</li>\n<li><b>You can't divert to an international number.</b></li>\n</ul>\n</div>\n\n<p>One NZ doesn't document a way to change the ring delay. Its page says the no-answer divert\nfires after roughly <b>20 to 30 seconds</b> on a mobile, and about 10 seconds on a rural\nbroadband phone.</p>\n\n<p class=\"src\">Source: <a href=\"https://one.nz/faq/set-up-mobile-call-divert\"\nrel=\"nofollow\">One NZ — Call Divert setup guide for Mobile</a>, published 17 August 2026.</p>\n\n<h2>2degrees</h2>\n<p>Here's the honest answer: <b>I could not find a published list of mobile divert short codes\nfrom 2degrees.</b> The star-code lists on their help site belong to Slingshot and Orcon home\nlandlines, which are different products on different networks, and I'm not going to pass those\noff as working on a 2degrees mobile.</p>\n\n<p>What 2degrees does document:</p>\n<ul>\n<li>Conditional forwarding to voicemail is supported — and they note you're charged for the\nincoming call <em>and</em> the outgoing leg to voicemail each time.</li>\n<li>Their guidance for setting diverts is to use <b>Call Settings on your handset</b> rather than\nshort codes.</li>\n<li>Changing call forwarding isn't supported over WiFi Calling on some older handsets — switch\nto the mobile network first.</li>\n<li>Home landline customers set diverts through Your2degrees, or by ringing 2degrees.</li>\n</ul>\n\n<p>So on 2degrees: try the handset menu first, and if it only offers \"forward all calls\", ring\n2degrees and ask them to enable conditional forwarding on your account. The GSM codes above may\nwell work — a lot of networks accept them — but I haven't verified it on 2degrees and\nwon't claim it.</p>\n\n<h2>Resellers: Skinny, Warehouse Mobile, Kogan and the rest</h2>\n<p>Resellers run on one of the three host networks, so the underlying capability is usually there.\nBut <b>the reseller sets its own plan rules</b>, and that's where this breaks: divert is frequently\nexcluded from prepay plans specifically, and One NZ's own prepay exclusion above shows that isn't\na theoretical worry. Check with your provider rather than assuming you inherit the host network's\nfeatures. If the codes don't take, that's your answer.</p>\n\n<h2>What this does to your voicemail</h2>\n<p>This is the question everyone asks, and the answer is reassuring.</p>\n<p><b>Conditional forwarding sits in front of voicemail, not on top of it.</b> Your network was\nalready sending unanswered calls somewhere — your voicemail box. Setting a no-answer divert\nchanges the destination of that same rule.</p>\n<p>Your voicemail box itself is untouched. Your greeting is still there, your saved messages are\nstill there, nothing is deleted and nothing else on your account is reconfigured. Cancel the\ndivert and voicemail picks up exactly as before.</p>\n<p>While the divert is on, callers won't reach your voicemail <em>on that condition</em>. That's\nthe whole point — but if you rely on voicemail for something specific, plan for it.</p>\n<p>One NZ adds a wrinkle worth knowing: if you divert calls from your number to another number,\na caller who ends up in voicemail reaches <em>that second number's</em> voicemail, not yours.</p>\n\n<h2>What it costs</h2>\n<p>This varies by provider and plan, and the honest answer is to check your own. One NZ says\nthere's no charge for Pay Monthly mobile customers. 2degrees says conditional forwarding to\nvoicemail is charged on both legs — the call in, and the call out. On plans with unlimited NZ\nminutes a forwarded call is typically covered. On prepay or limited-minutes plans, check before\nyou set it up; it's usually trivial, but check.</p>\n\n<h2>Two things that catch people out</h2>\n<p><b>Set the busy divert too, not just the no-answer one.</b> People set no-answer, feel sorted,\nthen keep losing calls every time they're already on the phone. For a one-person trade business\nthe busy divert is arguably the more valuable of the two.</p>\n<p><b>The handset menu usually only offers the wrong one.</b> iPhone and Android call-forwarding\nscreens typically expose \"forward all calls\" and nothing else — which stops your own phone\nringing entirely. The short codes are how you reach the conditional diverts. Dial them like a\nphone number.</p>\n\n<h2>If something looks wrong</h2>\n<p>Cancel the diverts and start again. On One NZ, <code>##002#</code> clears all of them at once.\nOn Spark, cancel each one individually with the codes in the table above. If a code doesn't work,\nring your provider — it's a free call and they can set it from their end.</p>\n\n<hr />\n<p><em>Kestro AI answers the calls you divert. Your number stays exactly as it is, your phone rings\nfirst every time, and you get a text with the caller's name, address and what's gone wrong. Built\nfor New Zealand trades. <a href=\"/#how\">See how it works</a>.</em></p>", "blurb": "The codes are not the same on every network, whatever everyone says. Spark's and One NZ's published codes side by side — plus why 2degrees isn't in the table.", "updated": "2026-12-09", "seoTitle": "NZ call forwarding codes for Spark and One NZ"}, {"slug": "ai-receptionist-vs-answering-service-nz", "title": "AI receptionist vs human answering service: which suits a NZ trade business?", "description": "An honest comparison for New Zealand tradies — cost, after-hours cover, concurrent calls, and the things an AI genuinely does worse than a person.", "date": "2026-08-12", "html": "<p>We sell one of these, so read this knowing that. I've tried to write the version I'd want to\nread if I were choosing, including the parts that don't flatter us.</p>\n<h2>The short version</h2>\n<table>\n<thead>\n<tr>\n<th></th>\n<th>Human answering service</th>\n<th>AI receptionist</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><strong>Typical NZ cost</strong></td>\n<td>~$200–$600/month, often per-call or per-minute on top</td>\n<td>~$150–$450/month flat</td>\n</tr>\n<tr>\n<td><strong>Hours</strong></td>\n<td>Business hours standard; 24/7 costs more</td>\n<td>24/7 at the same price</td>\n</tr>\n<tr>\n<td><strong>Two calls at once</strong></td>\n<td>No — second caller waits or drops out</td>\n<td>Yes, several at once (up to the phone provider's limit)</td>\n</tr>\n<tr>\n<td><strong>Handles a confusing caller</strong></td>\n<td>Much better</td>\n<td>Worse, sometimes noticeably</td>\n</tr>\n<tr>\n<td><strong>Consistency</strong></td>\n<td>Varies by who's on shift</td>\n<td>Identical every time</td>\n</tr>\n<tr>\n<td><strong>Knows your trade</strong></td>\n<td>Only if briefed, and staff turn over</td>\n<td>Briefed once, never forgets</td>\n</tr>\n<tr>\n<td><strong>Sick days, holidays, lunch</strong></td>\n<td>Yes</td>\n<td>No</td>\n</tr>\n<tr>\n<td><strong>Feels like a person</strong></td>\n<td>Is a person</td>\n<td>Isn't, and shouldn't pretend to be</td>\n</tr>\n</tbody>\n</table>\n<h2>Where a human genuinely wins</h2>\n<p><strong>Confusing, emotional or unusual calls.</strong> An elderly customer who's upset and not making much\nsense, someone describing a problem in a way that doesn't fit any script, a caller with a\nstrong accent and a bad line. A good receptionist navigates all of that. AI handles the\nstraightforward 85% well and the difficult 15% variably.</p>\n<p><strong>Judgement calls.</strong> \"Should I put this one through to him even though he said no\ninterruptions?\" A person weighs it. Software follows the rule you gave it.</p>\n<p><strong>Warmth, when it matters.</strong> For some trades — anything touching people's homes in a crisis —\na human voice carries something an AI doesn't, no matter how good the speech synthesis is.</p>\n<p>If your work is mostly high-value, low-volume, relationship-driven jobs, a human service is\nprobably the better fit and I'd tell you that on the phone.</p>\n<h2>Where AI genuinely wins</h2>\n<p><strong>Concurrent calls.</strong> This is the one people underrate. A human answering service takes one\ncall at a time. On a Monday morning after a storm, or at 5:30pm when everyone gets home and\nfinds the hot water's out, calls stack up — and the second caller hears an engaged tone or\nsits on hold. AI answers several at once. For a busy trade phone this is often the single\nbiggest difference in jobs captured.</p>\n<p><strong>After hours, at no extra cost.</strong> A burst pipe at 11pm is the most valuable call you'll get\nall week, and it's the one a business-hours service definitively misses.</p>\n<p><strong>Flat, predictable cost.</strong> Most human services bill per call or per minute. A busy month\nproduces a bill you didn't plan for, which is exactly backwards — your costs spike in the same\nmonth your workload does.</p>\n<p><strong>It never has an off day.</strong> Same greeting, same questions, same details captured, at 3am on a\npublic holiday.</p>\n<h2>Questions worth asking either kind of provider</h2>\n<p>Ask these of us too.</p>\n<ol>\n<li><strong>Do I keep my existing number?</strong> If the answer involves reprinting your van, walk away.\n   Conditional forwarding means nothing about your number changes.</li>\n<li><strong>What happens when two people ring at once?</strong> Get a specific answer, not a reassurance.</li>\n<li><strong>How fast do I get the job details, and in what format?</strong> A text you can read at a glance\n   beats an email you'll find at 9pm.</li>\n<li><strong>What happens with a genuine emergency?</strong> Gas, smoke, live wiring. There should be a hard\n   stop that sends the caller to 111 and doesn't try to book a job.</li>\n<li><strong>Are calls recorded, and are callers told?</strong> In New Zealand, recording is lawful where one\n   party consents — but a provider who doesn't tell callers is making a decision on your\n   behalf about your customers.</li>\n<li><strong>Where does my customer data go?</strong> Most services in this category route audio through\n   overseas providers. That's normal, but under the Privacy Act 2020 you should know who and\n   where, and it should be written down.</li>\n<li><strong>What does it cost to leave?</strong> Setup fees, minimum terms and exit fees are where the\n   friction hides.</li>\n</ol>\n<h2>What I'd actually recommend</h2>\n<p><strong>Low call volume, high job value, lots of nuance</strong> — a human service, or just get better at\nanswering your own phone.</p>\n<p><strong>Steady volume, jobs that are broadly similar, calls arriving at times you physically can't\nanswer</strong> — AI. This is most plumbers, sparkies and appliance repair operators.</p>\n<p><strong>Very high volume, multiple vans, a real dispatch problem</strong> — you probably need both, or an\nactual employee.</p>\n<h2>One thing to refuse from anyone</h2>\n<p>If a provider offers to have their assistant present itself as a person, say no.</p>\n<p>Your customers finding out they were misled by something answering your phone costs you far\nmore goodwill than any missed call ever would. Under the Fair Trading Act, misleading callers\nabout who they're dealing with is also its own problem. A good assistant introduces itself as\nan assistant and gets on with it — and in practice almost nobody minds, because what people\nactually want is for the phone to be answered.</p>\n<hr />\n<p><em>Kestro AI is an Auckland-based AI phone receptionist for New Zealand trades. It introduces\nitself as an assistant, answers as many calls as come in, and texts you the job.\n<a href=\"/try\">Two weeks free</a> — you keep your number.</em></p>", "blurb": "An honest comparison, written by someone who sells one of them. Including where a human genuinely wins.", "seoTitle": "AI receptionist vs answering service for NZ trades"}];


const BLOG_CSS = `<style>
  :root{
    --ink:#0a1119; --ink-2:#16202c;
    --body:#465a6e; --body-2:#5b6e82;
    --line:#e2e8ee; --line-dark:#22303f;
    --bg:#ffffff; --bg-alt:#f6f9fb;
    --brand:#0e7c68; --brand-dark:#0a5d4e; --brand-soft:#e6f4f0; --brand-glow:#3ddcb6;
    --warn:#b4531a; --warn-soft:#fdf1e7;
    --r:16px; --max:1120px;
  }
  *{box-sizing:border-box;margin:0;padding:0}
  html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
  body{
    font:16px/1.65 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Inter,Helvetica,Arial,sans-serif;
    color:var(--ink);background:var(--bg);-webkit-font-smoothing:antialiased;overflow-x:hidden;
  }
  .wrap{max-width:var(--max);margin:0 auto;padding:0 24px}
  a{color:var(--brand);text-decoration:none}
  h1,h2,h3{letter-spacing:-.02em;line-height:1.12}
  ::selection{background:var(--brand);color:#fff}

  /* ---------- buttons ---------- */
  .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:var(--brand);color:#fff !important;
       padding:14px 26px;border-radius:999px;font-weight:650;font-size:15.5px;border:0;cursor:pointer;
       transition:transform .15s ease,background .15s ease,box-shadow .15s ease;box-shadow:0 6px 20px rgba(14,124,104,.22)}
  .btn:hover{background:var(--brand-dark);transform:translateY(-1px);box-shadow:0 10px 26px rgba(14,124,104,.3)}
  .btn-ghost{background:transparent;color:#fff !important;border:1.5px solid rgba(255,255,255,.32);box-shadow:none}
  .btn-ghost:hover{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.5)}
  .btn-line{background:transparent;color:var(--brand) !important;border:1.5px solid var(--brand);box-shadow:none}
  .btn-line:hover{background:var(--brand-soft)}

  /* ---------- header ---------- */
  header{position:sticky;top:0;z-index:100;background:rgba(10,17,25,.86);backdrop-filter:blur(14px);
         border-bottom:1px solid rgba(255,255,255,.08)}
  .nav{display:flex;align-items:center;justify-content:space-between;height:68px}
  .logo{font-weight:800;font-size:20.5px;letter-spacing:-.03em;color:#fff}
  .logo i{color:var(--brand-glow);font-style:normal}
  .nav ul{display:flex;gap:28px;list-style:none;align-items:center}
  .nav ul a{color:#a9bccd;font-size:15px;font-weight:500}
  .nav ul a:hover{color:#fff}
  .nav .btn{padding:11px 20px;font-size:14.5px}
  @media(max-width:840px){.nav ul li:not(.cta){display:none}}

  /* ---------- hero ---------- */
  .hero{position:relative;background:var(--ink);color:#fff;padding:100px 0 108px;overflow:hidden}
  .hero:before{content:"";position:absolute;width:820px;height:820px;right:-260px;top:-380px;border-radius:50%;
               background:radial-gradient(circle,rgba(14,124,104,.42) 0%,rgba(14,124,104,0) 68%)}
  .hero:after{content:"";position:absolute;width:560px;height:560px;left:-220px;bottom:-320px;border-radius:50%;
              background:radial-gradient(circle,rgba(61,220,182,.16) 0%,rgba(61,220,182,0) 70%)}
  .hero .wrap{position:relative;z-index:2}
  .pill{display:inline-flex;align-items:center;gap:9px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);
        color:#cfe3dc;font-weight:600;font-size:13px;padding:7px 16px;border-radius:999px;margin-bottom:26px}
  .dot{width:7px;height:7px;border-radius:50%;background:var(--brand-glow);box-shadow:0 0 0 0 rgba(61,220,182,.6);
       animation:pulse 2.4s infinite}
  @keyframes pulse{0%{box-shadow:0 0 0 0 rgba(61,220,182,.55)}70%{box-shadow:0 0 0 11px rgba(61,220,182,0)}100%{box-shadow:0 0 0 0 rgba(61,220,182,0)}}
  h1{font-size:clamp(38px,6vw,66px);font-weight:800;max-width:15ch}
  h1 em{font-style:normal;color:var(--brand-glow)}
  .lede{font-size:clamp(17px,2vw,20.5px);color:#a9bccd;margin-top:24px;max-width:54ch;line-height:1.6}
  .hero-cta{margin-top:38px;display:flex;gap:14px;flex-wrap:wrap}
  .microcopy{margin-top:20px;font-size:14px;color:#9fb3c6}

  /* ---------- stat bar ---------- */
  .statbar{background:var(--ink-2);border-top:1px solid var(--line-dark);padding:0}
  .stats3{display:grid;grid-template-columns:repeat(3,1fr)}
  .stat{padding:38px 28px;border-right:1px solid var(--line-dark)}
  .stat:last-child{border-right:0}
  .stat b{display:block;font-size:clamp(32px,4.4vw,44px);font-weight:800;color:var(--brand-glow);letter-spacing:-.03em;line-height:1}
  .stat span{display:block;color:#94a9bd;font-size:14.5px;margin-top:10px;line-height:1.5}
  @media(max-width:800px){.stats3{grid-template-columns:1fr}.stat{border-right:0;border-bottom:1px solid var(--line-dark)}}

  /* ---------- generic section ---------- */
  section{padding:96px 0}
  .alt{background:var(--bg-alt);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
  .kicker{display:inline-block;color:var(--brand);font-weight:700;font-size:12.5px;letter-spacing:.14em;
          text-transform:uppercase;margin-bottom:16px}
  h2{font-size:clamp(28px,4.2vw,42px);font-weight:800;max-width:19ch}
  .sub{color:var(--body);margin-top:18px;max-width:62ch;font-size:17.5px}
  .center{text-align:center}
  .center h2,.center .sub{margin-left:auto;margin-right:auto}

  /* ---------- calculator ---------- */
  .calc{display:grid;grid-template-columns:1fr 1fr;gap:34px;margin-top:52px;align-items:stretch}
  @media(max-width:900px){.calc{grid-template-columns:1fr}}
  .calc-in{background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:34px}
  .field{margin-bottom:30px}
  .field:last-child{margin-bottom:0}
  .field label{display:flex;justify-content:space-between;align-items:baseline;font-weight:650;font-size:15.5px;margin-bottom:14px}
  .field .val{color:var(--brand);font-weight:800;font-size:19px}
  input[type=range]{width:100%;-webkit-appearance:none;appearance:none;height:36px;background:transparent;outline:0;touch-action:pan-y;margin:0}
  input[type=range]::-webkit-slider-runnable-track{height:6px;border-radius:99px;background:var(--line)}
  input[type=range]::-moz-range-track{height:6px;border-radius:99px;background:var(--line)}
  input[type=range]:focus-visible::-webkit-slider-thumb{outline:3px solid var(--brand-glow);outline-offset:2px}
  input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:28px;height:28px;margin-top:-11px;border-radius:50%;
    background:var(--brand);cursor:pointer;border:4px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.22)}
  input[type=range]::-moz-range-thumb{width:24px;height:24px;border-radius:50%;background:var(--brand);cursor:pointer;
    border:4px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.22)}
  .hint{font-size:13.5px;color:var(--body-2);margin-top:10px}
  .calc-out{background:var(--ink);color:#fff;border-radius:var(--r);padding:34px;display:flex;flex-direction:column;justify-content:center}
  .calc-out .lbl{color:#8fa4b8;font-size:14.5px;font-weight:600;letter-spacing:.02em}
  .bignum{font-size:clamp(44px,7vw,68px);font-weight:800;letter-spacing:-.04em;color:var(--brand-glow);line-height:1.05;margin:10px 0 4px}
  .peryear{color:#a9bccd;font-size:16px}
  .working{margin-top:28px;padding-top:24px;border-top:1px solid var(--line-dark);display:grid;gap:11px}
  .wrow{display:flex;justify-content:space-between;font-size:14.5px;color:#a9bccd;gap:14px}
  .wrow b{color:#fff;font-weight:650;white-space:nowrap}
  .verdict{margin-top:26px;background:rgba(61,220,182,.1);border:1px solid rgba(61,220,182,.28);
           border-radius:12px;padding:18px 20px;font-size:15px;color:#d6f5ec;line-height:1.55}
  .verdict b{color:#fff}

  /* ---------- sticky scroll story ---------- */
  .story{background:var(--ink);color:#fff;padding:0}
  .story .wrap{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:start}
  @media(max-width:960px){.story .wrap{grid-template-columns:1fr;gap:0}}
  .story-left{position:sticky;top:68px;height:100vh;display:flex;flex-direction:column;justify-content:center}
  @media(max-width:960px){.story-left{position:relative;height:auto;padding:60px 0 0}}
  .counter{font-size:13px;font-weight:700;letter-spacing:.16em;color:var(--brand-glow);margin-bottom:20px}
  .story-left h2{color:#fff;font-size:clamp(28px,3.8vw,40px)}
  .story-left p{color:#a9bccd;margin-top:20px;max-width:44ch;font-size:17px;line-height:1.65}
  .steps{padding:12vh 0}
  @media(max-width:960px){.steps{padding:0 0 60px}}
  .step{min-height:78vh;display:flex;align-items:center;opacity:.24;transition:opacity .45s ease}
  .step.on{opacity:1}
  @media(max-width:960px){.step{min-height:auto;opacity:1;margin-bottom:44px}}
  .panel{background:linear-gradient(160deg,#16202c 0%,#101a24 100%);border:1px solid var(--line-dark);
         border-radius:20px;padding:30px;width:100%;box-shadow:0 30px 70px rgba(0,0,0,.4)}
  .panel h3{font-size:19px;margin-bottom:8px}
  .panel .pd{color:#8fa4b8;font-size:15px;line-height:1.6}
  .mob-title{display:none}
  @media(max-width:960px){.mob-title{display:block;font-size:13px;font-weight:700;letter-spacing:.14em;
    color:var(--brand-glow);margin-bottom:12px}}

  /* phone/sms mock */
  .sms{background:#0c141d;border:1px solid var(--line-dark);border-radius:14px;padding:20px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;
       font-size:13.5px;line-height:1.7;color:#cfe3dc;white-space:pre-wrap}
  .sms .hd{color:#ff8f6b;font-weight:700}
  .sms .ok{color:var(--brand-glow)}
  .convo{display:grid;gap:12px}
  .bub{max-width:82%;padding:12px 16px;border-radius:16px;font-size:14.5px;line-height:1.55}
  .bub.them{background:#1d2937;color:#dbe7f1;border-bottom-left-radius:5px}
  .bub.us{background:var(--brand);color:#fff;margin-left:auto;border-bottom-right-radius:5px}
  .meta{font-size:12.5px;color:#5b6e82;margin-bottom:2px}

  /* ---------- feature grid ---------- */
  .grid{display:grid;gap:24px;margin-top:52px}
  .g3{grid-template-columns:repeat(3,1fr)}
  .g2{grid-template-columns:repeat(2,1fr)}
  @media(max-width:900px){.g3,.g2{grid-template-columns:1fr}}
  .card{background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:30px;transition:transform .18s ease,box-shadow .18s ease}
  .card:hover{transform:translateY(-3px);box-shadow:0 16px 40px rgba(10,17,25,.08)}
  .ic{width:44px;height:44px;border-radius:12px;background:var(--brand-soft);display:grid;place-items:center;margin-bottom:18px}
  .ic svg{width:22px;height:22px;stroke:var(--brand);fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
  .card h3{font-size:18.5px;margin-bottom:10px}
  .card p{color:var(--body);font-size:15.5px}
  .num{width:40px;height:40px;border-radius:12px;background:var(--brand);color:#fff;display:grid;place-items:center;
       font-weight:800;font-size:16px;margin-bottom:18px}

  /* ---------- pricing ---------- */
  .prices{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:52px;align-items:start}
  @media(max-width:960px){.prices{grid-template-columns:1fr}}
  .plan{background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:34px;position:relative}
  .plan.hot{border:2px solid var(--brand);box-shadow:0 24px 60px rgba(14,124,104,.14);transform:scale(1.02)}
  @media(max-width:960px){.plan.hot{transform:none}}
  .badge{position:absolute;top:-13px;left:50%;transform:translateX(-50%);background:var(--brand);color:#fff;
         font-size:11.5px;font-weight:800;letter-spacing:.1em;padding:6px 16px;border-radius:999px;white-space:nowrap}
  .plan h3{font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:var(--body-2);font-weight:800}
  .price{font-size:46px;font-weight:800;letter-spacing:-.04em;margin:16px 0 2px}
  .price small{font-size:16px;font-weight:600;color:var(--body-2);letter-spacing:0}
  .planfor{color:var(--body);font-size:15px;min-height:44px}
  .plan ul{list-style:none;margin:24px 0 0;display:grid;gap:12px}
  .plan li{font-size:15px;color:var(--body);padding-left:28px;position:relative;line-height:1.5}
  .plan li:before{content:"";position:absolute;left:2px;top:7px;width:12px;height:6px;
    border-left:2.5px solid var(--brand);border-bottom:2.5px solid var(--brand);transform:rotate(-45deg)}
  .plan .btn{margin-top:28px;width:100%}
  .setup{margin-top:34px;background:var(--warn-soft);border:1px solid #f0d9c4;border-radius:12px;padding:20px 24px;
         font-size:15px;color:#6b3a12;line-height:1.6}
  .setup b{color:var(--warn)}

  /* ---------- demo / lead form ---------- */
  .demo{background:var(--ink);color:#fff;border-radius:24px;padding:56px;position:relative;overflow:hidden}
  .demo:before{content:"";position:absolute;width:520px;height:520px;right:-200px;top:-240px;border-radius:50%;
               background:radial-gradient(circle,rgba(14,124,104,.4) 0%,rgba(14,124,104,0) 70%)}
  .demo .inner{position:relative;z-index:2;display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}
  @media(max-width:900px){.demo{padding:36px 26px}.demo .inner{grid-template-columns:1fr;gap:34px}}
  .demo h2{color:#fff}
  .demo .sub{color:#a9bccd}
  .clips{display:flex;flex-direction:column;gap:12px}
  .clipcard{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:14px 16px}
  .clipcard.lead{border-color:rgba(61,220,182,.45)}
  .cliptop{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:3px}
  .clipname{font-weight:650;font-size:15.5px;color:#fff}
  .clipvoice{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--brand-glow);font-weight:700;white-space:nowrap}
  .clipdesc{font-size:13.5px;color:#a9bccd;margin-bottom:10px;line-height:1.5}
  .clipcard audio{width:100%;height:34px;display:block}
  .clipcard .broke{display:none;font-size:12.5px;color:#ffb4a2;margin-top:6px}
  .clipcard.broken .broke{display:block}
  .clipnote{font-size:12.5px;color:#9fb3c6;margin-top:14px;line-height:1.5}
  form{display:grid;gap:14px}
  .frow{display:grid;grid-template-columns:1fr 1fr;gap:14px}
  @media(max-width:560px){.frow{grid-template-columns:1fr}}
  input[type=text],input[type=tel],input[type=email],select,textarea{
    width:100%;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);color:#fff;
    border-radius:11px;padding:14px 16px;font-size:15.5px;font-family:inherit;transition:border .15s}
  input::placeholder,textarea::placeholder{color:#7d94a8}
  input:focus,select:focus,textarea:focus{outline:0;border-color:var(--brand-glow);background:rgba(255,255,255,.09)}
  select option{background:var(--ink);color:#fff}
  .formnote{font-size:13.5px;color:#9fb3c6;margin-top:4px}
  .msg{display:none;padding:15px 18px;border-radius:11px;font-size:15px;margin-top:6px;line-height:1.55}
  .msg.ok{display:block;background:rgba(61,220,182,.12);border:1px solid rgba(61,220,182,.32);color:#d6f5ec}
  .msg.bad{display:block;background:rgba(255,120,90,.12);border:1px solid rgba(255,120,90,.32);color:#ffd8cd}

  /* ---------- faq ---------- */
  details{border-bottom:1px solid var(--line);padding:15px 0}
  summary{font-weight:650;font-size:17.5px;cursor:pointer;list-style:none;display:flex;justify-content:space-between;
          align-items:center;gap:22px;min-height:44px}
  summary::-webkit-details-marker{display:none}
  summary:after{content:"";width:11px;height:11px;border-right:2.5px solid var(--brand);border-bottom:2.5px solid var(--brand);
                transform:rotate(45deg);flex:none;transition:transform .2s;margin-bottom:4px}
  details[open] summary:after{transform:rotate(-135deg);margin-bottom:0}
  details p{color:var(--body);margin-top:16px;max-width:74ch;font-size:16px}

  /* ---------- contact + legal ---------- */
  .contact-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:44px}
  @media(max-width:840px){.contact-grid{grid-template-columns:1fr}}
  .cc{background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:28px}
  .cc span{display:block;font-size:12.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--body-2);font-weight:700;margin-bottom:10px}
  .cc a,.cc p{font-size:17px;font-weight:650;color:var(--ink)}
  .cc a{display:inline-block;padding:12px 0;margin:-12px 0}
  .legal{font-size:14.5px;color:var(--body)}
  .legal h3{font-size:16.5px;color:var(--ink);margin:28px 0 8px}
  .legal p{margin-bottom:10px;max-width:80ch}
  .legal ul{margin:8px 0 14px 20px}
  .legal li{margin-bottom:6px}

  footer{background:var(--ink);color:#8fa4b8;padding:52px 0;font-size:14.5px}
  .foot{display:flex;justify-content:space-between;gap:22px;flex-wrap:wrap;align-items:center}
  footer a{color:#a9bccd;display:inline-block;padding:10px 0}
  footer a:hover{color:#fff}

  .reveal{opacity:0;transform:translateY(22px);transition:opacity .6s ease,transform .6s ease}
  .reveal.on{opacity:1;transform:none}
  @media(prefers-reduced-motion:reduce){.reveal{opacity:1;transform:none}.step{opacity:1}}

  .post{max-width:74ch;margin:0 auto;padding:70px 0 20px}
  .post h1{font-size:clamp(30px,5vw,44px);margin-bottom:14px}
  .post .meta{color:var(--body-2);font-size:14.5px;margin-bottom:34px;padding-bottom:26px;border-bottom:1px solid var(--line)}
  .post h2{font-size:26px;margin:38px 0 12px}
  .post h3{font-size:20px;margin:28px 0 10px}
  .post p{margin-bottom:16px;color:var(--body);font-size:17px;line-height:1.75}
  .post ul,.post ol{margin:0 0 18px 22px;color:var(--body);font-size:17px;line-height:1.75}
  .post li{margin-bottom:7px}
  .post strong{color:var(--ink)}
  .post table{width:100%;border-collapse:collapse;margin:22px 0;font-size:15.5px}
  .post th,.post td{border:1px solid var(--line);padding:10px 12px;text-align:left;color:var(--body)}
  .post th{background:var(--bg-alt);color:var(--ink);font-weight:650}
  .post td code{white-space:nowrap}
  /* Narrow phones: the One NZ table was 21px wider than the column. Let wide
     tables scroll sideways rather than run past the edge or wrap a dial code. */
  @media(max-width:560px){
    .post table{display:block;overflow-x:auto;-webkit-overflow-scrolling:touch}
    .post th,.post td{padding:8px 9px;font-size:14.5px}
  }
  .post .callout{margin:24px 0;padding:16px 18px;border:1px solid var(--line);
                 border-left:3px solid var(--brand);border-radius:10px;background:var(--bg-alt)}
  .post .callout.warn{border-left-color:var(--warn);background:var(--warn-soft)}
  .post .callout p:last-child,.post .callout ul:last-child{margin-bottom:0}
  .post .callout ul{margin:10px 0 0 18px}
  .post .src{font-size:14px;color:var(--body-2);margin-top:-8px}
  .post hr{border:0;border-top:1px solid var(--line);margin:38px 0}
  .post em{color:var(--body-2)}
  .post blockquote{border-left:3px solid var(--brand);padding-left:18px;margin:22px 0;color:var(--body-2)}
  .post .backlink{display:inline-block;margin-bottom:16px;padding:10px 0;font-size:14.5px}
  .postend{margin-top:44px;padding:26px 28px;background:var(--bg-alt);border:1px solid var(--line);border-radius:var(--r)}
  .postend p{margin:0;font-size:16px}
  .bloglist{max-width:74ch;margin:0 auto;padding:70px 0 30px}
  .bloglist h1{font-size:clamp(30px,5vw,42px);margin-bottom:12px}
  .bloglist .lede{color:var(--body);font-size:18px;margin-bottom:40px}
  .bcard{display:block;padding:26px 0;border-top:1px solid var(--line);text-decoration:none}
  .bcard:hover h2{color:var(--brand)}
  .bcard h2{font-size:22px;color:var(--ink);margin-bottom:8px;transition:color .15s}
  .bcard p{color:var(--body);font-size:16px;line-height:1.6}
  .bcard p.meta{font-size:13.5px;color:var(--body-2);margin-bottom:6px}
  .callbar{display:none}
  @media(max-width:840px){
    .callbar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:200;align-items:center;justify-content:center;
             background:var(--brand);color:#fff;font-weight:700;font-size:16.5px;padding:14px 16px calc(14px + env(safe-area-inset-bottom))}
    body{padding-bottom:64px}
  }
</style>`;

const SITE_NAV = `
<header>
  <div class="wrap nav">
    <a class="logo" href="/">Kestro <i>AI</i></a>
    <ul class="links">
      <li><a href="/#how">How it works</a></li>
      <li><a href="/#demo">Hear it</a></li>
      <li><a href="/#pricing">Pricing</a></li>
      <li><a href="/#faq">FAQ</a></li>
      <li><a href="/#start">Free trial</a></li>
      <li><a href="/blog">Blog</a></li>
      <li class="cta"><a class="btn" href="tel:+6498737227">Ring the demo line</a></li>
    </ul>
  </div>
</header>`;

const SITE_FOOT = `
<footer>
  <div class="wrap">
    <p>&copy; 2026 Kestro AI &middot; Auckland, New Zealand</p>
    <p><a href="/privacy">Privacy Policy</a> &middot; <a href="/terms">Terms</a> &middot; <a href="mailto:hello@kestro.co.nz">hello@kestro.co.nz</a> &middot; <a href="tel:+64273474600">027 347 4600</a></p>
  </div>
</footer>
<a class="callbar" href="tel:+6498737227">Ring the demo line &middot; 09 873 7227</a>`;

function esc(t){ return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

function nzDate(iso){
  try {
    const d = new Date(iso);
    return d.toLocaleDateString("en-NZ", { day:"numeric", month:"long", year:"numeric" });
  } catch { return iso; }
}

function blogIndex(){
  const cards = POSTS.map(p =>
    `<a class="bcard" href="/blog/${p.slug}"><h2>${esc(p.title)}</h2><p class="meta">${nzDate(p.updated || p.date)}${p.updated ? " (updated)" : ""}</p><p>${esc(p.blurb)}</p></a>`
  ).join("");
  return `<!DOCTYPE html><html lang="en-NZ"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Straight answers for NZ tradies — Kestro AI blog</title>
<meta name="description" content="Straight answers for New Zealand tradies on missed calls, call forwarding codes, and whether an AI receptionist is worth it.">
<meta name="theme-color" content="#0a1119">
<link rel="canonical" href="https://kestro.co.nz/blog">
<meta property="og:title" content="Straight answers for NZ tradies — Kestro AI blog">
<meta property="og:description" content="Missed calls, call forwarding codes, and whether an AI receptionist is worth it.">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_NZ">
<meta property="og:url" content="https://kestro.co.nz/blog">
${SHARE_META}
${BLOG_CSS}</head><body>${SITE_NAV}
<main class="wrap"><div class="bloglist">
<h1>Straight answers for NZ tradies</h1>
<p class="lede">No fluff, no gated PDFs. If a post talks you out of buying this, it's done its job.</p>
${cards}
</div></main>${SITE_FOOT}</body></html>`;
}

function blogPost(post){
  const ld = {
    "@context":"https://schema.org","@type":"BlogPosting",
    "headline": post.title, "description": post.description,
    "datePublished": post.date, "inLanguage":"en-NZ",
    ...(post.updated ? { "dateModified": post.updated } : {}),
    "author":{"@type":"Person","name":"Jaxon Humphrey"},
    "publisher":{"@type":"Organization","name":"Kestro AI"},
    "mainEntityOfPage":"https://kestro.co.nz/blog/" + post.slug
  };
  return `<!DOCTYPE html><html lang="en-NZ"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(post.seoTitle || post.title)} — Kestro AI</title>
<meta name="description" content="${esc(post.description)}">
<meta name="theme-color" content="#0a1119">
<link rel="canonical" href="https://kestro.co.nz/blog/${post.slug}">
<meta property="og:title" content="${esc(post.title)}">
<meta property="og:description" content="${esc(post.description)}">
<meta property="og:type" content="article">
<meta property="og:locale" content="en_NZ">
<meta property="og:url" content="https://kestro.co.nz/blog/${post.slug}">
${SHARE_META}
<script type="application/ld+json">${JSON.stringify(ld)}</script>
${BLOG_CSS}</head><body>${SITE_NAV}
<main class="wrap"><article class="post">
<a class="backlink" href="/blog">&larr; All posts</a>
<h1>${esc(post.title)}</h1>
<p class="meta">Jaxon Humphrey &middot; ${nzDate(post.date)}${post.updated ? ` &middot; <b>updated ${nzDate(post.updated)}</b>` : ""}</p>
${post.html}
<div class="postend">
<p><b>Kestro AI</b> answers the calls you miss and texts you the job — name, address and what's gone wrong. You keep your existing number. <a href="/try">Have a listen</a>, ring the demo line on <a href="tel:+6498737227">09 873 7227</a>, or ring me on <a href="tel:+64273474600">027 347 4600</a>.</p>
</div>
</article></main>${SITE_FOOT}</body></html>`;
}

/* ------------------------------------------------------------
   SECURITY HEADERS

   Sent on every page this Worker renders. In plain terms:
   - nosniff            stop browsers guessing file types
   - frame-ancestors    stop anyone embedding the site to fake it
   - HSTS               never load this site over plain HTTP again
   - CSP                only load code and images from our own domain

   'unsafe-inline' is here because the site's CSS and JS are written
   inline inside this file. That is a real weakening of the CSP and
   it is noted rather than hidden. Fixing it means moving styles and
   scripts into separate asset files.
   ------------------------------------------------------------ */
const SECURITY_HEADERS = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-frame-options": "DENY",
  "strict-transport-security": "max-age=31536000; includeSubDomains",
  "permissions-policy": "geolocation=(), camera=(), payment=(), usb=()",
  "content-security-policy": [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "media-src 'self'",
    "connect-src 'self' https://cloudflareinsights.com",
    "font-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; "),
};

/* ------------------------------------------------------------
   LEGAL PAGES

   Written to describe what the service ACTUALLY does. Anywhere a
   real-world fact is still missing it says so in the page rather
   than inventing one - a policy that describes a fictional company
   is worse than no policy.

   NOT reviewed by a lawyer. See /notes for what still needs filling in.
   ------------------------------------------------------------ */

// Everything here must stay true. If the stack changes, change this.
const SUBPROCESSORS = [
  ["Twilio",     "United States", "Phone numbers, call delivery, text messages"],
  ["Vapi",       "United States", "Runs the voice assistant during a call"],
  ["Anthropic",  "United States", "The language model that understands the caller"],
  ["ElevenLabs", "United States", "Turns the assistant's words into speech"],
  ["Soniox",     "United States", "Turns the caller's speech into text"],
  ["Cloudflare", "Global edge network, including Australia and the United States", "Hosts this website and the job-capture service"],
];

const LEGAL_UPDATED = "15 December 2026";
// Change this when the pages change - it feeds the sitemap.
const SITE_UPDATED = "2026-12-15";

/* Share preview. Most prospects first see the site as a link in a text
   message, and without these every preview was a bare URL. */
const OG_IMAGE = "https://kestro.co.nz/og.png";
const SHARE_META = `<meta property="og:site_name" content="Kestro AI">
<meta property="og:image" content="${OG_IMAGE}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Kestro AI - an AI phone receptionist for New Zealand plumbers and electricians">
<meta name="twitter:card" content="summary_large_image">`;

/* Jaxon's home address. Publishing it is optional for a NZ sole trader -
   NZBN + name + phone is normally enough to be identifiable. To take it
   back off the site, set this to null. Nothing else needs changing. */
const BUSINESS_ADDRESS = ""; // left off on purpose - a sole trader doesn't have to publish a home address
const addressLine = BUSINESS_ADDRESS ? `<br>${esc(BUSINESS_ADDRESS)}` : "";

function legalPage(title, description, slug, body){
  return `<!DOCTYPE html><html lang="en-NZ"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} — Kestro AI</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#0a1119">
${slug === "404"
  // A 404 must not claim a canonical URL (it used to say /404, a page that
  // does not exist) and must not be indexed.
  ? `<meta name="robots" content="noindex">`
  : `<link rel="canonical" href="https://kestro.co.nz/${slug}">
<meta property="og:title" content="${esc(title)} — Kestro AI">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_NZ">
<meta property="og:url" content="https://kestro.co.nz/${slug}">
${SHARE_META}`}
${BLOG_CSS}</head><body>${SITE_NAV}
<main class="wrap"><article class="post">
<a class="backlink" href="/">&larr; Back to Kestro</a>
<h1>${esc(title)}</h1>
${slug === "404" ? "" : `<p class="meta">Last updated ${LEGAL_UPDATED}</p>`}
${body}
</article></main>${SITE_FOOT}</body></html>`;
}

const SUBPROCESSOR_TABLE = `<table style="width:100%;border-collapse:collapse;margin:18px 0;font-size:15px">
<thead><tr>
<th style="text-align:left;padding:8px;border-bottom:2px solid currentColor">Provider</th>
<th style="text-align:left;padding:8px;border-bottom:2px solid currentColor">Where it processes</th>
<th style="text-align:left;padding:8px;border-bottom:2px solid currentColor">What it does</th>
</tr></thead><tbody>
${SUBPROCESSORS.map(([n,w,d]) =>
  `<tr><td style="padding:8px;border-bottom:1px solid rgba(128,128,128,.25)"><b>${n}</b></td>` +
  `<td style="padding:8px;border-bottom:1px solid rgba(128,128,128,.25)">${w}</td>` +
  `<td style="padding:8px;border-bottom:1px solid rgba(128,128,128,.25)">${d}</td></tr>`
).join("")}
</tbody></table>`;

const PRIVACY_HTML = `
<p>This explains what Kestro AI does with personal information. It is written in plain English
rather than legal language, and it describes what the service actually does today — not what it
might do later.</p>

<h2>Who runs Kestro</h2>
<p>Kestro AI is operated by <b>Jaxon Humphrey</b>, a sole trader based in Auckland, New Zealand.
NZBN <b>9429053898968</b>, trading as Kestro AI.</p>
<p>Contact: <a href="tel:+64273474600">027 347 4600</a> &middot; <a href="mailto:hello@kestro.co.nz">hello@kestro.co.nz</a>${addressLine}</p>

<h2>Two different kinds of information</h2>
<p>This matters, because the rules are different for each.</p>
<p><b>1. Information about our own customers.</b> If you are a tradesperson who contacts Kestro or
signs up, we decide what to do with your details and we are responsible for them.</p>
<p><b>2. Information about <i>your</i> customers.</b> When our assistant answers a call for a
business, it collects details about the person calling. That information belongs to the business,
not to us. We only handle it to deliver the service, and we act on that business's instructions.</p>

<h2>What we collect</h2>
<p><b>From businesses who contact us:</b> name, mobile number, business name and trade, plus
anything you tell us in a message or on a call.</p>
<p><b>From people who ring a business using Kestro:</b> their name, the phone number they rang
from, the address of the job, a description of the problem, and a written transcript of the call.
No audio recording is kept.</p>
<p><b>Personal callers:</b> if a business gives us the names and numbers of friends or family so
their calls are handled as personal rather than as jobs, we keep those names and numbers only for
that purpose, and delete them when the business asks or leaves.</p>
<p><b>People who ring our demo line (09 873 7227):</b> the number you rang from, what you said
on the call, and a written transcript. If you rang from a New Zealand mobile, the job details the
assistant took are texted back to that mobile so you can see what a business would get, and
Jaxon gets a copy so he knows who tried it. If you ask about Kestro and leave your details, Jaxon
gets those by text so he can ring you, and you get one short thank-you text. We send no more than
a few texts a day to any one number from the demo line, and never marketing.</p>
<p><b>Text replies:</b> if you reply to a text from Kestro, the reply comes to us. Businesses'
won/lost/not-a-job replies are recorded against the job; anything else is passed on to Jaxon.</p>
<p><b>From this website:</b> standard server logs created by our hosting provider, such as IP
address and browser type, used to keep the site working and secure. We also use
<b>Cloudflare Web Analytics</b> to count visits and see which pages are used. It sets no cookies,
does not track you across other sites, and does not identify you.</p>

<h2>Calls: we keep the words, not the voice</h2>
<p><b>We do not keep audio recordings of calls.</b> Audio recording is switched off on our
assistants. What we keep is a written transcript of what was said.</p>
<p><b>The assistant's opening sentence says that it is an AI assistant and that the call is
transcribed</b> — before the caller says anything. Nobody is transcribed without being told, and
nobody is left thinking they are talking to a person.</p>
<p>Transcripts are used to create the job details sent to the business, to check the assistant is
working correctly and handling emergencies properly, and as a record if there is ever a dispute
about what was said on a call.</p>

<h2>Why we collect it</h2>
<ul>
<li>To answer calls and pass job details to the business</li>
<li>To respond to enquiries about Kestro</li>
<li>To keep the service working, secure and accurate</li>
<li>To meet our legal obligations</li>
</ul>
<p>We do not sell personal information. We do not use it to train AI models.</p>

<h2>Who else handles it</h2>
<p>Delivering the service means passing information to other companies. <b>Most of them process it
outside New Zealand, mainly in the United States.</b> We cannot provide the service without doing
this.</p>
${SUBPROCESSOR_TABLE}
<p>Each provider is bound by its own privacy terms. Information may also be disclosed where the
law requires it.</p>

<h2>How long we keep it</h2>
<table style="width:100%;border-collapse:collapse;margin:16px 0;font-size:15px">
<tbody>
<tr><td style="padding:8px;border-bottom:1px solid rgba(128,128,128,.25)"><b>Audio recordings</b></td>
<td style="padding:8px;border-bottom:1px solid rgba(128,128,128,.25)">Not kept. Recording is switched off.</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid rgba(128,128,128,.25)"><b>Call transcripts</b></td>
<td style="padding:8px;border-bottom:1px solid rgba(128,128,128,.25)">Held in our call logs with Vapi for up to <b>90 days</b>, then deleted.</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid rgba(128,128,128,.25)"><b>Job details texted to a business</b></td>
<td style="padding:8px;border-bottom:1px solid rgba(128,128,128,.25)">Sent to the business's phone. Once delivered it is theirs, on their device, and outside our control. Twilio, which delivers the texts, also keeps a log of each message on its own schedule.</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid rgba(128,128,128,.25)"><b>Enquiries from this website</b></td>
<td style="padding:8px;border-bottom:1px solid rgba(128,128,128,.25)">Sent to Jaxon by text and email. Kept while we are in contact with you, and deleted within <b>24 months</b> afterwards.</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid rgba(128,128,128,.25)"><b>Service and error logs</b></td>
<td style="padding:8px;border-bottom:1px solid rgba(128,128,128,.25)">Held by Cloudflare for a short operational period, typically days rather than months.</td></tr>
</tbody></table>
<p>You can ask us to delete information sooner. Ring <a href="tel:+64273474600">027 347 4600</a> or email
<a href="mailto:hello@kestro.co.nz">hello@kestro.co.nz</a> and we will, unless we are legally required to keep it.</p>
<p>Be aware that deleting something from our systems does not instantly remove every copy
everywhere. Backups held by our providers expire on their own schedules, and a job already texted
to a business sits on their phone.</p>

<h2>How it is protected</h2>
<ul>
<li>The whole site and all connections use HTTPS encryption</li>
<li>Account credentials (Twilio, email) are stored as encrypted secrets, not in the website's code</li>
<li>The job-capture service is protected by a secret token, and text replies are only accepted when they carry Twilio's signature</li>
<li>Texts from the demo line and the website form are capped per number and per visitor each day</li>
<li>Access is limited to the operator of Kestro</li>
</ul>
<p>No system is perfectly secure, and we will not pretend otherwise. Kestro has <b>not</b> been
independently security tested or certified, and we do not claim SOC 2, ISO 27001 or any other
certification.</p>

<h2>Your rights</h2>
<p>Under the <b>Privacy Act 2020</b> you can ask to see the personal information we hold about you,
and ask us to correct it if it is wrong. Ring <a href="tel:+64273474600">027 347 4600</a> or email
<a href="mailto:hello@kestro.co.nz">hello@kestro.co.nz</a> and we will respond within 20 working days.</p>
<p>If the information was collected during a call to a business using Kestro, that business
controls it. We will help them respond, and we will tell you who to contact.</p>

<h2>If something goes wrong</h2>
<p>If personal information is lost or accessed when it should not have been, we will assess whether
it is likely to cause serious harm. If it is, we will notify the <b>Office of the Privacy
Commissioner</b> and the people affected, as the Privacy Act requires.</p>

<h2>Complaints</h2>
<p>Ring us first on <a href="tel:+64273474600">027 347 4600</a> or email <a href="mailto:hello@kestro.co.nz">hello@kestro.co.nz</a>. If you are not satisfied you can
complain to the Office of the Privacy Commissioner at
<a href="https://www.privacy.org.nz" rel="noopener">privacy.org.nz</a> or 0800 803 909.</p>

<h2>Cookies and tracking</h2>
<p><b>This website sets no cookies and uses no advertising trackers.</b> The only analytics is
Cloudflare Web Analytics, which counts page views without cookies and without identifying you.
Nothing is set that would require a consent banner. If that changes, this page will be updated and
a cookie consent control will be added first.</p>

<h2>Changes</h2>
<p>If this policy changes, the date at the top changes. Significant changes affecting existing
customers will be notified directly.</p>

<div style="margin-top:34px;padding:16px 18px;border:1px solid rgba(128,128,128,.35);border-radius:8px">
<p style="margin:0"><b>Honest note.</b> This policy describes Kestro's real data flows and is
accurate to the best of our knowledge. It has <b>not yet been reviewed by a lawyer</b>, and will be
before Kestro takes on paying customers.</p>
</div>`;

const TERMS_HTML = `
<p>These are the terms for using Kestro AI. Plain English on purpose.</p>

<h2>Who you are dealing with</h2>
<p>Kestro AI is operated by <b>Jaxon Humphrey</b>, sole trader, Auckland, New Zealand.
NZBN <b>9429053898968</b>. Contact <a href="tel:+64273474600">027 347 4600</a> &middot; <a href="mailto:hello@kestro.co.nz">hello@kestro.co.nz</a>${addressLine}</p>

<h2>What the service does</h2>
<p>Kestro answers calls you do not answer. It takes the caller's name, contact number, address and
a description of the problem, and sends those details to you by text message.</p>
<p>Your own phone rings first on every call. Kestro only answers if you do not. <b>Your phone
number does not change.</b></p>

<h2>What it does not do</h2>
<ul>
<li>It does <b>not</b> book, confirm or schedule appointments</li>
<li>It does <b>not</b> quote prices or agree costs</li>
<li>It does <b>not</b> give technical or trade advice, or diagnose faults</li>
<li>It does <b>not</b> replace emergency services</li>
</ul>
<p>You remain responsible for ringing customers back, confirming jobs, quoting and doing the work.</p>

<h2>Emergencies</h2>
<p>Where a caller describes fire, smoke, gas, a downed powerline or an electric shock, the assistant
tells them to ring 111 and does not take a booking.</p>
<p><b>Kestro is an answering service, not an emergency service.</b> It cannot guarantee that every
call will be correctly identified as an emergency. Anyone with a genuine emergency must contact
emergency services directly.</p>

<h2>It is an AI, and it can get things wrong</h2>
<p>The assistant is software. It can mishear an address, misjudge how urgent something is, or
capture a detail incorrectly. <b>Always check the details before acting on them.</b> It never
claims to be a person.</p>

<h2>What you agree to do</h2>
<ul>
<li>Give us a <b>mobile</b> number for job alerts — text messages cannot be delivered to landlines</li>
<li>Set up and maintain call diversion on your own phone</li>
<li>Tell us promptly if your alert number or business details change</li>
<li>Not use the service for anything unlawful</li>
</ul>

<h2>The free trial</h2>
<p>New customers get a free trial of <b>14 days or their first 20 answered calls, whichever comes
later</b>, starting the day the assistant first answers a call for you.</p>
<p><b>Nothing happens automatically at the end of it.</b> We do not take card details, there is no
subscription running in the background, and you are not charged unless you tell us in writing —
a text or an email is fine — that you want to continue, and on which plan.</p>
<p>If we have not heard from you by the end of the trial, we turn the assistant off and invoice
you nothing. You can ask us to carry on later.</p>
<p>There is <b>no setup fee</b>.</p>

<h2>Guarantee</h2>
<p>If the assistant doesn't catch at least one real job for you in the first 30 days of paid
service, your first paid month is free.</p>

<h2>Payment</h2>
<p>Plan fees are invoiced monthly in advance and payable within 7 days by bank transfer.</p>
<p>Kestro is <b>not currently registered for GST</b>, and no GST is charged.</p>
<p>If an invoice is more than 14 days overdue we may suspend the service after telling you.</p>

<h2>Cancelling</h2>
<p><b>Either of us may end this at any time, for any reason, with no notice period and no
penalty.</b> You turn the service off by removing the call diversion from your phone. Fees already
paid for the current month are not refunded, and nothing further is charged.</p>

<h2>Limits of liability</h2>
<p>We provide the service with reasonable care and skill, but <b>we do not guarantee that every
call will be answered, that every detail will be captured accurately, or that the service will be
available without interruption.</b> It depends on third-party telephone and software providers.</p>
<p><b>Our total liability for any and all claims is limited to the total fees you have paid in the
three months before the claim arose.</b></p>
<p>We are not liable for indirect or consequential loss, including lost profits, lost jobs, lost
customers or damage to reputation.</p>
<p>Nothing here limits any right you have under the <b>Consumer Guarantees Act 1993</b> or the
<b>Fair Trading Act 1986</b> that cannot lawfully be limited.</p>

<h2>Your customers' information</h2>
<p>Information collected when the assistant answers your calls belongs to you. We handle it only to
deliver the service. See the <a href="/privacy">Privacy Policy</a> for who processes it and where.</p>

<h2>Call allowances</h2>
<p>Each plan includes answered calls per calendar month: Solo 60, Busy 150, Crew 300, Founding 60.
A call counts when the assistant answers it and it lasts 15 seconds or more, unless it is spam or a
wrong number. Calls you answer yourself never count. We text you when you reach 80% and 100% of
your allowance. Calls over the allowance are $1 each, invoiced the following month, but your total
for the month will never be more than the fee for the next plan up; if it would be, you pay that
plan's fee instead. Crew is for one trade business's normal calls on up to three numbers, not
reselling or call centres.</p>

<h2>Changes</h2>
<p>We may change the plan fee by giving 30 days' notice in writing. If you do not accept the change
you may cancel before it takes effect.</p>
<p><b>Founding-customer price.</b> If you are one of the first ten customers on the $99 founding
price, for 60 answered calls a month, we will not increase that price for as long as you remain a
customer. Calls over 60 are charged as above, and your total for a month is never more than $199.</p>

<h2>General</h2>
<p>These terms are governed by New Zealand law.</p>

<div style="margin-top:34px;padding:16px 18px;border:1px solid rgba(128,128,128,.35);border-radius:8px">
<p style="margin:0"><b>Honest note.</b> These terms have <b>not yet been reviewed by a lawyer</b>.
They describe how the service actually works, and will be reviewed before Kestro takes on paying
customers.</p>
</div>`;

const NOTFOUND_HTML = `
<p>That page does not exist. It may have moved, or the link may be wrong.</p>
<p>Useful places to go instead:</p>
<ul>
<li><a href="/">The main page</a> — what Kestro does</li>
<li><a href="/try">Hear the assistant</a> — two short clips</li>
<li><a href="/blog">The blog</a></li>
<li><a href="/privacy">Privacy Policy</a> &middot; <a href="/terms">Terms</a></li>
</ul>
<p>Or ring me directly on <a href="tel:+64273474600">027 347 4600</a>.</p>`;

function htmlResponse(body, status){
  return new Response(body, { status: status || 200, headers: {
    "content-type":"text/html;charset=utf-8",
    "cache-control":"public, max-age=600",
    ...SECURITY_HEADERS
  }});
}

/* ------------------------------------------------------------
   FRONT DOOR

   Every request now comes through here first (assets.run_worker_first in
   wrangler.jsonc), so three things are guaranteed in one place:

   1. Plain http:// is upgraded to https://. Before this, http://kestro.co.nz
      served every page - including the callback form - unencrypted, with a
      200. HSTS only protects people who have already visited over HTTPS once.
   2. www.kestro.co.nz goes to kestro.co.nz. It previously did not resolve at
      all, so anyone who typed www got a browser error.
   3. Security headers go on every response, including /try, the audio clips
      and the share image. Static files used to be served straight from the
      asset store and skipped the Worker, so /try had no CSP, no HSTS and no
      clickjacking protection.
   ------------------------------------------------------------ */
const CANONICAL_HOST = "kestro.co.nz";

function withSecurityHeaders(res) {
  const out = new Response(res.body, res);
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
    if (!out.headers.has(k)) out.headers.set(k, v);
  }
  return out;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";

    if (!local && (url.protocol === "http:" || url.hostname === "www." + CANONICAL_HOST)) {
      url.protocol = "https:";
      url.hostname = CANONICAL_HOST;
      // 308 keeps a POST a POST; 301 is the normal permanent move for pages.
      const code = request.method === "GET" || request.method === "HEAD" ? 301 : 308;
      return Response.redirect(url.toString(), code);
    }

    return withSecurityHeaders(await route(request, env, ctx));
  },

  // Runs on the cron in wrangler.jsonc. See healthCheck() below.
  async scheduled(event, env, ctx) {
    ctx.waitUntil(healthCheck(env));
  },
};

async function route(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === "/api/lead" && request.method === "POST") {
      return handleLead(request, env, ctx);
    }

    if (url.pathname === "/robots.txt") {
      return new Response(
        "User-agent: *\nAllow: /\nSitemap: https://kestro.co.nz/sitemap.xml\n",
        { headers: { "content-type": "text/plain" } }
      );
    }

    // ---- Vapi job capture -------------------------------------------------
    // The voice assistant calls this at the end of a call. It builds the job
    // text and sends it via the Twilio credentials already configured on this
    // Worker, so there is no separate automation platform to keep alive.
    //
    // The token is in the path so it can be set in Vapi's server URL with no
    // extra header config. Rotate it with `npx wrangler secret put JOB_TOKEN`
    // and update the URLs in Vapi and Twilio (see tokenOk below).
    // Twilio posts inbound texts here - W/L/N feedback on a job, or a reply
    // from a client that gets forwarded on.
    if (url.pathname.startsWith("/api/sms/") && request.method === "POST") {
      const token = url.pathname.slice("/api/sms/".length);
      if (!tokenOk(env, token)) return json({ error: "nope" }, 403);
      // Only Twilio can post here: it signs every webhook with the account's
      // auth token. Anything without a valid signature is refused.
      if (!(await twilioSignatureOk(request, env))) return json({ error: "bad signature" }, 403);
      return handleInboundSms(request, env);
    }

    // Vapi end-of-call report. Tells you when someone used the live demo.
    if (url.pathname.startsWith("/api/demo/") && request.method === "POST") {
      const token = url.pathname.slice("/api/demo/".length);
      if (!tokenOk(env, token)) return json({ error: "nope" }, 403);
      return handleDemoReport(request, env, ctx);
    }

    // Vapi asks which assistant should answer an inbound call. This is what
    // makes the friends-and-family list work. Same token as the job hook.
    if (url.pathname.startsWith("/api/vapi/") && request.method === "POST") {
      if (!tokenOk(env, url.pathname.slice("/api/vapi/".length))) return json({ error: "nope" }, 403);
      let body;
      try { body = await request.json(); } catch { return json({ error: "bad json" }, 400); }
      const type = body?.message?.type;
      if (type === "end-of-call-report") {
        try { return json({ ok: true, ...(await handleNoCaptureReport(body, env)) }); }
        catch (err) { console.error("END-OF-CALL FAILED:", String(err)); return json({ ok: false }); }
      }
      if (type !== "assistant-request") return json({ ok: true, ignored: type || "unknown" });
      try {
        return json(handleAssistantRequest(body));
      } catch (err) {
        // Never leave a caller with dead air: fall back to the normal assistant.
        console.error("ASSISTANT-REQUEST FAILED:", String(err));
        return json({ assistantId: DEFAULT_LINE.assistantId });
      }
    }

    if (url.pathname.startsWith("/api/job/") && request.method === "POST") {
      const token = url.pathname.slice("/api/job/".length);
      if (!tokenOk(env, token)) return json({ error: "nope" }, 403);
      return handleJobCapture(request, env, ctx);
    }

    if (url.pathname === "/blog" || url.pathname === "/blog/") {
      return htmlResponse(blogIndex());
    }

    if (url.pathname.startsWith("/blog/")) {
      const slug = url.pathname.slice(6).replace(/\/$/, "");
      const post = POSTS.find((p) => p.slug === slug);
      if (post) return htmlResponse(blogPost(post));
      return htmlResponse(
        legalPage("Page not found", "That page does not exist on kestro.co.nz.", "404", NOTFOUND_HTML),
        404);
    }

    if (url.pathname === "/demo" || url.pathname === "/demo/") {
      return Response.redirect(new URL("/#demo", url).toString(), 301);
    }

    // Shareable live demo. /try is the link you text people and the one in the
    // sitemap, so /try has to be the URL that actually serves the page.
    //
    // It used to 302 to /try.html, which meant the real page lived at a URL
    // nothing linked to, the sitemap pointed at a redirect, and the page's own
    // canonical tag pointed back at that redirect. Crawlers get to choose in
    // that situation and a 302 passes nothing on. The page is now
    // public/try/index.html, which Cloudflare's asset handling serves at /try
    // directly with a 200, so there is one URL and no redirect at all.
    //
    // Anyone holding the old link still gets there, permanently this time.
    if (url.pathname === "/try.html") {
      return Response.redirect(new URL("/try", url).toString(), 301);
    }

    if (url.pathname === "/privacy" || url.pathname === "/privacy/") {
      return htmlResponse(legalPage(
        "Privacy Policy",
        "What Kestro AI does with personal information, who processes it, and where. Written in plain English.",
        "privacy", PRIVACY_HTML));
    }

    if (url.pathname === "/terms" || url.pathname === "/terms/") {
      return htmlResponse(legalPage(
        "Terms of Service",
        "The terms for using Kestro AI — what the service does, what it does not do, and the limits of our liability.",
        "terms", TERMS_HTML));
    }

    if (url.pathname === "/sitemap.xml") {
      return new Response(
        '<?xml version="1.0" encoding="UTF-8"?>' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
        "<url><loc>https://kestro.co.nz/</loc><lastmod>" + SITE_UPDATED + "</lastmod><priority>1.0</priority></url>" +
        "<url><loc>https://kestro.co.nz/try</loc><lastmod>" + SITE_UPDATED + "</lastmod><priority>0.9</priority></url>" +
        "<url><loc>https://kestro.co.nz/blog</loc><lastmod>" + SITE_UPDATED + "</lastmod><priority>0.8</priority></url>" +
        "<url><loc>https://kestro.co.nz/privacy</loc><lastmod>" + SITE_UPDATED + "</lastmod><priority>0.3</priority></url>" +
        "<url><loc>https://kestro.co.nz/terms</loc><lastmod>" + SITE_UPDATED + "</lastmod><priority>0.3</priority></url>" +
        POSTS.map((p) => "<url><loc>https://kestro.co.nz/blog/" + p.slug + "</loc><lastmod>" + (p.updated || p.date) + "</lastmod><priority>0.7</priority></url>").join("") +
        "</urlset>",
        { headers: { "content-type": "application/xml" } }
      );
    }

    // The home page, and only the home page.
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(HOME_HTML, {
        headers: {
          "content-type": "text/html;charset=utf-8",
          "cache-control": "public, max-age=300",
          ...SECURITY_HEADERS,
        },
      });
    }

    // Static files: /try, the audio clips, the share image. With
    // run_worker_first these reach the Worker first, so hand them to the
    // asset store and let the front door add headers on the way out.
    if (env && env.ASSETS && (request.method === "GET" || request.method === "HEAD")) {
      const asset = await env.ASSETS.fetch(request);
      if (asset.status === 200 && url.pathname.startsWith("/audio/")) return withByteRanges(request, asset);
      if (asset.status !== 404) return asset;
    }

    // Anything else is genuinely missing. Previously this returned the home
    // page for every unknown URL, which meant search engines saw dozens of
    // duplicate copies of it and nobody ever got told a link was broken.
    return htmlResponse(
      legalPage("Page not found", "That page does not exist on kestro.co.nz.", "404", NOTFOUND_HTML),
      404
    );
}

/* iPhones won't play audio unless the server answers "Range" requests
   with just the bytes asked for (206 Partial Content). Cloudflare's asset
   store always sends the whole file, so the clips are sliced here. */
async function withByteRanges(request, asset) {
  const buf = await asset.arrayBuffer();
  const size = buf.byteLength;
  const headers = new Headers(asset.headers);
  headers.set("accept-ranges", "bytes");
  headers.delete("content-length");
  const range = request.headers.get("range");
  const head = request.method === "HEAD";
  if (!range) {
    headers.set("content-length", String(size));
    return new Response(head ? null : buf, { status: 200, headers });
  }
  const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  let start, end;
  if (m && m[1] !== "") {
    start = parseInt(m[1], 10);
    end = m[2] !== "" ? Math.min(parseInt(m[2], 10), size - 1) : size - 1;
  } else if (m && m[2] !== "") {
    const n = parseInt(m[2], 10);   // "bytes=-500" = the last 500 bytes
    start = Math.max(0, size - n);
    end = size - 1;
  }
  if (start === undefined || isNaN(start) || start > end || start >= size) {
    headers.set("content-range", "bytes */" + size);
    return new Response(null, { status: 416, headers });
  }
  headers.set("content-range", "bytes " + start + "-" + end + "/" + size);
  headers.set("content-length", String(end - start + 1));
  return new Response(head ? null : buf.slice(start, end + 1), { status: 206, headers });
}

/* FAQ structured data, built from the FAQ on the page itself so the two
   can never disagree. */
const HOME_HTML = (() => {
  const strip = (h) => h.replace(/<[^>]+>/g, "").replace(/&mdash;/g, "-").replace(/&amp;/g, "&")
    .replace(/&[a-z]+;/g, " ").replace(/\s+/g, " ").trim();
  const items = [];
  const re = /<details[^>]*>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g;
  let m;
  while ((m = re.exec(HTML))) {
    items.push({ "@type": "Question", "name": strip(m[1]),
      "acceptedAnswer": { "@type": "Answer", "text": strip(m[2]) } });
  }
  if (!items.length) return HTML;
  const ld = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": items })
    .replace(/</g, "\\u003c");
  return HTML.replace("</head>", '<script type="application/ld+json">' + ld + "</script>\n</head>");
})();

/* ------------------------------------------------------------
   DAILY HEALTH CHECK

   Runs itself every morning. Texts you ONLY when something needs
   doing - a silent morning means everything is fine.

   The failure it exists to prevent: Twilio or Vapi running dry
   mid-month, so a client's calls quietly stop working and you find
   out from an angry phone call instead of from your own system.
   ------------------------------------------------------------ */

// Warn below this. A month of one client is roughly $5-10 of Twilio.
const TWILIO_LOW_BALANCE = 10;

async function twilioBalance(env) {
  const sid   = (env.TWILIO_ACCOUNT_SID || "").trim();
  const token = (env.TWILIO_AUTH_TOKEN  || "").trim();
  if (!sid || !token) return { ok: false, why: "twilio secrets missing" };

  const res = await fetch(
    "https://api.twilio.com/2010-04-01/Accounts/" + sid + "/Balance.json",
    { headers: { Authorization: "Basic " + btoa(sid + ":" + token) } }
  );
  if (!res.ok) return { ok: false, why: "Twilio " + res.status };

  const b = await res.json();
  const amount = parseFloat(b.balance);
  return { ok: true, amount: isNaN(amount) ? null : amount, currency: b.currency || "USD" };
}

async function healthCheck(env) {
  const problems = [];

  // 1. Twilio balance - the thing most likely to silently kill the service
  try {
    const bal = await twilioBalance(env);
    if (!bal.ok) {
      problems.push("Cannot read Twilio balance (" + bal.why + ")");
    } else if (bal.amount !== null && bal.amount < TWILIO_LOW_BALANCE) {
      problems.push(
        "Twilio balance is " + bal.currency + " " + bal.amount.toFixed(2) +
        ". Top it up - texts stop when it hits zero."
      );
    }
  } catch (err) {
    problems.push("Twilio balance check failed: " + String(err?.message ?? err));
  }

  // 2. Are the secrets the job pipeline needs actually present and shaped right?
  const sid  = (env.TWILIO_ACCOUNT_SID  || "").trim();
  const from = (env.TWILIO_FROM_NUMBER  || "").trim();
  const own  = (env.OWNER_PHONE_NUMBER  || "").trim();

  if (!/^AC[0-9a-f]{32}$/i.test(sid)) problems.push("TWILIO_ACCOUNT_SID looks wrong - should be AC + 32 characters.");
  if (!/^\+\d{8,15}$/.test(from))     problems.push("TWILIO_FROM_NUMBER is not a valid number: \"" + from.slice(0, 30) + "\"");
  if (!/^\+\d{8,15}$/.test(own))      problems.push("OWNER_PHONE_NUMBER is not a valid number: \"" + own.slice(0, 30) + "\"");
  if (String(env.JOB_TOKEN || "").length < 16) problems.push("JOB_TOKEN secret is missing or too short - Vapi and Twilio webhooks are all being refused.");
  if (!(env.TWILIO_AUTH_TOKEN || "").trim()) problems.push("TWILIO_AUTH_TOKEN is missing - texts cannot be sent and text replies are refused.");

  // 3. Every client must have a mobile. NZ landlines cannot receive SMS.
  for (const [name, num] of Object.entries(CLIENTS)) {
    if (!/^\+642\d{7,9}$/.test(num)) {
      problems.push("Client \"" + name + "\" has " + num + " - that is not an NZ mobile, so their jobs will silently fail.");
    }
  }

  if (!problems.length) {
    console.log("HEALTH: all clear", new Date().toISOString());
    return;
  }

  console.warn("HEALTH PROBLEMS:", JSON.stringify(problems));

  const body = toGsm(
    "KESTRO - needs a look\n\n" +
    problems.map((p, i) => (i + 1) + ". " + p).join("\n\n") +
    "\n\n(Daily check. Silence means all good.)"
  );

  // Email first: when Twilio runs out of money or is suspended, a text
  // warning can't be sent - which is exactly when it matters most.
  const emailed = await sendAlertEmail(env, "Kestro needs a look - " + problems.length + " problem" + (problems.length > 1 ? "s" : ""), body);

  try {
    await sendSMS(env, body);
  } catch (err) {
    console.error("HEALTH ALERT COULD NOT TEXT:", String(err), emailed ? "(emailed instead)" : "(no email set - ALERT_EMAIL_TO)");
  }
}

/* ------------------------------------------------------------
   Demo request handler
   ------------------------------------------------------------ */
async function handleLead(request, env, ctx) {
  // Two kinds of caller:
  //   - the page's own fetch(), which sends JSON and wants JSON back
  //   - a plain browser form POST, which happens when JavaScript is off,
  //     blocked, still loading, or has thrown. That one wants a page back.
  //
  // The forms used to carry no method at all, which means the browser default:
  // GET. With JS unavailable, submitting put the visitor's name and mobile
  // number straight into the URL, where it lands in history, in any logs along
  // the way, and in the Referer header of whatever they clicked next. They are
  // POST now, and this handler accepts the resulting form body.
  const ctype = (request.headers.get("content-type") || "").toLowerCase();
  const isForm = ctype.includes("application/x-www-form-urlencoded")
              || ctype.includes("multipart/form-data");

  const RING = "<a href=\"tel:+64273474600\">027 347 4600</a>";
  const refuse = (heading, msg, status, code) => isForm
    ? leadPage(heading, "<p>" + msg + " <a href=\"/#start\">Go back and try again</a>, or ring me on " + RING + ".</p>", status)
    : json({ error: code }, status);

  // Only our own pages may post here. A browser always sends Origin (or at
  // least Referer) on a form POST, so a form on someone else's site, or a
  // script that sends neither, is refused. localhost is allowed only when the
  // Worker itself is running on localhost (wrangler dev).
  const reqHost = new URL(request.url).hostname;
  const devHost = reqHost === "localhost" || reqHost === "127.0.0.1";
  const okSite = (u) => {
    try {
      const h = new URL(u).hostname;
      if (h === "kestro.co.nz" || h === "www.kestro.co.nz") return true;
      return devHost && (h === "localhost" || h === "127.0.0.1");
    } catch { return false; }
  };
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  if (origin ? !okSite(origin) : !(referer && okSite(referer))) {
    return json({ error: "nope" }, 403);
  }

  // Nothing legitimate is anywhere near this big.
  if (parseInt(request.headers.get("content-length") || "0", 10) > 4096) {
    return json({ error: "too big" }, 413);
  }

  let body;
  try {
    if (isForm) {
      const fd = await request.formData();
      body = {};
      for (const [k, v] of fd.entries()) body[k] = typeof v === "string" ? v : "";
    } else {
      body = await request.json();
    }
  } catch {
    return json({ error: "bad request" }, 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return json({ error: "bad request" }, 400);

  const clean = (v, max) => String(v == null ? "" : v).replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max || 80);

  // Honeypot: a hidden "website" box real people never see or fill in.
  // Bots fill every box. Pretend it worked and send nothing.
  if (clean(body.website)) {
    console.warn("LEAD HONEYPOT tripped");
    return isForm ? leadPage("Got it", "<p>Thanks - I'll be in touch.</p>", 200) : json({ ok: true });
  }

  // One visitor can't send more than a few in ten minutes.
  const ip = request.headers.get("cf-connecting-ip") || "";
  if (ip && !(await underCap(env, "lead", ip, LEADS_PER_IP, LEAD_WINDOW_SECS))) {
    console.warn("LEAD RATE LIMIT hit");
    return isForm
      ? leadPage("That's a few already",
          "<p>I've already had several requests from you in the last few minutes. Please ring me on " + RING + " instead.</p>", 429)
      : json({ error: "too many" }, 429);
  }

  // Server-side checks on every field. The page checks too, but anyone can
  // post here without the page.
  const rawName = String(body.name == null ? "" : body.name);
  const name    = clean(rawName, 80);
  const phoneIn = clean(body.phone, 32);
  const trade   = clean(body.trade, 20).toLowerCase();
  const network = clean(body.network, 20).toLowerCase();
  const source  = clean(body.source, 10).toLowerCase();

  if (!name || !phoneIn) return refuse("Something was missing", "I need your name and a mobile number to ring you back.", 400, "name and phone required");
  if (rawName.trim().length > 80 || name.length < 2 || !/^[\p{L}\p{M}][\p{L}\p{M} .'&()-]*$/u.test(name)) {
    return refuse("Check your name", "Just your name, please, in letters.", 400, "name looks wrong");
  }

  // NZ numbers only: 02x mobiles, or landlines, in 0... or +64 form.
  const digitsOnly = phoneIn.replace(/[\s().-]/g, "");
  if (!/^(\+64|0)[2-9]\d{6,9}$/.test(digitsOnly)) {
    return refuse("That number looks wrong", "That doesn't look like a New Zealand phone number.", 400, "phone looks wrong");
  }
  const phone = digitsOnly.startsWith("+64") ? digitsOnly : "+64" + digitsOnly.slice(1);

  const TRADES = { plumber: "Plumber", gasfitter: "Gasfitter", electrician: "Electrician", "appliance repair": "Appliance repair", other: "Other" };
  const NETWORKS = { spark: "Spark", "one nz": "One NZ", "2degrees": "2degrees", other: "Other" };
  if (!TRADES[trade]) return refuse("Pick your trade", "Choose your trade from the list.", 400, "trade looks wrong");
  if (!NETWORKS[network]) return refuse("Pick your network", "Choose your phone network from the list.", 400, "network looks wrong");
  const page = source === "try" ? "/try" : "home page";

  // ASCII only - a single smart quote would flip the SMS to UCS-2
  // and halve the characters per segment.
  const lines = [
    "NEW FREE TRIAL REQUEST - kestro.co.nz",
    "",
    name,
    phone,
    "",
    "Trade: " + TRADES[trade],
    "Network: " + NETWORKS[network],
    "From: " + page,
  ];
  const text = lines.join("\n");

  // Always log first. Observability is on, so even if every delivery channel
  // fails, the lead is recoverable from Cloudflare's Log Explorer.
  console.log("LEAD:", JSON.stringify({ name, phone, trade, network, page, at: new Date().toISOString() }));

  // Deliver it, and WAIT for the result.
  //
  // This used to fire-and-forget with ctx.waitUntil and return ok:true no matter
  // what — so if Twilio was unconfigured or failing, the visitor was told
  // "I'll ring you back shortly" and the lead vanished. A form that lies about
  // success is worse than one that visibly breaks: you never find out.
  let delivered = false;
  let failure = "not configured";

  try {
    await sendSMS(env, text);
    delivered = true;
  } catch (err) {
    failure = String(err && err.message ? err.message : err);
    console.error("LEAD SMS FAILED:", failure);
  }

  // A copy by email too, so every lead is kept somewhere longer than a
  // text thread or 7 days of logs. Counts as delivered if the text failed.
  try {
    const emailed = await sendAlertEmail(env, "New Kestro free trial request: " + name + " (" + TRADES[trade] + ")",
      text + "\n\nReceived " + new Date().toISOString() + " via kestro.co.nz");
    if (emailed) delivered = true;
  } catch (err) {
    console.warn("LEAD EMAIL FAILED:", String(err));
  }

  if (!delivered) {
    // Tell the visitor the truth so they ring instead of waiting on a callback
    // that was never queued.
    return isForm
      ? leadPage("That didn't send",
          "<p>Something went wrong at my end and I did not get your details. " +
          "Please ring me on <a href=\"tel:+64273474600\">027 347 4600</a> " +
          "&mdash; I answer it myself.</p>", 502)
      : json({ error: "delivery failed" }, 502);
  }

  return isForm
    ? leadPage("Got it",
        "<p>Your details are with me. I'll ring you back shortly, usually the same " +
        "day.</p><p>Nothing starts automatically and there is no card on file &mdash; " +
        "we'll set your greeting up together on the call, and your free trial begins " +
        "after that.</p><p><a href=\"/\">Back to kestro.co.nz</a></p>", 200)
    : json({ ok: true });
}

/* Plain-HTML reply for a no-JavaScript form POST. Keeps the visitor's details
   out of the URL entirely: they were in the request body, and this response is
   the end of it. noindex because it is a transactional page, not content. */
function leadPage(heading, bodyHtml, status) {
  return new Response(
    `<!DOCTYPE html><html lang="en-NZ"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${esc(heading)} — Kestro AI</title>
<style>
  body{margin:0;background:#0a1119;color:#e8eef4;
       font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
       display:flex;align-items:center;justify-content:center;min-height:100vh;padding:24px}
  .b{max-width:52ch}
  h1{font-size:28px;margin:0 0 14px;letter-spacing:-.02em}
  p{font-size:16.5px;line-height:1.65;color:#a9bccd;margin:0 0 14px}
  a{color:#3ddcb6}
</style></head><body><div class="b">
<h1>${esc(heading)}</h1>${bodyHtml}
</div></body></html>`,
    { status: status || 200,
      headers: { "content-type": "text/html; charset=utf-8", ...SECURITY_HEADERS } }
  );
}

async function sendSMS(env, message, toOverride) {
  const sid   = (env.TWILIO_ACCOUNT_SID || "").trim();
  const token = (env.TWILIO_AUTH_TOKEN  || "").trim();
  const from  = (env.TWILIO_FROM_NUMBER || "").trim();
  // Per-client routing. Falls back to OWNER_PHONE_NUMBER so existing callers
  // (the website lead form) keep working unchanged.
  const to    = (toOverride || env.OWNER_PHONE_NUMBER || "").trim();

  if (!sid || !token || !from || !to) throw new Error("missing twilio config");

  const form = new URLSearchParams({ To: to, From: from, Body: message });

  const res = await fetch(
    "https://api.twilio.com/2010-04-01/Accounts/" + sid + "/Messages.json",
    {
      method: "POST",
      headers: {
        Authorization: "Basic " + btoa(sid + ":" + token),
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: form.toString(),
    }
  );

  if (!res.ok) throw new Error("Twilio " + res.status + ": " + (await res.text()));
  return res.json();
}

/* The secret in the webhook URLs Vapi and Twilio call. It lives only in
   Cloudflare's secret store:
     npx wrangler secret put JOB_TOKEN
   If the secret is missing, every webhook is refused (fail closed). The value
   that used to be hard-coded here is in this repo's history: treat it as
   public, and use a NEW value when you set the secret. */
function tokenOk(env, given) {
  const want = String((env && env.JOB_TOKEN) || "");
  const got = String(given || "");
  if (want.length < 16) return false;
  if (got.length !== want.length) return false;
  let diff = 0;
  for (let i = 0; i < want.length; i++) diff |= want.charCodeAt(i) ^ got.charCodeAt(i);
  return diff === 0;
}

/* Twilio signs every webhook: HMAC-SHA1 of the full URL plus the POST
   parameters sorted by name, keyed with the account auth token, base64.
   https://www.twilio.com/docs/usage/security#validating-requests */
async function twilioSignatureOk(request, env) {
  const secret = env && env.TWILIO_AUTH_TOKEN;
  const sig = request.headers.get("x-twilio-signature") || "";
  if (!secret || !sig) return false;
  let params = [];
  try {
    const fd = await request.clone().formData();
    for (const [k, v] of fd.entries()) params.push([k, String(v)]);
  } catch { return false; }
  params.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  const data = request.url + params.map(([k, v]) => k + v).join("");
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-1" }, false, ["sign"]);
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data));
  const want = btoa(String.fromCharCode(...new Uint8Array(mac)));
  if (want.length !== sig.length) return false;
  let diff = 0;
  for (let i = 0; i < want.length; i++) diff |= want.charCodeAt(i) ^ sig.charCodeAt(i);
  return diff === 0;
}

/* Counters that stop one phone number or one visitor running up texts.

   underCap(env, kind, who, max, windowSecs) returns false once `who` has used
   `max` in the current window, and true (and counts one) otherwise.

   Where it keeps the count:
   - env.LIMITS, a Workers KV namespace, if it is bound (see README, "Deploy
     checklist"). Shared by every Cloudflare data centre, so it holds across
     the whole country. KV's free tier covers this easily.
   - Otherwise Cloudflare's edge cache. Free and needs no setup, but each data
     centre counts separately, so it is best-effort.
   If neither is available, or either throws, it lets the request through:
   a real customer is never blocked by a broken counter. */
async function underCap(env, kind, who, max, windowSecs) {
  try {
    const bucket = Math.floor(Date.now() / 1000 / windowSecs);
    const id = "cap:" + kind + ":" + who + ":" + bucket;
    const ttl = Math.max(60, windowSecs + 60);
    const kv = env && env.LIMITS;
    if (kv && typeof kv.get === "function") {
      const n = parseInt((await kv.get(id)) || "0", 10) || 0;
      if (n >= max) return false;
      await kv.put(id, String(n + 1), { expirationTtl: ttl });
      return true;
    }
    if (typeof caches === "undefined" || !caches.default) return true;
    const key = new Request("https://kestro.co.nz/__cap/" + encodeURIComponent(id));
    const hit = await caches.default.match(key);
    const n = hit ? parseInt(await hit.text(), 10) || 0 : 0;
    if (n >= max) return false;
    await caches.default.put(key, new Response(String(n + 1), { headers: { "cache-control": "max-age=" + ttl } }));
    return true;
  } catch { return true; }
}
const DAY = 86400;
// Demo line: texts to any one caller's number per day.
const DEMO_TEXTS_PER_NUMBER_PER_DAY = 3;
// Website form: submissions from one IP address per 10 minutes.
const LEADS_PER_IP = 5;
const LEAD_WINDOW_SECS = 600;

/* ------------------------------------------------------------
   Job capture from the Vapi assistant
   ------------------------------------------------------------ */
/* ------------------------------------------------------------
   WHERE EACH CLIENT'S JOBS GET TEXTED

   Add a line per client. The key is matched against the `business` value the
   assistant sends, lowercased with spaces stripped — so "Baxter Plumbing"
   matches "baxterplumbing".

   Anything not listed here falls back to OWNER_PHONE_NUMBER (your phone), so
   a typo means YOU get the job rather than nobody getting it.

   Numbers must be full international format: +64211234567
   Must be a MOBILE. NZ landlines cannot receive SMS (Twilio error 21614).
   ------------------------------------------------------------ */
const CLIENTS = {
  // The demo business on 09 873 7227 - pretend, so its jobs come to Jaxon's
  // phone (and, because it's a demo, to whoever rang it).
  "kestrodemo": "+64273474600",
  "kestroelectrical": "+64273474600",    // old names of the demo, kept so old calls still route
  "halversonelectrical": "+64273474600",
  // "baxterplumbing":   "+64210393199",
};

/* Demo businesses. These are made up, so a job "for" them has no real
   tradie to go to. When a prospect rings the demo number, the job text
   goes to the person who rang - so the sales script's "check your phone"
   moment actually happens - and Jaxon gets a copy so he knows who tried it.
   Landlines and withheld numbers can't receive a text, so those go to
   Jaxon only. */
const DEMO_BUSINESSES = new Set(["kestrodemo", "kestroelectrical", "halversonelectrical", "rapidflowplumbing"]);

function isDemoBusiness(business) {
  return DEMO_BUSINESSES.has(String(business || "").toLowerCase().replace(/[^a-z0-9]/g, ""));
}

function nzMobile(n) {
  const s = String(n || "").replace(/[\s()-]/g, "");
  if (/^\+642\d{7,9}$/.test(s)) return s;
  if (/^02\d{7,9}$/.test(s)) return "+64" + s.slice(1);
  return null;
}

/* ------------------------------------------------------------
   FRIENDS AND FAMILY (the "personal callers" list)

   Call diversion can't tell a customer from the client's mum. Numbers
   listed here get a personal greeting instead of the business one, are
   asked only for a message, and arrive as a PERSONAL text - not a lead,
   no W/L/N.

   How it works: the Vapi phone number has no fixed assistant, only a
   Server URL pointing at /api/vapi/<token>. On every inbound call Vapi
   asks that URL which assistant to use; we answer with the line's normal
   assistant, plus a personal first message when the caller is listed.
   Anyone not listed gets exactly what they get today.

   To add someone: put their number (+64 format) and a name under the
   client's key, then redeploy. Keys match CLIENTS (letters and digits of
   the business name, lowercase).
   ------------------------------------------------------------ */
const PERSONAL_CALLERS = {
  "kestrodemo": {
    // "+64211234567": "Mum",
  },
};

/* Which assistant answers which Vapi number. Keyed by the Vapi phone
   number (+64 format) or its Vapi phone number ID. A line that isn't
   listed uses DEFAULT_LINE, so switching a number to the Server URL can
   never leave it without an assistant. */
const DEMO_LINE = {
  assistantId: "946c4b95-59c1-4381-8c07-848c6c1125b1", // the demo assistant on 09 873 7227
  business: "Kestro Demo",
  owner: "Jaxon",
};
const LINES = {
  "+6498737227": DEMO_LINE,                          // 09 873 7227 - the demo number
  "ac03b70f-60b4-43e3-8885-b6a70fcebba4": DEMO_LINE, // same line, by Vapi phone number ID
};
const DEFAULT_LINE = DEMO_LINE;

// A job is only worth texting if we know what the job is. Without that,
// the end-of-call report builds the text from the caller's own words instead.
function hasJobContent(a) {
  return !isEmptyish(a.issue);
}
function isEmptyish(v) {
  const s = String(v ?? "").trim();
  return !s || /^\{\{.*\}\}$/.test(s) || /^(not given|none|unknown|n\/?a|null|undefined|-)$/i.test(s);
}
function argsOf(tc) {
  let x = tc?.function?.arguments ?? tc?.arguments ?? {};
  if (typeof x === "string") { try { x = JSON.parse(x); } catch { x = {}; } }
  return x && typeof x === "object" ? x : {};
}

function callIdOf(body) {
  const id = body?.message?.call?.id ?? body?.call?.id ?? "";
  return typeof id === "string" ? id : "";
}

// Did the assistant send a job (or a personal message) during this call?
// Looks only at the call's own messages - never the system prompt, which
// mentions capture_job by name.
function jobWasCaptured(body) {
  const m = body?.message ?? {};
  const msgs = Array.isArray(m.artifact?.messages) ? m.artifact.messages
             : Array.isArray(m.messages) ? m.messages : [];
  const isJobTool = (n) => /capture_job|api_request_tool/.test(String(n || ""));
  for (const x of msgs) {
    if (!x || x.role === "system") continue;
    for (const tc of (x.toolCalls || x.tool_calls || [])) {
      if (!(isJobTool(tc?.function?.name) || isJobTool(tc?.name))) continue;
      const args = argsOf(tc);
      const ct = String(args.call_type || "").toLowerCase();
      // A spam or personal call counts as handled. A job only counts if the
      // assistant actually put something in it.
      if (ct === "spam" || ct === "personal" || ct === "sales_lead" || hasJobContent(args)) return true;
    }
  }
  return false;
}

/* A call came in, but no job details were sent: the caller hung up early,
   the line dropped, or the assistant never got far enough. The business
   still needs to know someone rang. Texts the business (or Jaxon for the
   demo line) with the number and Vapi's own summary of the call. */
const NO_CAPTURE_MIN_SECONDS = 20;

async function handleNoCaptureReport(body, env) {
  const r = readReport(body);
  if (r.isWeb) return { skipped: "web call" };
  if (jobWasCaptured(body)) return { skipped: "job captured" };
  if (!r.seconds || r.seconds < NO_CAPTURE_MIN_SECONDS) return { skipped: "short call" };

  const line = findLine(body) || DEFAULT_LINE;
  const owner = (env.OWNER_PHONE_NUMBER || "").trim();
  let to = clientPhone(line.business) || owner;
  const ref = callIdOf(body).replace(/[^a-z0-9]/gi, "").slice(0, 6);
  const caller = r.caller && !isPlaceholder(r.caller) ? r.caller : "Number withheld";
  const details = r.summary
    ? String(r.summary)
    : (r.callerWords ? "What they said: " + r.callerWords : "");
  let demoCaller = isDemoBusiness(line.business) && details ? nzMobile(r.caller) : null;
  if (demoCaller && !(await underCap(env, "demo", demoCaller, DEMO_TEXTS_PER_NUMBER_PER_DAY, DAY))) {
    console.warn("DEMO CAP reached for", demoCaller);
    demoCaller = null;
  }
  if (demoCaller) to = demoCaller;

  const L = details
    ? [
        "New job - " + line.business + " " + nzTime(Date.now()) + (ref ? " #" + ref : ""),
        "",
        caller,
        "",
        details.slice(0, 400),
        "",
        "^ CHECK DETAILS - taken from the call, not filled in field by field",
        "",
        demoCaller ? "Kestro AI demo. Jaxon: 027 347 4600" : "Reply W/L/N - won/lost/not a job",
      ]
    : [
        "CALL - NO DETAILS TAKEN - " + line.business + " " + nzTime(Date.now()) + (ref ? " #" + ref : ""),
        "",
        caller,
        "",
        "Someone rang for " + r.seconds + "s but no job was sent. They may have hung up, or it may be spam.",
        "",
        "Ring back if you don't recognise it.",
      ];
  const text = toGsm(L.join("\n")).replace(/\n{3,}/g, "\n\n").trim();

  console.log("NO CAPTURE:", JSON.stringify({ ref, business: line.business, caller, seconds: r.seconds, at: new Date().toISOString() }));
  const out = await deliverJob(env, { text, detail: null, to, business: line.business, args: { no_capture: true } });
  console.log("DELIVERY:", JSON.stringify({ ref, business: line.business, to, kind: details ? "from_call" : "no_capture", ...out, at: new Date().toISOString() }));
  if (demoCaller && out.delivered && out.via === "client" && owner && demoCaller !== (nzMobile(owner) || owner)) {
    try { await sendSMS(env, toGsm("DEMO CALL from " + demoCaller + " - they got this text:\n\n" + text).trim(), owner); }
    catch (e) { console.warn("DEMO HEADS-UP FAILED:", String(e)); }
  }
  return { alerted: out.delivered };
}

function businessKey(business) {
  return String(business || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function personalName(business, number) {
  const list = PERSONAL_CALLERS[businessKey(business)];
  if (!list || !number) return null;
  const want = nzMobile(number) || String(number).replace(/[^\d+]/g, "");
  for (const [n, name] of Object.entries(list)) {
    const have = nzMobile(n) || String(n).replace(/[^\d+]/g, "");
    if (have && have === want) return String(name || "A friend").slice(0, 30);
  }
  return null;
}

// Vapi's own phone number for this call (the line that was rung).
function findLine(o, depth = 0) {
  if (!o || typeof o !== "object" || depth > 6) return null;
  const pn = o.phoneNumber;
  if (pn && typeof pn === "object") {
    if (typeof pn.number === "string" && LINES[pn.number]) return LINES[pn.number];
    if (typeof pn.id === "string" && LINES[pn.id]) return LINES[pn.id];
  }
  if (typeof o.phoneNumberId === "string" && LINES[o.phoneNumberId]) return LINES[o.phoneNumberId];
  for (const v of Object.values(o)) {
    if (v && typeof v === "object" && !Array.isArray(v)) {
      const hit = findLine(v, depth + 1);
      if (hit) return hit;
    }
  }
  return null;
}

// Vapi asks: which assistant should answer this call? Must reply in
// under 7.5 seconds, so this does no network calls at all.
function handleAssistantRequest(body) {
  const line = findLine(body) || DEFAULT_LINE;
  const caller = findCallerNumber(body);
  const who = personalName(line.business, caller);

  if (!who) {
    // Normal call. caller_type is filled so the prompt never shows a raw
    // {{caller_type}} placeholder.
    return { assistantId: line.assistantId,
             assistantOverrides: { variableValues: { caller_type: "customer", caller_name: "" } } };
  }

  console.log("PERSONAL CALLER:", JSON.stringify({ business: line.business, who, at: new Date().toISOString() }));
  return {
    assistantId: line.assistantId,
    assistantOverrides: {
      // Still says it's an AI and that the call is transcribed - the
      // privacy policy promises that on every call.
      firstMessage: "Hi " + who + ", you've reached " + line.owner + "'s phone - I'm " + line.owner +
        "'s AI assistant, and this call is transcribed. " + line.owner +
        " can't get to the phone right now. Want me to let " + line.owner + " know you rang?",
      variableValues: { caller_type: "personal", caller_name: who },
    },
  };
}

function clientPhone(business) {
  const key = String(business || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  return CLIENTS[key] || null;
}

const FLAG_LABELS = {
  DOWNED_LINE:             "DOWNED LINE - SHOULD HAVE GONE TO 111",
  SWITCHBOARD_FAULT:       "SWITCHBOARD FAULT - PRIORITY",
  SHOCK_REPORTED:          "SHOCK REPORTED - PRIORITY",
  WATER_AND_POWER:         "WATER AND POWER - PRIORITY",
  REPEATED_TRIPPING:       "RCD KEEPS TRIPPING",
  POSSIBLE_NETWORK_OUTAGE: "MAYBE A NETWORK OUTAGE - CHECK FIRST",
  TENANCY:                 "TENANCY DISPUTE",
  EXISTING_CUSTOMER:       "EXISTING CUSTOMER",
  PRIORITY_CALLBACK:       "UNHAPPY - RING BACK FIRST",
  ASBESTOS_RISK:           "ASBESTOS RISK - DO NOT LIFT",
  NO_MODEL:                "NO MODEL NUMBER",
  // Plumbing
  BURST_PIPE:              "BURST PIPE - WATER OFF AT TOBY?",
  SEWAGE:                  "SEWAGE - HEALTH HAZARD",
  SCALDING:                "SCALDING HOT WATER",
  WATERCARE_SIDE:          "STREET SIDE OF METER - WATERCARE'S JOB",
  GAS_LEAK:                "GAS - SHOULD HAVE GONE TO 111",
};

// Admin notes, not hazards. These must not make a routine job read as urgent,
// or the URGENT header stops meaning anything.
const ADMIN_FLAGS = [
  "POSSIBLE_NETWORK_OUTAGE", "TENANCY", "NO_MODEL", "WATERCARE_SIDE",
];

// GSM-7 only. One non-GSM-7 character drops the segment size from 160 to 70
// and roughly doubles the cost of every text.
function toGsm(s) {
  return String(s)
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u2010-\u2015]/g, "-")
    .replace(/[\u2018\u2019\u02bc]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2026/g, "...")
    .replace(/\u00a0/g, " ")
    .replace(/[^\x00-\x7F\n]/g, "");
}

// Vapi nests tool arguments differently depending on the tool-call format.
// Dig for the payload rather than assuming a path.
function findArgs(o, depth = 0) {
  if (!o || typeof o !== "object" || depth > 6) return null;
  if (o.caller_name || o.call_type || o.issue) return o;
  for (const k of ["arguments", "parameters", "functionCall", "toolCalls", "toolCallList", "message", "function"]) {
    if (o[k]) {
      const hit = findArgs(Array.isArray(o[k]) ? o[k][0] : o[k], depth + 1);
      if (hit) return hit;
    }
  }
  for (const v of Object.values(o)) {
    if (v && typeof v === "object") {
      const hit = findArgs(Array.isArray(v) ? v[0] : v, depth + 1);
      if (hit) return hit;
    }
  }
  return null;
}

/* Never trust the model for the caller's number.
   It can't reliably fill {{customer.number}}, and on 4 Sep 2026 it sent a job
   with "No number" on it - useless, because the tradie can't ring back.
   Vapi puts the verified caller ID in the payload, so dig it out of there. */
function findCallerNumber(o, depth = 0) {
  if (!o || typeof o !== "object" || depth > 8) return null;
  // customer: { number: "+64..." }
  if (o.customer && typeof o.customer === "object" && typeof o.customer.number === "string") {
    const n = o.customer.number.replace(/[^\d+]/g, "");
    if (n.length >= 7) return n;
  }
  for (const v of Object.values(o)) {
    if (v && typeof v === "object") {
      const hit = findCallerNumber(Array.isArray(v) ? v[0] : v, depth + 1);
      if (hit) return hit;
    }
  }
  return null;
}

// A value the model failed to fill - "{{customer.number}}", "unknown", "" etc.
function isPlaceholder(v) {
  const s = String(v ?? "").trim();
  if (!s) return true;
  if (s.includes("{{") || s.includes("}}")) return true;
  return !/\d{6,}/.test(s.replace(/[^\d]/g, ""));
}

/* Normalise whatever the assistant sent into one of three states.
   The point is to never turn "I think he said Wright Road" into a line
   that reads like a verified fact. */
function confidence(v) {
  const s = String(v ?? "").toLowerCase().trim();
  if (/confirm|read.?back|yes|true/.test(s)) return "confirmed";
  if (/map|verified|matched/.test(s))        return "matched";
  if (!s)                                     return "unknown";
  return "uncertain";
}

// "2:47pm Wed" - short, unambiguous, and in the tradie's own timezone
// rather than the UTC the Worker actually runs in.
function nzTime(d) {
  try {
    const parts = new Intl.DateTimeFormat("en-NZ", {
      timeZone: "Pacific/Auckland",
      hour: "numeric", minute: "2-digit", hour12: true, weekday: "short",
    }).formatToParts(new Date(d));
    const g = (type) => (parts.find((x) => x.type === type) || {}).value || "";
    const ampm = g("dayPeriod").toLowerCase().replace(/[^apm]/g, "");
    return `${g("hour")}:${g("minute")}${ampm} ${g("weekday")}`;
  } catch { return ""; }
}

// A concatenated GSM-7 SMS carries 153 characters per segment, not 160 -
// the UDH header eats the difference. Worth knowing before claiming a
// message "fits in two texts".
function smsSegments(text) {
  const n = text.length;
  return n <= 160 ? 1 : Math.ceil(n / 153);
}

function parseFlags(raw) {
  return Array.isArray(raw)
    ? raw
    : typeof raw === "string"
      ? raw.split(/[,;]/).map((f) => f.trim().toUpperCase().replace(/\s+/g, "_")).filter(Boolean)
      : [];
}

/* ------------------------------------------------------------
   THE JOB CARD

   This text IS the product. A tradie reads it one-handed, on a
   roof, in about three seconds. So:
     - the number sits on its own line so the phone makes it tappable
     - anything unverified is labelled, never dressed up as fact
     - the first message stays short; detail goes in a second one
   ------------------------------------------------------------ */
function buildJobText(a, business, now) {
  const phone = String(a.phone_number ?? "").replace(/[^\d+]/g, "");
  const alt   = a.alt_phone ? String(a.alt_phone).replace(/[^\d+]/g, "") : "";
  const best  = alt || phone;

  const flags       = parseFlags(a.flags);
  const realHazards = flags.filter((f) => !ADMIN_FLAGS.includes(f));
  const urgency     = String(a.urgency ?? "routine").toLowerCase();
  const hot         = urgency === "urgent" || urgency === "priority" || realHazards.length > 0;

  const addrConf  = confidence(a.address_confirmed ?? a.address_confidence);
  const phoneConf = confidence(a.phone_confirmed   ?? a.phone_confidence);

  const L = [];

  // Header: what, who, when
  const stamp = nzTime(now || Date.now());
  // Short call reference - search it in Cloudflare logs (JOB:) or Vapi call
  // logs to find the transcript.
  const ref = a.call_ref ? " #" + String(a.call_ref).replace(/[^a-z0-9]/gi, "").slice(0, 6) : "";
  L.push((hot ? "URGENT - " : "New job - ") + business + (stamp ? " " + stamp : "") + ref);
  L.push("");

  // Caller + number. Number alone on its line so it becomes a tap-to-call link.
  //
  // Caller ID comes from the phone network and is reliable, so it gets no
  // warning. A DIFFERENT number the caller read out loud is the risky one -
  // that is what has to be read back and flagged if it wasn't.
  L.push(isEmptyish(a.caller_name) ? "Name: didn't say" : String(a.caller_name));
  if (best) {
    L.push(best);
    if (alt && phoneConf !== "confirmed") L.push("^ CHECK NUMBER - they gave a different one");
  } else {
    L.push("Number withheld");
  }
  L.push("");

  // What's wrong, in their words
  if (!isEmptyish(a.issue)) { L.push("Job: " + a.issue); L.push(""); }

  // Address, with an honest confidence marker
  if (!isEmptyish(a.address)) {
    L.push(a.address);
    // There is no map lookup in this system - the assistant reads the address
    // back to the caller. So the text never claims a map match: either the
    // caller confirmed it (no marker needed) or it gets flagged to check.
    if (addrConf === "confirmed") {
      L.push("^ caller confirmed it");
    } else {
      L.push("^ CHECK ADDRESS - not confirmed");
    }
    L.push("");
  } else {
    L.push("Address: didn't say - ask when you ring");
    L.push("");
  }

  // Hazards and notable flags
  for (const f of flags) L.push("!! " + (FLAG_LABELS[f] || f));
  if (flags.length) L.push("");

  // Why it's urgent, in the caller's own words where we have them
  if (hot && a.urgency_reason) { L.push("Why urgent: " + a.urgency_reason); L.push(""); }

  if (a.asked_for_owner === true || /yes|true/i.test(String(a.asked_for_owner ?? ""))) {
    L.push("WANTS TO SPEAK TO YOU");
    L.push("");
  }

  const callback = urgency === "priority" ? "ASAP" : urgency === "urgent" ? "Today" : "Same day";
  L.push("Ring back: " + callback + (a.preferred_timing ? " - wants " + a.preferred_timing : ""));
  L.push("Reply W/L/N - won/lost/not a job");

  return toGsm(L.join("\n")).replace(/\n{3,}/g, "\n\n").trim();
}

/* The optional second message. Only sent when there is genuinely more to
   say - a tradie getting two texts for every job will stop reading both. */
function buildDetailText(a, business) {
  const bits = [];
  if (a.property_type)               bits.push(String(a.property_type));
  if (a.extent)                      bits.push(String(a.extent));
  if (a.breaker_tripped === "yes")   bits.push("breaker tripped");
  if (a.neighbours_affected === "yes") bits.push("NEIGHBOURS ALSO OFF");
  if (a.started_when)                bits.push(String(a.started_when));

  const L = [];
  if (bits.length) L.push(bits.join(" | "));
  if (a.notes)     L.push("Note: " + a.notes);

  if (!L.length) return null;

  return toGsm("More on that " + business + " job:\n\n" + L.join("\n"))
    .replace(/\n{3,}/g, "\n\n").trim();
}

async function handleJobCapture(request, env, ctx) {
  let body;
  try { body = await request.json(); } catch { return json({ error: "bad json" }, 400); }

  const a = findArgs(body) ?? {};

  // Which client is this? The job tool sends line_number, filled by Vapi
  // itself from the number that was rung ({{phoneNumber.number}}) - so it
  // doesn't depend on the AI getting a business name right. A line that
  // isn't in LINES is a client not wired up yet: it goes to Jaxon, never
  // treated as the demo (which would text the caller their own job).
  const lineNo = isPlaceholder(a.line_number) ? "" : String(a.line_number).replace(/[^\d+]/g, "");
  let business;
  if (lineNo && LINES[lineNo]) business = LINES[lineNo].business;
  else if (lineNo) { business = "UNKNOWN LINE " + lineNo; console.warn("JOB ON UNMAPPED LINE:", lineNo, "- add it to LINES"); }
  else business = String(a.business || "Kestro Demo").slice(0, 40);

  // Caller ID, filled by Vapi ({{customer.number}}), beats anything the AI typed.
  if (!isPlaceholder(a.caller_number)) a.phone_number = String(a.caller_number);
  if (!a.call_ref && a.call_id && !/[{}]/.test(String(a.call_id))) a.call_ref = String(a.call_id);

  // The caller's real number, straight from Vapi's payload. Overrides whatever
  // the model put in phone_number whenever that looks unusable.
  if (isPlaceholder(a.phone_number)) {
    const real = findCallerNumber(body);
    if (real) a.phone_number = real;
    else console.warn("NO CALLER NUMBER found in payload");
  }

  a.call_ref = a.call_ref || callIdOf(body);

  // Always log first, so a delivery failure never loses the job.
  console.log("JOB:", JSON.stringify({ ...a, at: new Date().toISOString() }));

  const ct = String(a.call_type || "").toLowerCase();
  if (ct !== "spam" && ct !== "personal" && !hasJobContent(a)) {
    console.warn("EMPTY JOB - waiting for the end-of-call summary:", JSON.stringify({ business, call: a.call_ref || "", at: new Date().toISOString() }));
    return json({ ok: true, deferred: "empty job - end-of-call summary will be sent instead" });
  }

  if (String(a.call_type).toLowerCase() === "spam") {
    return json({ ok: true, result: "spam_ignored" });
  }

  // Someone on the demo line wants Kestro for their own business.
  // Goes to Jaxon only - never to a client. The caller gets a short
  // thank-you text if they rang from a mobile.
  if (String(a.call_type).toLowerCase() === "sales_lead") {
    const owner = (env.OWNER_PHONE_NUMBER || "").trim();
    const num = findCallerNumber(body) || a.phone_number;
    const show = (v) => (isEmptyish(v) ? "" : String(v).slice(0, 120));
    const L = ["SALES LEAD - Kestro demo line " + nzTime(Date.now()), ""];
    L.push(show(a.caller_name) || "Name: didn't say");
    if (show(a.business_name)) L.push("Business: " + show(a.business_name));
    const alt = show(a.alt_phone);
    if (alt) L.push(alt + " (number they asked to be called on)");
    if (!isPlaceholder(num)) L.push(String(num) + (alt ? " (rang from)" : ""));
    if (show(a.email)) L.push("Email: " + show(a.email));
    if (show(a.issue)) { L.push(""); L.push(show(a.issue)); }
    L.push(""); L.push("Ring them back - they asked about Kestro.");
    const ltext = toGsm(L.join("\n")).replace(/\n{3,}/g, "\n\n").trim();
    console.log("SALES LEAD:", JSON.stringify({ ...a, at: new Date().toISOString() }));
    const lout = await deliverJob(env, { text: ltext, detail: null, to: owner, business: "Kestro sales", args: { sales_lead: true } });
    if (!lout.delivered) return json({ error: "lead not sent", detail: lout.errors.join(" | ") }, 502);
    const mob = nzMobile(num);
    if (mob && mob !== (nzMobile(owner) || owner) && (await underCap(env, "demo", mob, DEMO_TEXTS_PER_NUMBER_PER_DAY, DAY))) {
      try { await sendSMS(env, toGsm("Thanks for your interest in Kestro AI. Jaxon will be in touch soon - or ring him any time on 027 347 4600. kestro.co.nz").trim(), mob); }
      catch (e) { console.warn("LEAD THANK-YOU FAILED:", String(e)); }
    }
    return json({ ok: true, result: "sales lead sent to Jaxon" });
  }

  // Friends and family: a short message, not a job card.
  const callerNo = findCallerNumber(body) || a.phone_number;
  const listed = personalName(business, callerNo);
  if (listed || String(a.call_type).toLowerCase() === "personal") {
    const who = listed || (!isEmptyish(a.caller_name) ? String(a.caller_name).slice(0, 30) : "Someone");
    const msg = String(a.notes || a.issue || "No message - just let you know they rang.").slice(0, 300);
    const ptext = toGsm(
      "PERSONAL - " + who + " rang " + nzTime(new Date()) + "\n" +
      (isPlaceholder(callerNo) ? "No number" : String(callerNo)) + "\n\n" +
      msg + "\n\n(Not a job. Kestro AI)"
    ).trim();
    const pto = clientPhone(business) || (env.OWNER_PHONE_NUMBER || "").trim();
    const pout = await deliverJob(env, { text: ptext, detail: null, to: pto, business, args: { personal: true } });
    if (!pout.delivered) return json({ error: "sms failed", detail: pout.errors.join(" | ") }, 502);
    return json({ ok: true, personal: true, ...pout });
  }

  let text     = buildJobText(a, business, Date.now());
  const detail = buildDetailText(a, business);

  // Route to the right client's phone. Unknown business -> your phone, so a
  // mismatch means you get the job rather than it vanishing.
  let to = clientPhone(business);
  const demo = isDemoBusiness(business);
  let demoCaller = demo ? nzMobile(findCallerNumber(body) || a.phone_number) : null;
  // Cap texts to any one number on the demo line, so nobody can use it to
  // spam a phone or run up the Twilio bill. Over the cap: Jaxon gets it instead.
  if (demoCaller && !(await underCap(env, "demo", demoCaller, DEMO_TEXTS_PER_NUMBER_PER_DAY, DAY))) {
    console.warn("DEMO CAP reached for", demoCaller);
    text = "DEMO CAP - " + demoCaller + " has had " + DEMO_TEXTS_PER_NUMBER_PER_DAY + " demo texts today, so this one came to you:\n\n" + text;
    demoCaller = null;
    to = (env.OWNER_PHONE_NUMBER || "").trim() || to;
  }
  if (demoCaller) {
    to = demoCaller;
    // A prospect doesn't know what W/L/N means. Tell them who sent it.
    text = text.replace(/Reply W\/L\/N - won\/lost\/not a job\s*$/, "Kestro AI demo. Jaxon: 027 347 4600");
  }
  if (!to) console.warn("NO CLIENT MATCH for business:", business, "- sending to owner");

  const outcome = await deliverJob(env, { text, detail, to, business, args: a });
  // The delivery log: one line per job, searchable as DELIVERY in Cloudflare.
  console.log("DELIVERY:", JSON.stringify({ ref: a.call_ref || "", business, to, ...outcome, at: new Date().toISOString() }));

  // Tell Jaxon someone tried the demo. Best effort - never blocks the job.
  const owner = (env.OWNER_PHONE_NUMBER || "").trim();
  if (demoCaller && outcome.delivered && outcome.via === "client" && owner && demoCaller !== (nzMobile(owner) || owner)) {
    try {
      await sendSMS(env, toGsm("DEMO CALL from " + demoCaller + " - they got this text:\n\n" + text).trim(), owner);
    } catch (e) {
      console.warn("DEMO HEADS-UP FAILED:", String(e));
    }
  }

  if (!outcome.delivered) {
    return json({ error: "sms failed", detail: outcome.errors.join(" | ") }, 502);
  }
  return json({ ok: true, ...outcome });
}

/* ------------------------------------------------------------
   DELIVERY, WITH SOMEWHERE TO FALL

   A job that was captured but never delivered is worse than a
   missed call, because the tradie does not know it happened.
   So: try, retry once, then send it to Jaxon instead, and only
   then give up - loudly.
   ------------------------------------------------------------ */

// A transient network blip is worth one retry. A bad number is not.
function worthRetrying(err) {
  const s = String(err?.message ?? err);
  if (/21211|21212|21614|21610/.test(s)) return false; // bad number, unsubscribed
  if (/\b4\d\d\b/.test(s) && !/429/.test(s)) return false; // other client errors
  return true;
}

async function sendWithRetry(env, text, to) {
  try {
    return await sendSMS(env, text, to);
  } catch (err) {
    if (!worthRetrying(err)) throw err;
    await new Promise((r) => setTimeout(r, 900));
    return await sendSMS(env, text, to); // second and final attempt
  }
}

/* Email backup. Used only when texts fail, so a lead never exists in the
   logs alone. Needs the send_email binding in wrangler.jsonc (EMAIL) and the
   ALERT_EMAIL_TO secret set to an address verified in Cloudflare Email
   Routing. Without either, it quietly does nothing. */
async function sendAlertEmail(env, subject, text) {
  const to = (env.ALERT_EMAIL_TO || "").trim();
  if (!env.EMAIL || !to) return false;
  try {
    await env.EMAIL.send({
      to,
      from: { email: "alerts@kestro.co.nz", name: "Kestro alerts" },
      subject: String(subject).slice(0, 150),
      text: String(text),
    });
    return true;
  } catch (err) {
    console.error("ALERT EMAIL FAILED:", err?.code || "", String(err?.message ?? err));
    return false;
  }
}

async function deliverJob(env, { text, detail, to, business, args }) {
  const errors = [];
  const owner = (env.OWNER_PHONE_NUMBER || "").trim();

  // 1. The client's phone - the whole point.
  try {
    await sendWithRetry(env, text, to);
    if (detail) {
      try { await sendWithRetry(env, detail, to); }
      catch (e) { console.warn("DETAIL SMS FAILED (job itself delivered):", String(e)); }
    }
    return { delivered: true, via: "client", retried: false };
  } catch (err) {
    errors.push("client: " + String(err?.message ?? err));
    console.error("JOB SMS FAILED:", errors[0]);
  }

  // 2. Could not reach the client. Send it to Jaxon so somebody has it.
  if (to && owner && to !== owner) {
    const rescue = toGsm(
      "COULD NOT TEXT " + business + "\n" +
      "Their number failed. Ring them and pass this on.\n\n" + text
    ).trim();
    try {
      await sendWithRetry(env, rescue, owner);
      console.warn("JOB RESCUED TO OWNER for", business);
      await sendAlertEmail(env, "Kestro: text to " + business + " FAILED - passed to you",
        "The job text could not be delivered to " + business + " (" + to + "), so it was sent to you instead.\n" +
        "Ring them and pass it on.\n\nError: " + errors.join(" | ") + "\n\n" + text);
      return { delivered: true, via: "owner_fallback", clientFailed: true };
    } catch (err2) {
      errors.push("owner: " + String(err2?.message ?? err2));
    }
  }

  // 3. Nothing got through. The log is the last copy of this job.
  console.error("JOB UNDELIVERABLE:", JSON.stringify({
    business, to, errors, card: text, args, at: new Date().toISOString(),
  }));
  const emailed = await sendAlertEmail(env, "Kestro: JOB NOT DELIVERED - " + business,
    "No text could be sent for this job - not to the business and not to you.\n" +
    "Check Twilio (balance, number) and pass this job on by phone.\n\n" +
    "Business: " + business + "\nTo: " + (to || "none") + "\nErrors: " + errors.join(" | ") + "\n\n" + text);
  return { delivered: false, errors, emailed };
}

/* ------------------------------------------------------------
   DEMO ALERTS

   Vapi posts an end-of-call report here. When someone uses the live
   demo on /try you get a text about it - even if they never fill in
   the form. Most people who try it will not fill in the form.

   Real client calls already text you the job, so those are skipped.
   ------------------------------------------------------------ */

// A demo shorter than this was someone bouncing off, not evaluating.
const DEMO_MIN_SECONDS = 15;

function pick(o, path) {
  return path.split(".").reduce((v, k) => (v && typeof v === "object" ? v[k] : undefined), o);
}

// Vapi has moved this shape around before. Try the known paths, then give up gracefully.
function readReport(body) {
  const m = body?.message ?? body ?? {};
  const call = m.call ?? body?.call ?? {};
  const type = m.type ?? "";

  const seconds =
    Math.round(Number(m.durationSeconds)) ||
    (m.durationMs ? Math.round(m.durationMs / 1000) : 0) ||
    0;

  const messages = Array.isArray(m.messages) ? m.messages
                 : Array.isArray(m.artifact?.messages) ? m.artifact.messages
                 : [];

  const firstUser = messages.find((x) => x && x.role === "user" && x.message);
  // Everything the caller said, in order - the fallback when Vapi sends no summary.
  const callerWords = messages
    .filter((x) => x && x.role === "user" && typeof x.message === "string")
    .map((x) => x.message.trim().replace(/[.\s]+$/, ""))
    .filter((w) => w && !/^(yes|yep|yeah|no|nope|okay|ok|bye|thanks|cheers)$/i.test(w))
    .join(" / ");

  return {
    type,
    isWeb:    (call.type || "").toLowerCase().includes("web"),
    seconds,
    summary:  m.analysis?.summary || m.summary || "",
    said:     firstUser?.message || "",
    callerWords,
    endedFor: m.endedReason || "",
    caller:   pick(call, "customer.number") || "",
  };
}

async function handleDemoReport(request, env, ctx) {
  let body;
  try { body = await request.json(); } catch { return json({ error: "bad json" }, 400); }

  const r = readReport(body);

  // Only care about the completed-call report, not the chatter around it.
  if (r.type && r.type !== "end-of-call-report") return json({ ok: true, skipped: r.type });

  // A real client's call already texted you the job. Don't double-text.
  if (!r.isWeb) return json({ ok: true, skipped: "phone call, not the web demo" });

  console.log("DEMO:", JSON.stringify({ ...r, at: new Date().toISOString() }));

  if (r.seconds && r.seconds < DEMO_MIN_SECONDS) {
    return json({ ok: true, skipped: "too short to be interest" });
  }

  const mins = r.seconds ? Math.floor(r.seconds / 60) : 0;
  const secs = r.seconds ? r.seconds % 60 : 0;
  const dur  = r.seconds ? (mins ? mins + "m " + secs + "s" : secs + "s") : "unknown length";

  const L = [];
  L.push("Someone just tried your demo");
  L.push("");
  L.push("They talked to it for " + dur + ".");
  if (r.said)    { L.push(""); L.push("They opened with:"); L.push('"' + String(r.said).slice(0, 220) + '"'); }
  if (r.summary) { L.push(""); L.push(String(r.summary).slice(0, 400)); }
  L.push("");
  L.push(r.seconds >= 60
    ? "Over a minute - that is someone properly evaluating it."
    : "Short but real. Worth knowing.");

  try {
    await sendSMS(env, toGsm(L.join("\n")).replace(/\n{3,}/g, "\n\n").trim());
  } catch (err) {
    console.error("DEMO ALERT FAILED:", String(err));
    return json({ error: "sms failed" }, 502);
  }

  return json({ ok: true, alerted: true });
}

/* ------------------------------------------------------------
   LEAD FEEDBACK

   Every job card ends with "Reply W won / L lost / N not a job".
   Twilio posts the reply here. One letter, no app, no dashboard.

   Why it matters: without it you can only ever claim Kestro
   "captured enquiries". With it you can eventually say how many
   turned into actual work - and only ever claim a win the
   customer marked as one.
   ------------------------------------------------------------ */
const FEEDBACK = {
  W: ["won",       "Good one - logged as won."],
  L: ["lost",      "Noted - logged as lost."],
  N: ["not_a_job", "Righto - logged as not a job."],
};

function readFeedback(text) {
  const t = String(text ?? "").trim().toUpperCase();
  if (!t) return null;
  // Accept "W", "w", "Won", "W - got it", but not a sentence starting with W.
  const m = t.match(/^([WLN])\b/);
  if (m) return m[1];
  if (/^WON\b/.test(t))            return "W";
  if (/^LOST\b/.test(t))           return "L";
  if (/^(NOT|NO|NONE)\b/.test(t))  return "N";
  return null;
}

// Twilio posts inbound SMS as form-encoded, not JSON.
async function handleInboundSms(request, env) {
  let form;
  try { form = await request.formData(); } catch { return json({ error: "bad form" }, 400); }

  const from = String(form.get("From") ?? "");
  const body = String(form.get("Body") ?? "");
  const code = readFeedback(body);

  if (!code) {
    // Not feedback - a real reply from a client. Pass it to Jaxon.
    console.log("SMS REPLY:", JSON.stringify({ from, body, at: new Date().toISOString() }));
    try {
      await sendSMS(env, toGsm("Reply from " + from + ":\n\n" + body).slice(0, 600));
    } catch (e) { console.error("REPLY FORWARD FAILED:", String(e)); }
    return twiml("");
  }

  const [label, ack] = FEEDBACK[code];
  // The log IS the record for now. Cloudflare Log Explorer, search LEAD_FEEDBACK.
  console.log("LEAD_FEEDBACK:", JSON.stringify({
    from, outcome: label, raw: body.slice(0, 120), at: new Date().toISOString(),
  }));

  return twiml(ack);
}

function twiml(message) {
  const body = message
    ? "<Response><Message>" + esc(message) + "</Message></Response>"
    : "<Response></Response>";
  return new Response('<?xml version="1.0" encoding="UTF-8"?>' + body, {
    headers: { "content-type": "application/xml" },
  });
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json" },
  });
}

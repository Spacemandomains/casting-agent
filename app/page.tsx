import { BRAND, SERVICES, priceFor } from "@/lib/agent-config";

const css = `
  .ca-wrap{overflow-x:hidden}
  .ca-serif{font-family:Georgia,'Playfair Display','Times New Roman',serif}
  .ca-sans{font-family:system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif}
  .ca-cond{font-family:'Arial Narrow',Impact,system-ui,sans-serif;letter-spacing:.04em}
  /* red curtain valance with scalloped hem + gold fringe */
  .ca-curtain{height:54px;background:
    radial-gradient(circle at 25px -12px, transparent 34px, #7a0e14 35px);
    background-size:50px 54px;background-repeat:repeat-x;position:relative}
  .ca-curtain::after{content:"";position:absolute;left:0;right:0;bottom:-7px;height:14px;
    background:radial-gradient(circle,#e8b23a 4px,transparent 5px);background-size:26px 14px;background-repeat:repeat-x}
  .ca-curtain-base{height:16px;background:linear-gradient(90deg,#5d0a0f,#8f1218 18%,#5d0a0f 36%,#8f1218 54%,#5d0a0f 72%,#8f1218 90%,#5d0a0f)}
  /* marquee bulb strips */
  .ca-bulbs{height:22px;background:radial-gradient(circle,#fff3c4 5px,#e8b23a 6px,#b97e14 7px,transparent 8px);
    background-size:34px 22px;background-repeat:repeat-x;background-position:center}
  .ca-marquee{background:linear-gradient(180deg,#fffdf4,#fff3d6);border:4px solid #8f1218;outline:3px solid #e8b23a;outline-offset:5px;
    border-radius:18px;box-shadow:0 14px 34px rgba(122,14,20,.22),inset 0 0 0 2px #fff8ec;padding:10px 18px 16px;text-align:center;position:relative}
  .ca-gold{background:linear-gradient(180deg,#f6d67c,#c9931d 55%,#8a5f0c);-webkit-background-clip:text;background-clip:text;color:transparent}
  .ca-starburst{position:absolute;top:-26px;right:-14px;width:118px;height:118px;display:flex;align-items:center;justify-content:center;text-align:center;
    transform:rotate(12deg);color:#fff8ec;font-weight:800;line-height:1.05;padding:16px;box-sizing:border-box;
    background:#b3121c;clip-path:polygon(50% 0,59% 12%,72% 5%,76% 19%,90% 16%,89% 31%,100% 38%,93% 50%,100% 62%,89% 69%,90% 84%,76% 81%,72% 95%,59% 88%,50% 100%,41% 88%,28% 95%,24% 81%,10% 84%,11% 69%,0 62%,7% 50%,0 38%,11% 31%,10% 16%,24% 19%,28% 5%,41% 12%);
    filter:drop-shadow(0 6px 10px rgba(122,14,20,.35))}
  .ca-hero{font-size:clamp(44px,9.5vw,92px);line-height:.98;text-transform:uppercase;margin:26px 0 6px;font-weight:900;color:#241611}
  .ca-hero .red{color:#a30f18;text-shadow:3px 3px 0 #f0c65a}
  .ca-rule{display:flex;align-items:center;gap:14px;margin:20px 0}
  .ca-rule::before,.ca-rule::after{content:"";flex:1;border-top:3px double #b97e14}
  .ca-rule span{color:#a30f18;font-size:20px;letter-spacing:8px}
  /* ticket stub */
  .ca-ticket{display:flex;background:#fffdf4;border:3px solid #241611;border-radius:14px;overflow:hidden;
    box-shadow:8px 10px 0 rgba(163,15,24,.85);transform:rotate(-.6deg)}
  .ca-ticket-main{flex:1;padding:26px 26px 22px;min-width:0}
  .ca-ticket-stub{width:92px;flex:none;background:repeating-linear-gradient(180deg,#a30f18 0 14px,#8f1218 14px 28px);color:#ffe9a8;
    border-left:3px dashed #fff3d6;display:flex;align-items:center;justify-content:center}
  .ca-ticket-stub div{transform:rotate(90deg);white-space:nowrap;font-weight:800;letter-spacing:4px;font-size:15px}
  .ca-btn{display:inline-block;background:linear-gradient(180deg,#c2161f,#8f1218);color:#fff8ec;padding:16px 30px;border-radius:999px;
    font-size:19px;font-weight:800;text-decoration:none;border:2px solid #5d0a0f;box-shadow:0 6px 0 #5d0a0f,0 12px 22px rgba(122,14,20,.35)}
  .ca-btn:active{transform:translateY(4px);box-shadow:0 2px 0 #5d0a0f}
  .ca-poster{border-radius:6px;padding:24px;position:relative}
  .ca-flyer{background:#f3ead8;border:2px dashed #9b8a6d;transform:rotate(-1.4deg);color:#5c4a36}
  .ca-agent{background:#fffdf4;border:3px solid #8f1218;box-shadow:0 12px 26px rgba(122,14,20,.18);transform:rotate(.8deg)}
  .ca-agent-head{background:linear-gradient(90deg,#5d0a0f,#a30f18,#5d0a0f);color:#ffe9a8;margin:-24px -24px 16px;padding:12px 24px;
    text-transform:uppercase;letter-spacing:2px}
  .ca-act{display:flex;gap:18px;padding:16px 4px;border-bottom:2px dotted #c9a24d;align-items:flex-start}
  .ca-act:last-child{border-bottom:none}
  .ca-actnum{flex:none;width:52px;height:52px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f6d67c,#c9931d 70%);
    color:#4a3205;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:19px;border:2px solid #8a5f0c;
    box-shadow:0 4px 10px rgba(138,95,12,.35)}
  /* film strip divider (accent only) */
  .ca-film{height:34px;background:#241611;position:relative;margin:44px -24px}
  .ca-film::before,.ca-film::after{content:"";position:absolute;left:0;right:0;height:9px;
    background:radial-gradient(circle,#fff8ec 3.5px,transparent 4.5px);background-size:30px 9px;background-repeat:repeat-x}
  .ca-film::before{top:3px}.ca-film::after{bottom:3px}
  .ca-price-badge{position:relative;float:right;width:128px;height:128px;margin:-38px -8px 8px 14px;display:flex;flex-direction:column;
    align-items:center;justify-content:center;text-align:center;transform:rotate(10deg);color:#fff8ec;box-sizing:border-box;padding:18px;
    background:#b3121c;clip-path:polygon(50% 0,59% 12%,72% 5%,76% 19%,90% 16%,89% 31%,100% 38%,93% 50%,100% 62%,89% 69%,90% 84%,76% 81%,72% 95%,59% 88%,50% 100%,41% 88%,28% 95%,24% 81%,10% 84%,11% 69%,0 62%,7% 50%,0 38%,11% 31%,10% 16%,24% 19%,28% 5%,41% 12%);
    filter:drop-shadow(0 6px 10px rgba(122,14,20,.35))}
  .ca-clip{background:#fffef9;border:1px solid #d8c9a3;box-shadow:0 10px 24px rgba(60,40,10,.16);padding:26px 28px;transform:rotate(-.8deg);position:relative}
  .ca-clip::before{content:"";position:absolute;top:-13px;left:50%;transform:translateX(-50%) rotate(-2deg);width:130px;height:26px;
    background:rgba(240,198,90,.55);border-left:2px dashed rgba(138,95,12,.4);border-right:2px dashed rgba(138,95,12,.4)}
  .ca-vip{background:linear-gradient(180deg,#fffdf4,#fff3d6);border:4px double #b97e14;border-radius:16px;padding:28px;
    box-shadow:inset 0 0 0 2px #fff8ec,0 14px 30px rgba(138,95,12,.18)}
  .ca-h2{font-size:clamp(30px,5.5vw,44px);text-transform:uppercase;line-height:1.05;margin:0 0 14px;color:#241611}
  .ca-h2 .red{color:#a30f18}
  @media(max-width:560px){.ca-ticket-stub{width:56px}.ca-starburst{width:96px;height:96px;top:-20px;right:-6px;font-size:13px}}
`;

export default function Home() {
  const svc = SERVICES[0];
  return (
    <div className="ca-wrap">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="ca-curtain-base" />
      <div className="ca-curtain" />
      <main style={{ maxWidth: 920, margin: "0 auto", padding: "44px 24px 80px", lineHeight: 1.6 }}>

        {/* ── MARQUEE ── */}
        <header className="ca-marquee">
          <div className="ca-bulbs" />
          <p className="ca-sans" style={{ letterSpacing: 5, fontSize: 13, fontWeight: 800, textTransform: "uppercase", color: "#a30f18", margin: "6px 0 0" }}>
            ★ For independent filmmakers ★
          </p>
          <p className="ca-serif ca-gold" style={{ fontSize: "clamp(38px,8vw,68px)", fontWeight: 900, letterSpacing: 3, margin: "2px 0", textTransform: "uppercase", lineHeight: 1.05 }}>
            Casting Agent
          </p>
          <p className="ca-sans" style={{ letterSpacing: 4, fontSize: 13, fontWeight: 700, textTransform: "uppercase", color: "#5c4a36", margin: "0 0 6px" }}>
            One night only — every night — your role, cast
          </p>
          <div className="ca-bulbs" />
          <div className="ca-starburst ca-sans">NOW<br />CASTING!</div>
        </header>

        {/* ── HERO POSTER ── */}
        <h1 className="ca-serif ca-hero">
          Stop posting flyers.
          <br />
          <span className="red">Hand the role to the agent.</span>
        </h1>
        <p className="ca-serif" style={{ fontSize: 21, fontStyle: "italic", color: "#5c4a36", margin: "10px 0 0" }}>{BRAND.tagline}</p>

        <div className="ca-rule"><span>★ ★ ★</span></div>

        <p className="ca-sans" style={{ fontSize: 19, margin: 0 }}>
          <strong style={{ color: "#a30f18", fontSize: 21 }}>Batches ranked by who would say yes.</strong> And here is the part the flyer never fixes: there is a
          lot of talent out there willing and looking for a project like yours — but most of them will never see your
          flyer in a Facebook group, because they are not part of that group. They never discover your project. This
          solves that problem: we go find them where they already are.
        </p>

        {/* ── START HERE: TICKET STUB ── */}
        <figure style={{ margin: "22px auto 2px", width: 230, maxWidth: "62vw", padding: 7, background: "#fffdf4", border: "2px dashed #c9962e", outline: "2px solid #241611", borderRadius: 4, boxShadow: "5px 6px 0 rgba(163,15,24,.85)", transform: "rotate(-2deg)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/director-chair.jpg" alt="A film director in a director's chair on set, reading a script in front of a red curtain" style={{ display: "block", width: "100%", height: "auto" }} />
        </figure>

        <section className="ca-ticket ca-sans" style={{ margin: "38px 0" }}>
          <div className="ca-ticket-main">
            <p style={{ margin: 0, letterSpacing: 4, fontSize: 12, fontWeight: 800, textTransform: "uppercase", color: "#b97e14" }}>★ Box office ★</p>
            <h2 className="ca-serif" style={{ margin: "4px 0 10px", fontSize: "clamp(28px,5vw,38px)", textTransform: "uppercase", lineHeight: 1.05 }}>
              Start here — <span style={{ color: "#a30f18" }}>filmmakers</span>
            </h2>
            <ol style={{ fontSize: 17, margin: "10px 0 18px", paddingLeft: 22 }}>
              <li><strong>Pay $2.00 by card</strong> for a batch of 5. No wallet, no account.</li>
              <li><strong>Send the character brief</strong> off your call sheet — look, age, height, build, hair, skills — plus city, date, and paid or trade.</li>
              <li><strong>Get your numbered batch of 5</strong> the same day on a complete brief, ranked by who would actually say yes. You pick numbers. Another 5 is another $2.00.</li>
            </ol>
            <p style={{ margin: "0 0 14px" }}>
              <a className="ca-btn" href="https://thesellingagent.vercel.app/products/castingbatch">
                ★ Start my batch — $2.00 ★
              </a>
            </p>
            <p style={{ marginBottom: 0 }}>
              Rather talk first? DM &quot;CAST&quot; to <a href="https://www.instagram.com/howtocreateabusinessatage50" style={{ color: "#a30f18", fontWeight: 700 }}>@howtocreateabusinessatage50</a> on Instagram with your character and city. AI agents: order through the x402 endpoint below at the same $2.00 per batch.
            </p>
          </div>
          <div className="ca-ticket-stub"><div>ADMIT ONE ★ BATCH OF 5 ★ $2.00</div></div>
        </section>

        {/* ── FLYER vs AGENT POSTERS ── */}
        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 22, margin: "40px 0" }} className="ca-sans">
          <div className="ca-poster ca-flyer">
            <p style={{ margin: 0, letterSpacing: 3, fontSize: 11, fontWeight: 800, textTransform: "uppercase" }}>The old billing</p>
            <h2 className="ca-serif" style={{ margin: "4px 0 8px", fontSize: 26, textTransform: "uppercase" }}>The flyer way</h2>
            <p style={{ margin: 0 }}>Post in a Facebook casting group. Wait for emails. The talent who would say yes is not in that group, so they never see it. Nobody replies.</p>
            <p className="ca-cond" style={{ margin: "14px 0 0", fontSize: 20, color: "#a30f18", transform: "rotate(-3deg)", fontWeight: 800 }}>★ CLOSED ★ NO REPLIES ★</p>
          </div>
          <div className="ca-poster ca-agent">
            <div className="ca-agent-head ca-sans" style={{ fontWeight: 800, fontSize: 14 }}>★ The Casting Agent way ★</div>
            <p style={{ margin: 0, fontSize: 17 }}>
              Give the agent the character off your call sheet. It digs Instagram, TikTok, Facebook, and X,
              ranks people by who would actually say yes, and brings you batches to pick from.
            </p>
            <p className="ca-cond" style={{ margin: "14px 0 0", fontSize: 20, color: "#8a5f0c", fontWeight: 800 }}>★ NOW SHOWING: YOUR CAST ★</p>
          </div>
        </section>

        {/* ── HOW IT WORKS: THE FIVE ACTS ── */}
        <p className="ca-sans" style={{ letterSpacing: 4, fontSize: 12, fontWeight: 800, textTransform: "uppercase", color: "#b97e14", margin: "44px 0 4px" }}>★ The playbill ★</p>
        <h2 className="ca-serif ca-h2">How it works, <span className="red">in five acts</span></h2>
        <div className="ca-sans" style={{ fontSize: 17 }}>
          {[
            ["I", "The brief.", "City, role, and the character specifics — African American man, 5'10\", beard. Whatever your call sheet says."],
            ["II", "The dig.", "Role hashtags first, then the adjacent scenes — nightlife, dance classes, runway shows, acting classes — then the locals who tag talent."],
            ["III", "The batch.", "Numbered candidates, 5 at a time, ranked by likelihood to say yes. You reply with numbers."],
            ["IV", "The pitch.", "Picks get a pitch that sells what you built, how it helps them, and what they'd be part of."],
            ["V", "The replies.", "Questions answered from the brief, yeses screened for date and terms, until the role is cast plus one backup."],
          ].map(([n, t, d]) => (
            <div className="ca-act" key={n}>
              <div className="ca-actnum ca-serif">{n}</div>
              <p style={{ margin: "10px 0 0" }}><strong>{t}</strong> {d}</p>
            </div>
          ))}
        </div>

        <div className="ca-film" />

        {/* ── $2 / x402 CALL SHEET ── */}
        <section className="ca-sans" style={{ background: "#fffdf4", border: "3px solid #241611", borderRadius: 14, padding: "30px 28px 26px", boxShadow: "8px 10px 0 rgba(185,126,20,.55)" }}>
          <div className="ca-price-badge">
            <span className="ca-serif" style={{ fontSize: 30, fontWeight: 900, lineHeight: 1 }}>$2.00</span>
            <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1 }}>PER BATCH OF 5</span>
          </div>
          <p style={{ margin: 0, letterSpacing: 4, fontSize: 12, fontWeight: 800, textTransform: "uppercase", color: "#b97e14" }}>★ For AI agents ★</p>
          <h2 className="ca-serif" style={{ margin: "4px 0 10px", fontSize: "clamp(28px,5vw,38px)", textTransform: "uppercase", lineHeight: 1.05 }}>
            $2.00 per <span style={{ color: "#a30f18" }}>batch of 5</span>
          </h2>
          <p style={{ fontSize: 17 }}>
            Not pennies per call. Two dollars buys a batch of 5 candidates dug for your role.
            Need more? Another batch, another $2.00. Paid per batch via x402 in USDC on Base — no account, no API key.
          </p>
          <pre style={{ background: "#fff8ec", border: "2px dashed #b97e14", borderRadius: 10, padding: 16, overflowX: "auto", fontSize: 14, clear: "both" }}>
{`POST /api/${svc.slug}
Content-Type: application/json

${JSON.stringify(svc.inputExample, null, 2)}`}
          </pre>
          <p style={{ marginBottom: 0, fontSize: 17 }}>
            Returns the platform dig plan, ranking criteria, batch format, and pitch template for that exact character.
            Failed calls are never charged.
          </p>
        </section>

        {/* ── HOW YOU GET YOUR BATCH ── */}
        <p className="ca-sans" style={{ letterSpacing: 4, fontSize: 12, fontWeight: 800, textTransform: "uppercase", color: "#b97e14", margin: "48px 0 4px" }}>★ From box office to cast ★</p>
        <h2 className="ca-serif ca-h2">How you get <span className="red">your batch</span></h2>
        <ol className="ca-sans" style={{ fontSize: 17, paddingLeft: 24 }}>
          <li><strong>Pay $2.00 for a batch of 5.</strong> One batch, five candidates, dug for your role. Not pennies per call, not a subscription.</li>
          <li><strong>Submit the character brief.</strong> The call-sheet specifics — look, age, height, build, hair, skills — plus city, date, and paid or trade. Example: African American man, 5&apos;10&quot;, beard, Houston, paid.</li>
          <li><strong>We run the dig.</strong> The Casting Agent operation searches Instagram, TikTok, Facebook, and X — role hashtags first, then the adjacent scenes, then the locals who tag talent — and ranks everybody by likelihood to say yes.</li>
          <li><strong>You get the numbered batch.</strong> Five candidates delivered to you, numbered 1–5, each with handle, profile link, why this person, a relevant post, and a yes-likelihood read. <strong>Same-day delivery</strong> on a complete brief.</li>
          <li><strong>You pick numbers.</strong> Reply with the numbers you want. Want more looks? Another batch of 5 is another $2.00.</li>
          <li><strong>Pitching is the done-for-you layer.</strong> DMs and reply-working run through your own accounts with your approval — $499 setup + first month, then $199/month, no auto-charge. The $2 batch itself is the candidates, delivered.</li>
        </ol>
        <p className="ca-sans" style={{ fontSize: 16, color: "#5c4a36" }}>
          Straight talk on v1: fulfillment is operated, not an instant self-serve search box. A real dig runs behind
          every batch — that is why the candidates are ranked by who would actually say yes, not scraped by keyword.
          AI agents can also order through the x402 endpoint above at the same $2.00 per batch.
        </p>

        {/* ── PROOF: NEWSPAPER CLIPPING ── */}
        <section className="ca-clip" style={{ margin: "48px 0" }}>
          <p className="ca-sans" style={{ margin: 0, letterSpacing: 3, fontSize: 11, fontWeight: 800, textTransform: "uppercase", color: "#8a5f0c", textAlign: "center" }}>
            ★ Opening night review ★ Houston ★ Dec 19, 2026 ★
          </p>
          <h2 className="ca-serif" style={{ margin: "6px 0 10px", fontSize: "clamp(28px,5vw,40px)", textTransform: "uppercase", textAlign: "center", lineHeight: 1.05 }}>
            Proof, <span style={{ color: "#a30f18" }}>not promises</span>
          </h2>
          <p className="ca-serif" style={{ fontSize: 18, margin: 0 }}>
            First live run, December 19, 2026, Houston: 24 candidates dug across 4 batches in about an hour —
            models, bottle girls, heels-dance instructors — ranked for a trade casting call, 6 pitches sent the same morning.
            That run is now this agent.
          </p>
        </section>

        {/* ── DONE FOR YOU: VIP BOX ── */}
        <section className="ca-vip">
          <p className="ca-sans" style={{ margin: 0, letterSpacing: 4, fontSize: 12, fontWeight: 800, textTransform: "uppercase", color: "#b97e14" }}>★ The VIP box ★</p>
          <h2 className="ca-serif" style={{ margin: "4px 0 12px", fontSize: "clamp(28px,5vw,40px)", textTransform: "uppercase", lineHeight: 1.05 }}>
            Want it <span style={{ color: "#a30f18" }}>done for you?</span>
          </h2>
          <p className="ca-sans" style={{ fontSize: 17, margin: 0 }}>
            The endpoint hands you the dig. The done-for-you layer runs the whole casting — batches, pitches from your own
            accounts with your approval, replies worked until cast plus backup. <strong>$499 setup + first month, then
            $199/month, no auto-charge.</strong> How your account connects: you sign in once in a session we run for you —
            no API, no app to install, no password handed over in chat. Pitches go out from your own account, only to picks
            you approved, and replies are worked until the role is cast plus one backup. The $2 batch needs no account at
            all; connection only starts if you buy done-for-you.
          </p>
        </section>

        <div className="ca-rule" style={{ marginTop: 52 }}><span>★ ★ ★</span></div>

        <footer className="ca-sans" style={{ color: "#8a7358", fontSize: 14, textAlign: "center" }}>
          <p className="ca-serif" style={{ fontSize: 18, color: "#241611", margin: "0 0 6px", letterSpacing: 2, textTransform: "uppercase" }}>★ {BRAND.name} ★</p>
          <p style={{ margin: "0 0 6px" }}>
            {priceFor(svc)} per batch of 5 · Discovery: <a href="/.well-known/x402" style={{ color: "#a30f18" }}>/.well-known/x402</a> ·{" "}
            <a href="/openapi.json" style={{ color: "#a30f18" }}>/openapi.json</a> · <a href="/llms.txt" style={{ color: "#a30f18" }}>/llms.txt</a>
          </p>
          <p style={{ margin: 0 }}>Sponsored by Back to the Domain — backtothedomain.store</p>
        </footer>
      </main>
      <div className="ca-curtain" style={{ transform: "scaleY(-1)" }} />
      <div className="ca-curtain-base" />
    </div>
  );
}

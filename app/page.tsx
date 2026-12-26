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
  const cta = (
    <a className="ca-btn" href="https://thesellingagent.vercel.app/products/castingbatch">
      ★ Start my batch — $2.00 ★
    </a>
  );
  return (
    <div className="ca-wrap">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="ca-curtain-base" />
      <div className="ca-curtain" />
      <main style={{ maxWidth: 880, margin: "0 auto", padding: "36px 24px 72px", lineHeight: 1.55 }}>

        <header className="ca-marquee">
          <div className="ca-bulbs" />
          <p className="ca-sans" style={{ letterSpacing: 5, fontSize: 13, fontWeight: 800, textTransform: "uppercase", color: "#a30f18", margin: "6px 0 0" }}>
            ★ For independent filmmakers ★
          </p>
          <p className="ca-serif ca-gold" style={{ fontSize: "clamp(38px,8vw,66px)", fontWeight: 900, letterSpacing: 3, margin: "2px 0 4px", textTransform: "uppercase", lineHeight: 1.05 }}>
            Casting Agent
          </p>
          <div className="ca-bulbs" />
          <div className="ca-starburst ca-sans">NOW<br />CASTING!</div>
        </header>

        {/* 30-SECOND TEST: what / what he gets / why $2 */}
        <h1 className="ca-serif ca-hero" style={{ textAlign: "center" }}>
          Your role. Cast.
          <br />
          <span className="red">No flyer. No silence.</span>
        </h1>
        <p className="ca-sans" style={{ fontSize: 20, textAlign: "center", maxWidth: 640, margin: "14px auto 0" }}>
          Send the character off your call sheet. We dig Instagram, TikTok, Facebook, and X and send back
          <strong style={{ color: "#a30f18" }}> 5 candidates ranked by who would say yes</strong> — same day.
        </p>
        <p className="ca-sans" style={{ fontSize: 18, textAlign: "center", maxWidth: 640, margin: "12px auto 0", color: "#5c4a36" }}>
          Why $2? Because the talent you want never sees your Facebook-group flyer — they&apos;re not in the group.
          Days of silence, or five names today, for two dollars.
        </p>
        <p style={{ textAlign: "center", margin: "24px 0 6px" }}>{cta}</p>
        <p className="ca-sans" style={{ textAlign: "center", margin: 0, fontSize: 15, color: "#5c4a36" }}>
          Card checkout · no account · no wallet · another 5 is another $2
        </p>


        {/* ADD TO YOUR AGENT — prominent, all five named */}
        <section className="ca-sans" style={{ margin: "30px auto 4px", maxWidth: 680, background: "#a30f18", color: "#fff8ec", border: "3px solid #241611", outline: "3px solid #c9962e", borderRadius: 14, padding: "20px 22px", textAlign: "center", boxShadow: "8px 10px 0 rgba(36,22,17,.85)" }}>
          <h2 className="ca-serif" style={{ margin: "0 0 8px", fontSize: "clamp(22px,4.5vw,30px)", textTransform: "uppercase", lineHeight: 1.15 }}>
            ★ Add Casting Agent to your agent ★
          </h2>
          <p style={{ margin: "0 0 12px", fontSize: 18 }}>
            Add it to your <strong>ChatGPT, Gemini, Claude, Perplexity, or Grok</strong> agent — then just tell your agent who to cast.
          </p>
          <p style={{ margin: "0 0 10px", fontSize: 15 }}>
            ChatGPT &amp; Claude: Settings → Connectors → Add custom connector → paste:
          </p>
          <pre style={{ background: "#fff8ec", color: "#241611", borderRadius: 8, padding: "12px 14px", overflowX: "auto", fontSize: 15, fontWeight: 700, margin: "0 0 10px" }}>
            https://castingagent.vercel.app/api/mcp
          </pre>
          <p style={{ margin: 0, fontSize: 15 }}>
            Gemini, Perplexity &amp; Grok: point your agent at{" "}
            <a href="/skill.md" style={{ color: "#ffe9a8", fontWeight: 800 }}>castingagent.vercel.app/skill.md</a>
          </p>
        </section>

        <figure style={{ margin: "26px auto 2px", width: 260, maxWidth: "70vw", padding: 7, background: "#fffdf4", border: "2px dashed #c9962e", outline: "2px solid #241611", borderRadius: 4, boxShadow: "5px 6px 0 rgba(163,15,24,.85)", transform: "rotate(-2deg)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/wilfred-director-chair.jpg" alt="Wilfred in a green tracksuit sitting in a director's chair on set, looking at his phone in front of a red curtain" style={{ display: "block", width: "100%", height: "auto" }} />
        </figure>

        {/* HOW: 3 steps */}
        <section className="ca-ticket ca-sans" style={{ margin: "40px 0" }}>
          <div className="ca-ticket-main">
            <h2 className="ca-serif" style={{ margin: "0 0 12px", fontSize: "clamp(26px,5vw,36px)", textTransform: "uppercase", lineHeight: 1.05 }}>
              Three steps. <span style={{ color: "#a30f18" }}>That&apos;s it.</span>
            </h2>
            <ol style={{ fontSize: 18, margin: 0, paddingLeft: 24, display: "grid", gap: 8 }}>
              <li><strong>Pay $2.</strong></li>
              <li><strong>Send the brief</strong> — look, age, height, build, hair, skills, city, date, paid or trade.</li>
              <li><strong>Pick numbers.</strong> Your numbered batch of 5 lands same day on a complete brief.</li>
            </ol>
            <p style={{ margin: "16px 0 0", fontSize: 16 }}>
              Rather talk first? DM &quot;CAST&quot; to{" "}
              <a href="https://www.instagram.com/howtocreateabusinessatage50" style={{ color: "#a30f18", fontWeight: 700 }}>@howtocreateabusinessatage50</a>.
            </p>
          </div>
          <div className="ca-ticket-stub"><div>ADMIT ONE ★ BATCH OF 5 ★ $2.00</div></div>
        </section>

        {/* PROOF */}
        <section className="ca-clip" style={{ margin: "44px 0" }}>
          <p className="ca-sans" style={{ margin: 0, letterSpacing: 3, fontSize: 11, fontWeight: 800, textTransform: "uppercase", color: "#8a5f0c", textAlign: "center" }}>
            ★ Houston ★ Dec 19, 2026 ★
          </p>
          <p className="ca-serif" style={{ fontSize: 20, margin: "10px 0 0", textAlign: "center" }}>
            First live run: <strong>24 candidates in about an hour</strong>, ranked for a trade casting call, 6 pitches sent that morning. That run is now this agent.
          </p>
        </section>

        {/* DONE FOR YOU */}
        <section className="ca-vip ca-sans">
          <h2 className="ca-serif" style={{ margin: "0 0 10px", fontSize: "clamp(26px,5vw,36px)", textTransform: "uppercase", lineHeight: 1.05 }}>
            Want it <span style={{ color: "#a30f18" }}>done for you?</span>
          </h2>
          <p style={{ fontSize: 17, margin: 0 }}>
            We run the whole casting: batches, pitches from your account to your approved picks, replies worked until cast plus backup.
            <strong> $499 setup + first month, then $199/month, no auto-charge.</strong> You sign in once in a session we run — no password in chat.
          </p>
        </section>

        <div className="ca-film" />

        {/* AGENTS */}
        <section className="ca-sans" style={{ fontSize: 16 }}>
          <h2 className="ca-serif" style={{ margin: "0 0 8px", fontSize: 26, textTransform: "uppercase" }}>
            AI agents: <span style={{ color: "#a30f18" }}>$2.00 / batch</span>
          </h2>
          <p style={{ margin: "0 0 12px" }}>
            Pay per batch via x402 in USDC on Base. No account, no API key. Returns the dig plan, ranking criteria, batch format, and pitch template. Failed calls are never charged.
          </p>
          <pre style={{ background: "#fff8ec", border: "2px dashed #b97e14", borderRadius: 10, padding: 16, overflowX: "auto", fontSize: 14, margin: 0 }}>
{`POST /api/${svc.slug}
${JSON.stringify(svc.inputExample, null, 2)}`}
          </pre>
          <p style={{ color: "#5c4a36", fontSize: 15 }}>
            Straight talk: v1 fulfillment is operated — a real dig runs behind every batch. That&apos;s why candidates are ranked by who would say yes, not scraped by keyword.
          </p>
        </section>


        {/* ADD TO YOUR AGENT */}
        <section className="ca-sans" style={{ fontSize: 16, marginTop: 36 }}>
          <h2 className="ca-serif" style={{ margin: "0 0 8px", fontSize: 26, textTransform: "uppercase" }}>
            Add Casting Agent <span style={{ color: "#a30f18" }}>to your agent</span>
          </h2>
          <p style={{ margin: "0 0 12px" }}>
            Add Casting Agent to your ChatGPT, Gemini, Claude, Perplexity, or Grok agent. ChatGPT & Claude take the MCP connector: Settings → Connectors → Add custom connector → paste:
          </p>
          <pre style={{ background: "#fff8ec", border: "2px dashed #b97e14", borderRadius: 10, padding: 16, overflowX: "auto", fontSize: 15, margin: "0 0 12px" }}>
            https://castingagent.vercel.app/api/mcp
          </pre>
          <p style={{ margin: 0 }}>
            Gemini, Grok, or Perplexity? Point your agent at <a href="/skill.md" style={{ color: "#a30f18" }}>castingagent.vercel.app/skill.md</a> — same $2.00 batch, same yes-ranked five.
          </p>
        </section>

        <div className="ca-rule" style={{ marginTop: 48 }}><span>★ ★ ★</span></div>
        <p style={{ textAlign: "center", margin: "0 0 28px" }}>{cta}</p>

        <footer className="ca-sans" style={{ color: "#8a7358", fontSize: 14, textAlign: "center" }}>
          <p className="ca-serif" style={{ fontSize: 18, color: "#241611", margin: "0 0 6px", letterSpacing: 2, textTransform: "uppercase" }}>★ {BRAND.name} ★</p>
          <p style={{ margin: "0 0 6px" }}>
            {priceFor(svc)} per batch of 5 · <a href="/.well-known/x402" style={{ color: "#a30f18" }}>/.well-known/x402</a> ·{" "}
            <a href="/openapi.json" style={{ color: "#a30f18" }}>/openapi.json</a> · <a href="/llms.txt" style={{ color: "#a30f18" }}>/llms.txt</a> · <a href="/skill.md" style={{ color: "#a30f18" }}>/skill.md</a> · <a href="/api/mcp" style={{ color: "#a30f18" }}>/api/mcp</a>
          </p>
          <p style={{ margin: 0 }}>Sponsored by Back to the Domain — backtothedomain.store</p>
        </footer>
      </main>
      <div className="ca-curtain" style={{ transform: "scaleY(-1)" }} />
      <div className="ca-curtain-base" />
    </div>
  );
}

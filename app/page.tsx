import { BRAND, SERVICES, priceFor } from "@/lib/agent-config";

const sans = "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif";

export default function Home() {
  const svc = SERVICES[0];
  return (
    <main style={{ maxWidth: 820, margin: "0 auto", padding: "56px 24px 96px", lineHeight: 1.6 }}>
      <p style={{ fontFamily: sans, letterSpacing: 3, fontSize: 12, textTransform: "uppercase", color: "#b3541e", margin: 0 }}>
        For independent filmmakers
      </p>
      <h1 style={{ fontSize: 52, lineHeight: 1.05, margin: "12px 0" }}>
        Stop posting flyers.
        <br />
        Hand the role to the agent.
      </h1>
      <p style={{ fontSize: 20, color: "#5c4a36" }}>{BRAND.tagline}</p>
      <p style={{ fontFamily: sans, fontSize: 18 }}>
        <strong>Batches ranked by who would say yes.</strong> And here is the part the flyer never fixes: there is a
        lot of talent out there willing and looking for a project like yours — but most of them will never see your
        flyer in a Facebook group, because they are not part of that group. They never discover your project. This
        solves that problem: we go find them where they already are.
      </p>

      <section style={{ background: "#fff", border: "2px solid #b3541e", borderRadius: 16, padding: 24, margin: "28px 0", fontFamily: sans }}>
        <h2 style={{ marginTop: 0, fontSize: 28 }}>Start here — filmmakers</h2>
        <ol style={{ fontSize: 17, margin: "12px 0" }}>
          <li><strong>Pay $2.00 by card</strong> for a batch of 5. No wallet, no account.</li>
          <li><strong>Send the character brief</strong> off your call sheet — look, age, height, build, hair, skills — plus city, date, and paid or trade.</li>
          <li><strong>Get your numbered batch of 5</strong> the same day on a complete brief, ranked by who would actually say yes. You pick numbers. Another 5 is another $2.00.</li>
        </ol>
        <p>
          <a href="https://thesellingagent.vercel.app/products/castingbatch" style={{ display: "inline-block", background: "#b3541e", color: "#fff", padding: "14px 26px", borderRadius: 10, fontSize: 18, fontWeight: 700, textDecoration: "none" }}>
            Start my batch — $2.00
          </a>
        </p>
        <p style={{ marginBottom: 0 }}>
          Rather talk first? DM &quot;CAST&quot; to <a href="https://www.instagram.com/howtocreateabusinessatage50" style={{ color: "#b3541e" }}>@howtocreateabusinessatage50</a> on Instagram with your character and city. AI agents: order through the x402 endpoint below at the same $2.00 per batch.
        </p>
      </section>

      <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, margin: "36px 0", fontFamily: sans }}>
        <div style={{ background: "#fff", border: "1px solid #ecd9bd", borderRadius: 14, padding: 20 }}>
          <h2 style={{ marginTop: 0, fontSize: 18 }}>The flyer way</h2>
          <p>Post in a Facebook casting group. Wait for emails. The talent who would say yes is not in that group, so they never see it. Nobody replies.</p>
        </div>
        <div style={{ background: "#2b2118", color: "#fff8ec", borderRadius: 14, padding: 20 }}>
          <h2 style={{ marginTop: 0, fontSize: 18 }}>The Casting Agent way</h2>
          <p>
            Give the agent the character off your call sheet. It digs Instagram, TikTok, Facebook, and X,
            ranks people by who would actually say yes, and brings you batches to pick from.
          </p>
        </div>
      </section>

      <h2 style={{ fontSize: 30 }}>How it works</h2>
      <ol style={{ fontFamily: sans, fontSize: 17 }}>
        <li><strong>The brief.</strong> City, role, and the character specifics — African American man, 5&apos;10&quot;, beard. Whatever your call sheet says.</li>
        <li><strong>The dig.</strong> Role hashtags first, then the adjacent scenes — nightlife, dance classes, runway shows, acting classes — then the locals who tag talent.</li>
        <li><strong>The batch.</strong> Numbered candidates, 5 at a time, ranked by likelihood to say yes. You reply with numbers.</li>
        <li><strong>The pitch.</strong> Picks get a pitch that sells what you built, how it helps them, and what they&apos;d be part of.</li>
        <li><strong>The replies.</strong> Questions answered from the brief, yeses screened for date and terms, until the role is cast plus one backup.</li>
      </ol>

      <section style={{ background: "#fff", border: "2px solid #b3541e", borderRadius: 16, padding: 24, margin: "36px 0", fontFamily: sans }}>
        <h2 style={{ marginTop: 0, fontSize: 28 }}>$2.00 per batch of 5</h2>
        <p>
          Not pennies per call. Two dollars buys a batch of 5 candidates dug for your role.
          Need more? Another batch, another $2.00. Paid per batch via x402 in USDC on Base — no account, no API key.
        </p>
        <pre style={{ background: "#fff8ec", border: "1px solid #ecd9bd", borderRadius: 10, padding: 16, overflowX: "auto", fontSize: 14 }}>
{`POST /api/${svc.slug}
Content-Type: application/json

${JSON.stringify(svc.inputExample, null, 2)}`}
        </pre>
        <p style={{ marginBottom: 0 }}>
          Returns the platform dig plan, ranking criteria, batch format, and pitch template for that exact character.
          Failed calls are never charged.
        </p>
      </section>

      
      <h2 style={{ fontSize: 30 }}>How you get your batch</h2>
      <ol style={{ fontFamily: sans, fontSize: 17 }}>
        <li><strong>Pay $2.00 for a batch of 5.</strong> One batch, five candidates, dug for your role. Not pennies per call, not a subscription.</li>
        <li><strong>Submit the character brief.</strong> The call-sheet specifics — look, age, height, build, hair, skills — plus city, date, and paid or trade. Example: African American man, 5&apos;10&quot;, beard, Houston, paid.</li>
        <li><strong>We run the dig.</strong> The Casting Agent operation searches Instagram, TikTok, Facebook, and X — role hashtags first, then the adjacent scenes, then the locals who tag talent — and ranks everybody by likelihood to say yes.</li>
        <li><strong>You get the numbered batch.</strong> Five candidates delivered to you, numbered 1–5, each with handle, profile link, why this person, a relevant post, and a yes-likelihood read. <strong>Same-day delivery</strong> on a complete brief.</li>
        <li><strong>You pick numbers.</strong> Reply with the numbers you want. Want more looks? Another batch of 5 is another $2.00.</li>
        <li><strong>Pitching is the done-for-you layer.</strong> DMs and reply-working run through your own accounts with your approval — $499 setup + first month, then $199/month, no auto-charge. The $2 batch itself is the candidates, delivered.</li>
      </ol>
      <p style={{ fontFamily: sans, fontSize: 16, color: "#5c4a36" }}>
        Straight talk on v1: fulfillment is operated, not an instant self-serve search box. A real dig runs behind
        every batch — that is why the candidates are ranked by who would actually say yes, not scraped by keyword.
        AI agents can also order through the x402 endpoint below at the same $2.00 per batch.
      </p>

      <h2 style={{ fontSize: 30 }}>Proof, not promises</h2>
      <p style={{ fontFamily: sans, fontSize: 17 }}>
        First live run, December 19, 2026, Houston: 24 candidates dug across 4 batches in about an hour —
        models, bottle girls, heels-dance instructors — ranked for a trade casting call, 6 pitches sent the same morning.
        That run is now this agent.
      </p>

      <h2 style={{ fontSize: 30 }}>Want it done for you?</h2>
      <p style={{ fontFamily: sans, fontSize: 17 }}>
        The endpoint hands you the dig. The done-for-you layer runs the whole casting — batches, pitches from your own
        accounts with your approval, replies worked until cast plus backup. <strong>$499 setup + first month, then
        $199/month, no auto-charge.</strong> How your account connects: you sign in once in a session we run for you —
        no API, no app to install, no password handed over in chat. Pitches go out from your own account, only to picks
        you approved, and replies are worked until the role is cast plus one backup. The $2 batch needs no account at
        all; connection only starts if you buy done-for-you.
      </p>

      <footer style={{ fontFamily: sans, color: "#8a7358", marginTop: 56, fontSize: 14 }}>
        <p>
          {BRAND.name} · {priceFor(svc)} per batch of 5 · Discovery: <a href="/.well-known/x402" style={{ color: "#b3541e" }}>/.well-known/x402</a> ·{" "}
          <a href="/openapi.json" style={{ color: "#b3541e" }}>/openapi.json</a> · <a href="/llms.txt" style={{ color: "#b3541e" }}>/llms.txt</a>
        </p>
        <p>Sponsored by Back to the Domain — backtothedomain.store</p>
      </footer>
    </main>
  );
}

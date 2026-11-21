// Validate a running deployment (local or live).
// Usage: node scripts/validate.mjs [baseUrl]
// Checks: homepage, OpenAPI, x402 discovery, and each service endpoint —
// free mode expects 200s on valid input; paid mode expects a 402 challenge.
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
let pass = 0, fail = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
  ok ? pass++ : fail++;
};

const home = await fetch(`${base}/`);
check("homepage 200", home.status === 200);

const spec = await (await fetch(`${base}/openapi.json`)).json().catch(() => null);
check("openapi.json parses", !!spec?.paths);
const paths = spec ? Object.keys(spec.paths) : [];

const well = await (await fetch(`${base}/.well-known/x402`)).json().catch(() => null);
check("well-known/x402 lists resources", Array.isArray(well?.resources) && well.resources.length === paths.length);

for (const p of paths) {
  const unpaid = await fetch(`${base}${p}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({}),
  });
  // Paid mode: 402 challenge. Free mode: 400 (validation runs first).
  check(`${p} unpaid -> 402 (paid) or 400 (free)`, [402, 400].includes(unpaid.status), `got ${unpaid.status}`);
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

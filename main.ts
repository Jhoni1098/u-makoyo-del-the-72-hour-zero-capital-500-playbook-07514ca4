// The 72-Hour Zero-Capital $500 Playbook.
// Writes one short, followable playbook to /output/entry.txt.
// No dependencies; runs on Node 22. The gate requires 1-1000 chars,
// so the program refuses to write an over-long playbook.
import { mkdirSync, writeFileSync } from "node:fs";

const steps = [
  "72-HOUR ZERO-CAPITAL $500 PLAYBOOK — start $0, paid on delivery.",
  "H0-2 SETUP: free Gmail, PayPal, Stripe, Upwork, Fiverr accounts; AI assistant free tier. Offer: 'Fix your broken Shopify checkout in 24h.'",
  "H2-6 PROOF: AI-build a demo fix on a free Shopify dev store (dead cart button, checkout error). Record a free 60-sec Loom video.",
  "H6-14 OUTREACH 1 — Upwork: buyer = Shopify owners losing sales to abandoned carts. Apply to 10 'Shopify checkout help' jobs. Script: 'Hi [name], your checkout fails at [step] — I fixed the same bug here [Loom]. $150, fixed in 24h, pay on delivery. Start today?'",
  "H14-38 DELIVER: fix buyer 1, collect $150 via PayPal. Same fix for buyer 2: $150 more.",
  "H38-48 OUTREACH 2 — Fiverr + X DMs: buyer = Etsy sellers whose photos crop badly on mobile. Script: 'Hi, your listing photos crop on mobile — I rebuild 5 for $100 in 12h, pay on delivery.'",
  "H48-72 DELIVER: 2 Etsy jobs x $100 = $200. TOTAL: $150+$150+$200 = $500 in 72h. No blog, no audience, no ads.",
];

const playbook = steps.join("\n");
if (playbook.length === 0 || playbook.length > 1000) {
  throw new Error(`Playbook must be 1-1000 chars, got ${playbook.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", playbook, "utf8");
console.log(`Wrote /output/entry.txt (${playbook.length} chars).`);

# Honest Checkout Audit

**Dark-pattern self-audit evidence pack for e-commerce — all 13 CCPA patterns, an evidence-gated certificate draft, offline, EN/HI/MR. No evidence, no certificate.**

[![CI](https://github.com/mishraak247/honest-checkout-audit/actions/workflows/ci.yml/badge.svg)](https://github.com/mishraak247/honest-checkout-audit/actions/workflows/ci.yml)
![License: MIT](https://img.shields.io/badge/license-MIT-green)
![Version](https://img.shields.io/badge/version-0.1.0-blue)

![Honest Checkout Audit](docs/social-preview.svg)

**Live demo:** https://mishraak247.github.io/honest-checkout-audit/ · **Status:** v0.1.0, working; not legal advice.

## Why now

From **1 January 2027**, India's Consumer Protection (E-Commerce) (Amendment) Rules, 2026 (G.S.R. 789(E), 9 Sep 2026), Rule 4(15), require every e-commerce entity to comply with the CCPA *Guidelines for Prevention and Regulation of Dark Patterns, 2023*, conduct a **yearly self-audit**, and **prominently display a certificate**. The Rules prescribe no audit method, evidence format, or certificate contents — entities must design and document a credible process themselves. A certificate displayed while dark patterns remain may itself be a false statement.

Existing tools scan shoppers' pages or audit code with an AI skill. Sellers instead need a defensible record: for each of the 13 specified patterns, a plain-language test, the evidence to capture, a status, and a certificate draft that **refuses to generate** until every pattern is checked with evidence.

## Quickstart

```bash
node src/cli.mjs examples/sample-audit.json            # audit report (exit 0 = certifiable)
node src/cli.mjs examples/sample-audit.json --certificate
npm test
```

Or open `index.html` (or the live demo), fill the checklist in English, हिन्दी or मराठी, and export the report/certificate. Everything runs locally; nothing is uploaded.

## How it works

- `src/core.mjs` — the 13-pattern dataset (test question, evidence to capture, severity, EN/HI/MR names), `auditReport()`, `certificateDraft()`, `reportMarkdown()`. Pure functions, zero dependencies.
- A pattern blocks certification if it **fails**, is **unchecked**, or **passes without recorded evidence**. Missing entity/scope/auditor/date also blocks.
- The certificate draft names entity, scope, auditor, date and standard — review and sign it yourself; this tool never certifies for you.
- `src/cli.mjs` — same checks for CI/records: exit 1 while blockers remain.

## Sources

- CCPA, *Guidelines for Prevention and Regulation of Dark Patterns, 2023* (30 Nov 2023) — 13 specified patterns.
- Consumer Protection (E-Commerce) (Amendment) Rules, 2026, G.S.R. 789(E) — Rule 4(15), in force 1 Jan 2027.
- Legal 500, "Building A Defensible Dark Pattern Self-Audit" (Dec 2026) — evidence and certificate contents a regulator can test.

Pattern summaries here are our own words, not legal text. Confirm current requirements with your adviser.

## Roadmap

See issues: evidence-pack export (zip manifest + hashes), EU DSA / FTC pattern mapping, Hindi/Marathi report export, audit-history diff between years.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), [SECURITY.md](SECURITY.md). MIT licensed — see [LICENSE](LICENSE).

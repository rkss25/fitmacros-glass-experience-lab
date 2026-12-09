# fitmacros website rebuild

Canonical website root: `website/rebuild`. Sole review deployment target: existing, Git-linked `fitmacros-glass-experience-lab`. The owner has authorized completing and publishing the protected review without prior screenshot approval; visual acceptance follows actual browsing. Do not enable public indexing, connect public domains, or change production/native code.

Node 24.x is the Vercel runtime. Local validation uses Node 22.16.0.

```sh
node --test captures.test.mjs tests/*.test.mjs
node build.mjs --review ./dist
node serve.mjs ./dist 4173
```

Use a fresh output directory. `--preview` is local-only. Default full mode rejects unverified mandatory native/launch claims and does not emit public SEO without separate authorization. Review includes all 40 required routes and the currently ready support guides; conditional and unreleased native workflows are intentionally withheld. Original article bodies, dates, source references and related links are retained from production read-only SHA `5cc169604d0d7d0e80ff08f34c28f901d74280fd`; `site-content.mjs` is canonical. Existing web-service legal text is presented with a review-only scope note; final legal approval remains required. All app visuals are sample illustrations, not physical device proof.

Self-hosted Work Sans and Manrope variable WOFF2 subsets are derived from the upstream SIL OFL files verified during this delivery. Local WebP assets and their digest-bound actual decode receipts are part of the same canonical registry. `vercel.json` applies private review headers and site-only CSP. For the source migration and reproducibility scripts see `tools/`, and for validation evidence see `IMPLEMENTATION_PROGRESS.md`.

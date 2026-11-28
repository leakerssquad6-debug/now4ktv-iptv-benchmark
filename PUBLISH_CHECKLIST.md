# GitHub Publishing Checklist — Now4KTV IPTV Benchmark

## Repository setup

- [x] Create public repository `now4ktv-iptv-benchmark` under `leakerssquad6-debug`
- [x] Use a short description without unverified claims
- [ ] Add topics: `iptv`, `benchmark`, `m3u`, `epg`
- [ ] Add a LICENSE (MIT or another approved license)

## Content checks

- [x] `README.md`: "best iptv service" appears in the first 100 words
- [x] One natural link to `https://www.now4ktv.com` in README, one in `docs/index.md`
- [x] No fabricated ratings, stars, reviews, trials, or prices
- [x] Every data row carries a provenance label
- [x] Benchmark protocol labelled as proposed, not measured
- [ ] Validate all links resolve

## GitHub Pages

- [ ] Settings → Pages → Source: `main` branch, `/docs` folder
- [ ] Confirm published URL
- [ ] Add `canonical_url` front matter (already in `docs/index.md`)

## Compliance (avoid site reputation abuse)

- [ ] No doorway pages whose only purpose is borrowed authority
- [ ] No mass PRs to unrelated repositories
- [ ] No fake stars, fake reviews, or link farms
- [ ] Each placement is useful on its own; one natural link per placement

## Verification

- [ ] Open repository via `zirek-browser open` and check `zirek-browser text`
- [ ] Confirm Pages URL serves the article
- [ ] Record the date of verification

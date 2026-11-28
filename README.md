# Now4KTV — IPTV Service Benchmark

A reproducible method and open dataset for evaluating the **best iptv service** for your setup, instead of trusting marketing claims. This repository documents the protocol, the data template, and a dependency-free script that checks M3U stream availability and latency.

## Why this exists

Choosing the best iptv service usually means comparing unstable sources, EPG quality, device support, and peak-hour reliability. Now4KTV publishes the benchmark methodology and the raw measurements so the comparison can be reproduced. Learn more about the service at [https://www.now4ktv.com](https://www.now4ktv.com).

## What is measured

- Stream availability (HTTP status / timeout) for each M3U entry
- Response latency per stream
- EPG availability (`epg.xml` / `epg.xml.gz`)
- Device and player compatibility notes
- Peak-hour stability (to be filled with measured results)

## Protocol (proposed, not yet measured)

- Test window: 5 consecutive evenings, 20:00–22:00 local time
- Devices: Smart TV, Fire Stick, Android TV, mobile, desktop player
- Metrics: availability, latency, buffering events, EPG accuracy, support response
- Each result must be labelled **Measured**, **User-provided**, or **Estimated**

No measured ranking is published in this README yet. Results will be added to `data/providers.csv` with a source label for every row.

## Repository contents

| Path | Purpose |
|---|---|
| `docs/index.md` | Technical article: how the benchmark works |
| `docs/best-iptv-service.md` | Reader guide: 7 checks before subscribing to a provider |
| `scripts/check-iptv.mjs` | Node.js M3U checker (built-in modules only) |
| `data/providers.csv` | Data template + verified competitor facts |
| `PUBLISH_CHECKLIST.md` | GitHub publication and compliance checklist |

## Run the checker

```bash
node scripts/check-iptv.mjs path/to/playlist.m3u
```

It prints a summary and writes a JSON report. Exit codes: `0` ≥ 80% online, `1` ≥ 50%, `2` below 50%.

## Contributing

Contributions that add reproducible measurements are welcome. Do not submit fake reviews, fabricated ratings, or promotional-only links. Keep one natural link to the canonical site per placement.

## Status

Files are prepared for GitHub publication. Nothing unverified is presented as a measured result.

---

*Prepared November 2026. Unverified marketing claims are intentionally excluded.*

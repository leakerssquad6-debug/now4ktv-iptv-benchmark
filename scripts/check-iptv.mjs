#!/usr/bin/env node
/**
 * IPTV Service Checker
 * Dependency-free Node.js script: reads an M3U playlist, tests each stream URL
 * for availability and latency, prints a report and writes a JSON report.
 *
 * Usage: node check-iptv.mjs path/to/playlist.m3u
 * Exit codes: 0 >= 80% online, 1 >= 50% online, 2 < 50% online.
 */
import fs from 'fs';
import http from 'http';
import https from 'https';

const CONCURRENCY = 10;
const TIMEOUT_MS = 8000;

function parseM3U(content) {
  const lines = content.split(/\r?\n/);
  const entries = [];
  let title = '';
  for (const raw of lines) {
    const line = raw.trim();
    if (line.startsWith('#EXTINF:')) {
      const name = line.match(/tvg-name="([^"]+)"/) || line.match(/,([^,]+)$/);
      title = name ? name[1].trim() : 'Untitled';
      continue;
    }
    if (!line || line.startsWith('#')) continue;
    if (/^https?:\/\//i.test(line)) entries.push({ title, url: line });
    title = '';
  }
  return entries;
}

function checkUrl(entry) {
  return new Promise(resolve => {
    const started = Date.now();
    let finished = false;
    const done = result => {
      if (finished) return;
      finished = true;
      resolve({ ...entry, ...result, latencyMs: Date.now() - started });
    };
    let mod;
    try { mod = entry.url.startsWith('https://') ? https : http; }
    catch { return done({ online: false, status: null, error: 'invalid url' }); }
    const req = mod.request(entry.url, { method: 'GET', timeout: TIMEOUT_MS, headers: { 'User-Agent': 'Now4KTV-checker/1.0' } }, res => {
      res.resume();
      done({ online: res.statusCode >= 200 && res.statusCode < 400, status: res.statusCode, error: null });
    });
    req.on('timeout', () => req.destroy(new Error('timeout')));
    req.on('error', err => done({ online: false, status: null, error: err.message }));
  });
}

async function checkAll(entries) {
  const results = [];
  for (let i = 0; i < entries.length; i += CONCURRENCY) {
    const batch = entries.slice(i, i + CONCURRENCY);
    results.push(...await Promise.all(batch.map(checkUrl)));
  }
  return results;
}

function report(results) {
  const online = results.filter(r => r.online).length;
  const latencies = results.filter(r => r.online).map(r => r.latencyMs).sort((a, b) => a - b);
  const ratio = results.length ? online / results.length : 0;
  return {
    generatedAt: new Date().toISOString(),
    total: results.length,
    online,
    offline: results.length - online,
    onlineRatio: Number(ratio.toFixed(3)),
    avgLatencyMs: latencies.length ? Math.round(latencies.reduce((a, b) => a + b, 0) / latencies.length) : null,
    p95LatencyMs: latencies.length ? latencies[Math.min(latencies.length - 1, Math.floor(latencies.length * 0.95))] : null,
    exitCode: ratio >= 0.8 ? 0 : ratio >= 0.5 ? 1 : 2,
    streams: results,
  };
}

async function main() {
  const file = process.argv[2];
  if (!file) {
    console.error('Usage: node check-iptv.mjs path/to/playlist.m3u');
    process.exitCode = 2;
    return;
  }
  const content = fs.readFileSync(file, 'utf8');
  const entries = parseM3U(content);
  if (!entries.length) {
    console.error('No stream URLs found in the M3U file.');
    process.exitCode = 2;
    return;
  }
  console.log(`Checking ${entries.length} streams from ${file}...`);
  const data = report(await checkAll(entries));
  console.log(`Online: ${data.online}/${data.total} (${(data.onlineRatio * 100).toFixed(1)}%)`);
  console.log(`Average latency: ${data.avgLatencyMs ?? 'n/a'} ms | p95: ${data.p95LatencyMs ?? 'n/a'} ms`);
  for (const s of data.streams.filter(s => !s.online)) console.log(`  OFFLINE ${s.title}: ${s.error || s.status}`);
  const out = `iptv-check-report-${Date.now()}.json`;
  fs.writeFileSync(out, JSON.stringify(data, null, 2));
  console.log(`Report written to ${out}`);
  process.exitCode = data.exitCode;
}

main().catch(err => { console.error(err.message); process.exitCode = 2; });

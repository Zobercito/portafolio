#!/usr/bin/env node
// Mide la misma URL con Lighthouse móvil varias veces y resume la mediana.
// Uso: node scripts/perf-lighthouse.mjs [url]   (PERF_RUNS=3 por defecto)

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const url = process.argv[2] ?? 'https://zobercito.dev/';
const runs = Number(process.env.PERF_RUNS ?? 3);
const lighthouse = 'lighthouse@13.6.0';
const outDir = '/tmp/opencode/perf';

function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;

  const cache = join(homedir(), '.cache', 'ms-playwright');
  if (existsSync(cache)) {
    const dirs = readdirSync(cache)
      .filter((name) => name.startsWith('chromium-'))
      .sort()
      .reverse();
    for (const dir of dirs) {
      for (const candidate of [
        join(cache, dir, 'chrome-linux64', 'chrome'),
        join(cache, dir, 'chrome-linux', 'chrome'),
      ]) {
        if (existsSync(candidate)) return candidate;
      }
    }
  }

  for (const candidate of ['/usr/bin/brave', '/usr/bin/chromium', '/usr/bin/google-chrome']) {
    if (existsSync(candidate)) return candidate;
  }
  return undefined;
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

const chrome = findChrome();
mkdirSync(outDir, { recursive: true });
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const results = [];

console.log(`Lighthouse móvil · ${url} · ${runs} ejecuciones`);

for (let run = 1; run <= runs; run++) {
  const output = join(outDir, `${stamp}-run-${run}.json`);
  const args = [
    '--yes',
    lighthouse,
    url,
    '--only-categories=performance',
    '--form-factor=mobile',
    '--throttling-method=simulate',
    '--output=json',
    `--output-path=${output}`,
    '--chrome-flags=--headless=new --no-sandbox --disable-gpu',
    '--quiet',
  ];

  const result = spawnSync('npx', args, {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
    env: chrome ? { ...process.env, CHROME_PATH: chrome } : process.env,
  });

  if (result.status !== 0) {
    console.error(result.stderr || result.stdout || `Lighthouse falló (código ${result.status})`);
    process.exit(1);
  }

  const report = JSON.parse(readFileSync(output, 'utf8'));
  const audit = report.audits;
  const metrics = {
    score: Math.round(report.categories.performance.score * 100),
    tbt: audit['total-blocking-time'].numericValue,
    tti: audit.interactive.numericValue,
    lcp: audit['largest-contentful-paint'].numericValue,
    cls: audit['cumulative-layout-shift'].numericValue,
    fcp: audit['first-contentful-paint'].numericValue,
    si: audit['speed-index'].numericValue,
  };
  results.push(metrics);
  console.log(
    `  run ${run}/${runs}: score ${metrics.score} · TBT ${Math.round(metrics.tbt)} ms · TTI ${(metrics.tti / 1000).toFixed(1)} s`
  );
}

const summary = {
  score: median(results.map((r) => r.score)),
  tbt: median(results.map((r) => r.tbt)),
  tti: median(results.map((r) => r.tti)),
  lcp: median(results.map((r) => r.lcp)),
  cls: median(results.map((r) => r.cls)),
  fcp: median(results.map((r) => r.fcp)),
  si: median(results.map((r) => r.si)),
};

console.log(
  `mediana: score ${summary.score} · TBT ${Math.round(summary.tbt)} ms · ` +
    `TTI ${(summary.tti / 1000).toFixed(1)} s · LCP ${(summary.lcp / 1000).toFixed(1)} s · ` +
    `CLS ${summary.cls.toFixed(3)}`
);
console.log(`informes: ${outDir}`);

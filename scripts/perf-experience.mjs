/**
 * Traza de la transición a Experiencia: frames, long tasks y peticiones mp4.
 *
 * Uso:
 *   node scripts/perf-experience.mjs [url] [cpu] [base|novideo|noisland]
 *
 *   url     por defecto https://zobercito.dev/
 *   cpu     throttling de CPU, por defecto 4
 *   modo    base (normal), novideo (aborta mp4) o noisland (aborta ExperienceLayout)
 *
 * Requiere Playwright/Chromium (ya está en devDependencies).
 */

import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('@playwright/test');

const url = process.argv[2] ?? 'https://zobercito.dev/';
const cpu = Number(process.argv[3] ?? 4);
const mode = process.argv[4] ?? 'base';

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });

try {
  const context = await browser.newContext({
    viewport: { width: 412, height: 915 },
    deviceScaleFactor: 2.625,
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'no-preference',
  });
  const page = await context.newPage();

  if (mode === 'novideo') {
    await page.route('**/*.mp4', (route) => route.abort());
  }
  if (mode === 'noisland') {
    await page.route('**/ExperienceLayout*.js', (route) => route.abort());
  }

  const cdp = await context.newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu });

  await page.goto(url, { waitUntil: 'networkidle' });
  // Deja que Astro hidrate las islas client:idle, como haría el usuario real.
  await page.waitForTimeout(1200);

  await page.evaluate(() => {
    const perf = { long: [], frames: [] };
    window.__perf = perf;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        perf.long.push({ start: entry.startTime, dur: entry.duration });
      }
    }).observe({ entryTypes: ['longtask'] });

    let last = performance.now();
    let frames = 0;
    const loop = (time) => {
      const delta = time - last;
      last = time;
      if (frames++ < 150) {
        perf.frames.push({ d: delta, t: time });
        requestAnimationFrame(loop);
      }
    };
    requestAnimationFrame(loop);
    performance.mark('nav-start');
    window.dispatchEvent(new CustomEvent('portfolio:navigate', { detail: 2 }));
  });

  await page.waitForTimeout(1800);

  const data = await page.evaluate(() => {
    const perf = window.__perf;
    const nav = performance.getEntriesByName('nav-start')[0]?.startTime ?? 0;
    const media = performance
      .getEntriesByType('resource')
      .filter((entry) => /\.mp4/.test(entry.name))
      .map((entry) => ({
        file: entry.name.split('/').pop(),
        start: Math.round(entry.startTime - nav),
        dur: Math.round(entry.duration),
        size: entry.transferSize,
      }));
    const deltas = perf.frames.map((f) => f.d);
    const sorted = [...deltas].sort((a, b) => a - b);
    const jank = (from, to) =>
      perf.frames.filter((f) => f.t - nav >= from && f.t - nav <= to && f.d > 32).length;
    return {
      nav: Math.round(nav),
      p95: Math.round((sorted[Math.floor(sorted.length * 0.95)] ?? 0) * 10) / 10,
      max: Math.round((sorted.at(-1) ?? 0) * 10) / 10,
      over32: deltas.filter((d) => d > 32).length,
      over50: deltas.filter((d) => d > 50).length,
      over32_slide: jank(0, 900),
      over32_after: jank(900, 3000),
      long: perf.long,
      media,
    };
  });

  console.log(`${mode} ${JSON.stringify(data, null, 2)}`);
} finally {
  await browser.close();
}

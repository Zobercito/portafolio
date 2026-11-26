import { expect, test } from '@playwright/test';

// Este test necesita movimiento normal: con `reduce`, MiniVideo no carga el
// vídeo a propósito y no habría petición que comprobar.
test.use({ reducedMotion: 'no-preference' });

test('no descarga mp4 hasta que la galería entra en viewport', async ({ page }) => {
  const media: string[] = [];
  page.on('request', (request) => {
    if (/\.mp4(\?|$)/.test(request.url())) media.push(request.url());
  });

  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(media).toHaveLength(0);

  // El motor de slides escucha este evento; evita depender de un enlace visible.
  await page.evaluate(() => {
    window.dispatchEvent(new CustomEvent('portfolio:navigate', { detail: 2 }));
  });

  await expect.poll(() => media.length, { timeout: 20_000 }).toBeGreaterThan(0);
});

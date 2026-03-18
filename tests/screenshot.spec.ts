import { test } from '@playwright/test';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

test('take app screenshot', async ({ page }) => {
  await page.goto('/incident-timeline-builder/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForSelector('.timeline-event-card');

  // Set a wide viewport for a nice screenshot
  await page.setViewportSize({ width: 1400, height: 900 });

  await page.screenshot({
    path: path.resolve(__dirname, '..', 'screenshot.png'),
    fullPage: true,
  });
});

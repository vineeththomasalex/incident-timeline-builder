import { test, expect } from '@playwright/test';

// Clear localStorage before each test so default events load fresh
test.beforeEach(async ({ page }) => {
  await page.goto('/incident-timeline-builder/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForSelector('.timeline-event-card');
});

test('page loads with correct heading', async ({ page }) => {
  await expect(page.locator('h1')).toContainText('Incident Timeline');
});

test('default API Outage events are visible', async ({ page }) => {
  await expect(page.locator('.event-title', { hasText: 'API error rate spike detected' })).toBeVisible();
  await expect(page.locator('.event-title', { hasText: 'On-call engineer begins investigation' })).toBeVisible();
  await expect(page.locator('.event-title', { hasText: 'Database failover triggered' })).toBeVisible();
  await expect(page.locator('.event-title', { hasText: 'Database recovered and verified' })).toBeVisible();
  await expect(page.locator('.event-title', { hasText: 'All-clear communicated to stakeholders' })).toBeVisible();
});

test('multiple timeline event cards are rendered', async ({ page }) => {
  const cards = page.locator('.timeline-event-card');
  await expect(cards).toHaveCount(6);
});

test('add a new event via the form', async ({ page }) => {
  // Fill out the event form
  await page.locator('.event-form input[type="text"]').fill('Test Alert Fired');
  await page.locator('.event-form textarea').fill('A test alert description');
  await page.locator('.event-form select').first().selectOption('warning');
  await page.locator('.event-form select').last().selectOption('detection');

  // Submit
  await page.locator('.event-form button[type="submit"]').click();

  // Verify new event appears
  await expect(page.locator('.event-title', { hasText: 'Test Alert Fired' })).toBeVisible();
  const cards = page.locator('.timeline-event-card');
  await expect(cards).toHaveCount(7);
});

test('summary panel displays stats', async ({ page }) => {
  const summary = page.locator('.summary-panel');
  await expect(summary).toBeVisible();
  await expect(summary.locator('text=Total Duration')).toBeVisible();
  await expect(summary.locator('text=Time to Detect')).toBeVisible();
  await expect(summary.locator('text=Time to Mitigate')).toBeVisible();
  await expect(summary.locator('text=Total Events')).toBeVisible();
  await expect(summary.locator('text=Critical Events')).toBeVisible();
});

test('critical events have red styling, resolved have green', async ({ page }) => {
  // Critical events should have severity-critical class (red border)
  const criticalCards = page.locator('.timeline-event-card.severity-critical');
  await expect(criticalCards.first()).toBeVisible();
  const criticalBorderLeft = await criticalCards.first().evaluate(
    (el) => getComputedStyle(el).borderLeftColor
  );
  // #f85149 → rgb(248, 81, 73)
  expect(criticalBorderLeft).toBe('rgb(248, 81, 73)');

  // Resolved events should have severity-resolved class (green border)
  const resolvedCards = page.locator('.timeline-event-card.severity-resolved');
  await expect(resolvedCards.first()).toBeVisible();
  const resolvedBorderLeft = await resolvedCards.first().evaluate(
    (el) => getComputedStyle(el).borderLeftColor
  );
  // #3fb950 → rgb(63, 185, 80)
  expect(resolvedBorderLeft).toBe('rgb(63, 185, 80)');
});

test('template selection populates events', async ({ page }) => {
  // Click the "Service Outage" template button
  await page.locator('.template-card', { hasText: 'Service Outage' }).click();

  // Verify template events appear
  await expect(page.locator('.event-title', { hasText: 'Monitoring alert triggered' })).toBeVisible();
  await expect(page.locator('.event-title', { hasText: 'Root cause identified' })).toBeVisible();
  await expect(page.locator('.event-title', { hasText: 'Permanent fix deployed' })).toBeVisible();

  // Template has 6 events
  const cards = page.locator('.timeline-event-card');
  await expect(cards).toHaveCount(6);
});

test('export markdown via preview button', async ({ page }) => {
  // Click "Preview Markdown" button
  await page.locator('button', { hasText: 'Preview Markdown' }).click();

  // Verify markdown preview appears with expected content
  const preview = page.locator('.markdown-preview');
  await expect(preview).toBeVisible();
  await expect(preview).toContainText('# Incident Timeline');
  await expect(preview).toContainText('Total Duration');
  await expect(preview).toContainText('API error rate spike detected');
});

test('duration bars are present between events', async ({ page }) => {
  const durationBars = page.locator('.duration-bar');
  // 6 default events → 5 duration bars between them
  await expect(durationBars).toHaveCount(5);
  // Each bar shows a duration value
  await expect(durationBars.first().locator('.duration-value')).toBeVisible();
});

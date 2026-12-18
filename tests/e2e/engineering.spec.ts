import { expect, test } from '@playwright/test';

for (const width of [320, 375, 390, 768, 851, 1024, 1440]) {
  test(`portfolio fits ${width}px, with all actions accessible`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 320 ? 640 : 844 });
    for (const lang of ['en', 'ru']) {
      await page.goto('/?lang=' + lang);
      await page.evaluate(() => document.fonts.ready);
      for (const selector of ['.hero-summary', '#hero .button-primary', '#hero .email-link', '#experience-title']) {
        await expect(page.locator(selector)).toBeInViewport({ ratio: 1 });
      }
      await expect(page.locator('#hero .email-link')).toHaveAttribute('href', 'mailto:Matafonovegor2@gmail.com');
      await expect(page.locator('#hero a[download]')).toHaveAttribute('href', '/resume/egor-matafonov-' + lang + '.pdf');
      const diagram = page.locator('.pc-diagram');
      if (width > 850) {
        await expect(diagram).toBeVisible();
        const diagramBox = await diagram.boundingBox();
        const textBox = await page.locator('.hero-identity').boundingBox();
        expect(diagramBox!.x).toBeGreaterThanOrEqual(textBox!.x + textBox!.width - 1);
      } else {
        await expect(diagram).toBeHidden();
      }
      const overflow = await page.locator('header, .hero, .record, .contact-email-group, .project-actions, .project-copy, footer').evaluateAll(nodes =>
        nodes.filter(node => node.scrollWidth > node.clientWidth + 1).map(node => node.className));
      expect(overflow).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
  });
}

test('old section links still reach their replacements', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [section, destination] of [['workstation','inventory'], ['about','hero'], ['inventory','inventory'], ['highlights','hero']]) {
    await page.goto('/#/?section=' + section);
    await expect(page.locator('#' + destination)).toBeInViewport();
  }
});

test('each skill group is readable without a filter or a selection', async ({ page }) => {
  await page.goto('/?lang=ru#/?section=inventory');
  const groups = page.locator('.skill-row');
  await expect(groups).toHaveCount(3);
  await expect(groups.nth(0)).toContainText('Сборка и обслуживание ПК');
  await expect(groups.nth(1)).toContainText('Windows Server и базы 1С');
  await expect(groups.nth(2)).toContainText('Debian');
  await expect(groups.nth(2)).not.toContainText('Windows Server');
  expect(await page.evaluate(() => performance.getEntriesByType('resource').some(r => /relay|rubik-one/.test(r.name)))).toBe(false);
});

test('static cases load the Cyrillic Plex font and link back to the localized projects', async ({ page }) => {
  await page.goto('/ru/work/taskfocus/');
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.fonts.check('600 16px Plex', 'Проект') &&
    performance.getEntriesByType('resource').some(r => r.name.endsWith('ibm-plex-sans-cyrillic.woff2')))).toBe(true);
  await page.locator('.preview-header a').first().click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.locator('#work')).toBeInViewport();
});

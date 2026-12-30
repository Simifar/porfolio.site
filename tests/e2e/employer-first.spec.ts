import { expect, test } from '@playwright/test';

test('employer-first landing shows evidence, useful work and direct contact in both languages', async ({page}) => {
  for (const lang of ['ru', 'en'] as const) {
    await page.goto('/?lang='+lang);
    const hero=page.locator('#hero');
    await expect(hero).toContainText(lang==='ru'?'Помогаю командам решать технические и цифровые задачи':'I help teams solve technical and digital challenges');
    await expect(hero.locator('.hire-metrics')).toContainText('100+');
    await expect(hero.locator('.hire-metrics')).toContainText('10+');
    await expect(hero.locator('.pc-diagram')).toHaveCount(0);
    await expect(hero.locator('a[href="https://t.me/legionanstek"]')).toBeVisible();
    await expect(page.locator('#experience .hire-case')).toHaveCount(3);
    await expect(page.locator('#experience')).toContainText(lang==='ru'?'Что сделал':'What I did');
    await expect(page.locator('#experience a[href="https://otask.ru/tx_cat_support/roli/"]')).toBeVisible();
    await expect(page.locator('#career-timeline')).toHaveCount(0);
    await expect(page.locator('#contact')).toContainText(lang==='ru'?'сопровождении цифровых продуктов':'digital product support');
    await expect(page.locator('#project-demos').locator('..')).not.toHaveAttribute('open','');
  }
});

test('legacy deep links open optional examples and do not duplicate career content', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/?lang=ru#/?section=webinar-workflow');
  await expect(page.locator('#technical-proof')).toHaveAttribute('open','');
  await expect(page.locator('#webinar-workflow')).toBeInViewport();
  await page.goto('/?lang=ru#/?section=project-demos');
  await expect(page.locator('.hire-demos')).toHaveAttribute('open','');
  await expect(page.locator('#project-demos')).toBeInViewport();
  await page.goto('/?lang=ru#/?section=experience');
  await page.locator('#case-webdo summary').click();
  await expect(page.locator('#case-webdo .hire-disclaimer')).toBeVisible();
  await expect(page.locator('#case-webdo .hire-disclaimer')).toContainText('не документ клиента');
});

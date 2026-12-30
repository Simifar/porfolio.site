import { expect, test } from '@playwright/test';

test('hardware explorer shows truthful component descriptions and is usable on phone', async ({ page }) => {
  await page.goto('/?lang=en');
  await page.locator('#technical-proof > summary').click();
  const explorer = page.getByRole('region', {name:'Interactive PC explorer'});
  await explorer.getByRole('button',{name:'Power supply',exact:true}).click();
  await expect(explorer.locator('#pc-explorer-detail')).toContainText('Repaired power supplies');
  await explorer.getByRole('button',{name:'Return to overview'}).click();
  await expect(explorer.locator('#pc-explorer-detail')).toContainText('50+');
  await page.setViewportSize({width:320,height:680});
  await page.reload();
  await page.locator('#technical-proof > summary').click();
  await expect(explorer.locator('.pc-diagram')).toBeHidden();
  const mobile = explorer.getByRole('button',{name:'Explore my hardware experience'});
  await mobile.click();
  await expect(mobile).toHaveAttribute('aria-expanded','true');
  await explorer.getByRole('button',{name:'Cooling',exact:true}).click();
  await expect(explorer.locator('#pc-explorer-detail')).toContainText('Serviced cooling fans');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
});

test('webinar workflow link opens the technical case and preserves all four stage controls', async ({page}) => {
  await page.goto('/?lang=ru#/?section=webinar-workflow');
  await expect(page.locator('#technical-proof')).toHaveAttribute('open','');
  const workflow=page.locator('#webinar-workflow');
  await workflow.getByRole('button',{name:/Выдача записи/}).click();
  await expect(workflow.locator('#webinar-workflow-detail')).toContainText('Яндекс.Диск');
  await workflow.getByRole('button',{name:/Резервирование/}).click();
  await expect(workflow.locator('#webinar-workflow-detail')).toContainText('FastStone Capture');
  await expect(page.locator('#experience')).toContainText('С октября 2024');
  await expect(page.locator('#experience')).toContainText('6 месяцев');
  await expect(page.locator('#career-timeline')).toHaveCount(0);
});

test('all three private-safe product demo models can be interacted with', async ({page}) => {
  await page.goto('/?lang=en');
  await page.locator('.hire-demos > summary').click();
  const gallery=page.locator('#project-demos');
  let demo=gallery.getByRole('region',{name:'TaskFocus — interactive demo'});
  await demo.getByRole('button',{name:'Review the project brief'}).click();
  await expect(demo.getByRole('button',{name:'Review the project brief'})).toHaveAttribute('aria-pressed','true');
  await demo.getByRole('button',{name:'Mobile'}).click();
  await demo.getByRole('button',{name:'Dark theme'}).click();
  await expect(demo.locator('.pd-stage')).toHaveAttribute('data-demo-theme','dark');
  await expect(demo.locator('.pd-stage')).toHaveAttribute('data-device','mobile');
  await gallery.getByRole('button',{name:'MindTrack',exact:true}).click();
  demo=gallery.getByRole('region',{name:'MindTrack — interactive demo'});
  await demo.getByRole('button',{name:'Good',exact:true}).click();
  await demo.getByRole('button',{name:'Save sample'}).click();
  await expect(demo.getByRole('status')).toContainText('Sample entry');
  await gallery.getByRole('button',{name:'CortexMap',exact:true}).click();
  demo=gallery.getByRole('region',{name:'CortexMap — interactive demo'});
  await demo.getByRole('button',{name:'B1',exact:true}).click();
  await expect(demo.locator('.pd-resource-list')).toContainText('Reading practice');
  await expect(demo.locator('.pd-resource-list')).not.toContainText('Basic phrases');
  await page.setViewportSize({width:390,height:844});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(390);
});

test('case screenshot opens a modal, supports Escape, and returns focus', async ({page}) => {
  await page.goto('/#/work/taskfocus');
  const link=page.locator('.case-visual .zoomable-image');
  await link.click();
  const dialog=page.locator('dialog.case-lightbox');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('img')).toBeVisible();
  await expect(dialog.getByRole('link',{name:'Open original in a new tab'})).toHaveAttribute('href',/taskfocus-today.png$/);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(link).toBeFocused();
});

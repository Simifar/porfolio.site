// Render the share card with the same vector and fonts as the home page.
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

async function dataUrl(file, mime) {
  const bytes = await readFile(file);
  return `data:${mime};base64,${bytes.toString('base64')}`;
}
const [figure, textFont] = await Promise.all([
  dataUrl('public/pc.svg', 'image/svg+xml'),
  dataUrl('src/assets/fonts/ibm-plex-sans-latin.woff2', 'font/woff2'),
]);
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, channel: process.platform === 'win32' ? 'chrome' : undefined });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8"><style>
    @font-face { font-family: Plex; src: url(${textFont}); font-weight:400 700 }
    body { margin:0; padding:0 62px; background:#fafbfd; color:#142035; font:23px Plex,Arial,sans-serif }
    main { height:514px; display:flex; justify-content:space-between; align-items:center }
    img { width:451px; margin-top:35px }
    h1 { font-size:78px; letter-spacing:-.05em; margin:0 0 15px; line-height:1.04; font-weight:600 }
    p { margin:0; color:#1b52bc; font-size:34px; font-weight:500; letter-spacing:-.03em }
    footer { border-top:1px solid #c8d4e5; display:flex; justify-content:space-between; padding-top:31px; color:#40516a }
    </style><main><div><h1>Egor Matafonov</h1><p>IT Support &amp; PC Hardware</p></div><img src="${figure}" alt=""></main>
    <footer><span>50+ PCs assembled and rebuilt</span><span>Information systems &amp; programming · 2026</span></footer></html>`);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(image => image.decode()));
  });
  await page.screenshot({ path: 'public/og-image.png' });
} finally {
  await browser.close();
}

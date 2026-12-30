// Render the share card with the same evidence and typography as the home page.
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
import { chromium } from '@playwright/test';
const src = await readFile('src/content/employer.ts', 'utf8');
const compiled = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const { employerMetrics } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);
const font = `data:font/woff2;base64,${(await readFile('src/assets/fonts/ibm-plex-sans-latin.woff2')).toString('base64')}`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, channel: process.platform === 'win32' ? 'chrome' : undefined });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8"><style>
    @font-face { font-family:Plex;src:url(${font});font-weight:400 700 }*{box-sizing:border-box}body{margin:0;padding:62px;background:#fff;color:#1d1d1f;font:22px/1.35 Plex,Arial,sans-serif}main{display:grid;grid-template-columns:1.28fr 1fr;gap:40px;align-items:center;height:450px}h1{font-size:64px;line-height:1.05;letter-spacing:-.06em;margin:8px 0 15px;font-weight:650}p{margin:0}.tag{color:#0066cc;font-weight:600;font-size:23px}.summary{color:#424245;font-size:23px;max-width:440px;margin-top:18px}.proof{border:1px solid #d2d2d7;background:#f5f5f7;border-radius:26px;padding:25px}.proof-title{font-size:16px;font-weight:600;color:#6e6e73;letter-spacing:.04em;text-transform:uppercase;margin-bottom:12px}dl{display:grid;grid-template-columns:1fr 1fr;margin:0}dl>div{border-top:1px solid #d2d2d7;padding:15px 10px 15px 0}dl>div:nth-child(even){border-left:1px solid #d2d2d7;padding-left:17px}dt{font-size:53px;letter-spacing:-.07em;font-weight:650;line-height:1}dd{font-size:16px;line-height:1.3;color:#424245;margin:5px 0 0}footer{border-top:1px solid #d2d2d7;padding-top:20px;display:flex;justify-content:space-between;color:#6e6e73;font-size:18px}
    </style><main><div><p class="tag">IT &amp; DIGITAL PROJECTS</p><h1>Egor Matafonov</h1><p class="summary">Technical operations, digital products, research and documentation.</p></div><div class="proof"><p class="proof-title">Experience in numbers</p><dl>${employerMetrics.map(m=>`<div><dt>${esc(m.value)}</dt><dd>${esc(m.label.en)}</dd></div>`).join('')}</dl></div></main><footer><span>Open to remote work</span><span>IT · Product · Operations</span></footer></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({path:'public/og-image.png'});
} finally { await browser.close(); }

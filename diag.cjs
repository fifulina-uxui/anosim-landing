const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') errors.push(m.type() + ': ' + m.text());
  });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('requestfailed', (r) => errors.push('reqfail: ' + r.url() + ' ' + (r.failure() || {}).errorText));

  await page.goto('https://fifulina-uxui.github.io/anosim-landing/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(3000);

  const info = await page.evaluate(() => {
    const root = document.getElementById('root');
    return {
      rootChildren: root ? root.children.length : 'no-root',
      rootHTMLlen: root ? root.innerHTML.length : 0,
      bodyText: document.body.innerText.slice(0, 200),
      h1: document.querySelector('h1') ? document.querySelector('h1').textContent : null,
    };
  });
  console.log('INFO:', JSON.stringify(info, null, 1));
  console.log('ERRORS:', JSON.stringify(errors.slice(0, 15), null, 1));
  await page.screenshot({ path: 'deploy-check.png' });
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });

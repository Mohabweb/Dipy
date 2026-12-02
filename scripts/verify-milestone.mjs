import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const SCREENSHOTS_DIR = path.join(ROOT, 'screenshots');
const PORT = 4173;
const BASE_URL = `http://127.0.0.1:${PORT}/`;

function findBrowserExecutable() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  ];
  return candidates;
}

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Preview server did not respond within ${timeoutMs}ms`);
}

async function main() {
  const milestone = process.argv[2] || 'm1';
  await fs.mkdir(SCREENSHOTS_DIR, { recursive: true });

  const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--host', '127.0.0.1'], {
    stdio: 'ignore',
    shell: true
  });

  try {
    await waitForServer(BASE_URL);

    let executablePath;
    for (const candidate of findBrowserExecutable()) {
      try {
        await fs.access(candidate);
        executablePath = candidate;
        break;
      } catch {
        // continue
      }
    }
    if (!executablePath) throw new Error('No Chrome/Edge executable found');

    const browser = await chromium.launch({
      executablePath,
      headless: true,
      args: ['--no-sandbox', '--enable-webgl', '--ignore-gpu-blocklist']
    });

    const errors = [];
    const viewports = [
      { name: 'desktop-1440', width: 1440, height: 900 },
      { name: 'mobile-390', width: 390, height: 844 }
    ];
    const langs = ['en', 'ar'];

    for (const lang of langs) {
      for (const vp of viewports) {
        const context = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
          locale: lang === 'ar' ? 'ar-EG' : 'en-US'
        });
        await context.addInitScript((l) => {
          localStorage.setItem('dipy-app-state', JSON.stringify({ state: { lang: l }, version: 0 }));
        }, lang);

        const page = await context.newPage();
        page.on('console', (msg) => {
          if (msg.type() === 'error') errors.push(`[${lang}/${vp.name} console.error] ${msg.text()}`);
        });
        page.on('pageerror', (err) => {
          errors.push(`[${lang}/${vp.name} pageerror] ${err.message}`);
        });

        await page.goto(BASE_URL, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(900);

        const docMeta = await page.evaluate(() => ({
          lang: document.documentElement.lang,
          dir: document.documentElement.dir,
          overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
          canvasCount: document.querySelectorAll('canvas').length
        }));
        console.log(`${milestone} [${lang}/${vp.name}] ->`, docMeta);

        if (milestone === 'm3' && lang === 'en' && vp.name === 'desktop-1440') {
          const fps = await page.evaluate(
            () =>
              new Promise((resolve) => {
                let frames = 0;
                const start = performance.now();
                function step() {
                  frames++;
                  if (performance.now() - start >= 1000) resolve(frames);
                  else requestAnimationFrame(step);
                }
                requestAnimationFrame(step);
              })
          );
          console.log(`m3 measured FPS (1s): ${fps}`);
        }

        await page.screenshot({
          path: path.join(SCREENSHOTS_DIR, `${milestone}-${lang}-${vp.name}.png`),
          fullPage: true
        });

        await context.close();
      }
    }

    if (milestone === 'm3') {
      const fbCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
      const fbPage = await fbCtx.newPage();
      fbPage.on('pageerror', (err) => errors.push(`[m3 fallback pageerror] ${err.message}`));
      await fbPage.goto(`${BASE_URL}?force2d=1`, { waitUntil: 'networkidle' });
      await fbPage.waitForTimeout(400);
      const fbCheck = await fbPage.evaluate(() => ({
        hasFallbackImg: Boolean(document.querySelector('.hero-burger-frame img')),
        webglCanvasCount: document.querySelectorAll('.hero-3d-stage canvas').length
      }));
      console.log('m3 [low-end ?force2d=1 fallback] ->', fbCheck);
      if (!fbCheck.hasFallbackImg || fbCheck.webglCanvasCount !== 0) {
        errors.push(`Low-end fallback check failed: ${JSON.stringify(fbCheck)}`);
      }
      await fbCtx.close();
    }

    await browser.close();

    if (errors.length > 0) {
      console.error('Console/Page errors detected:', errors);
      process.exitCode = 1;
    } else {
      console.log(`Zero console/page errors for ${milestone}!`);
    }
  } finally {
    server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

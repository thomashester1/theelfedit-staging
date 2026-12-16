import { createRequire } from 'module';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const BASE = process.env.SITE_URL || 'http://127.0.0.1:8766/theelfedit-staging/';

const links = [
  { name: 'Shop all', href: '#shop.html', hash: '#shop.html', heading: 'Small wonders' },
  { name: 'Treats', href: '#shop.html?category=Treats', hash: '#shop.html?category=Treats', heading: 'Small wonders', filter: 'Treats' },
  { name: 'Play', href: '#shop.html?category=Play', hash: '#shop.html?category=Play', heading: 'Small wonders', filter: 'Play' },
  { name: 'Music', href: '#shop.html?category=Music', hash: '#shop.html?category=Music', heading: 'Small wonders', filter: 'Music' },
  { name: 'Elfora', href: '#/elfora', hash: '#/elfora', heading: 'ELFORA' },
  { name: 'Our story', href: '#story.html', hash: '#story.html', heading: 'It all started' },
  { name: 'Basket', href: '#basket.html', hash: '#basket.html', heading: 'Your little treasures' },
  { name: 'Logo', href: '#index.html', hash: '#index.html', heading: 'Little things', logo: true },
];

const rows = [];
function record(viewport, check, ok, detail) {
  rows.push({ viewport, check, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${viewport}  ${check}  ${detail}`);
}

async function ready(page) {
  await page.waitForFunction(() => document.querySelector('h1') && document.querySelectorAll('.snowfield canvas').length >= 0);
}

async function heading(page) {
  return page.locator('h1').innerText();
}

async function openMenuIfNeeded(page) {
  const toggle = page.locator('.nav-toggle');
  if (!(await toggle.isVisible())) return false;
  const expanded = await toggle.getAttribute('aria-expanded');
  if (expanded !== 'true') await toggle.click();
  await page.waitForFunction(() => document.querySelector('.nav-toggle')?.getAttribute('aria-expanded') === 'true');
  return true;
}

async function clickHeaderLink(page, link) {
  const toggleVisible = await page.locator('.nav-toggle').isVisible();
  if (toggleVisible && !link.logo && link.href !== '#basket.html') await openMenuIfNeeded(page);
  const loc = link.logo
    ? page.locator('header > a.brand')
    : page.locator(`header a[href="${link.href}"]`);
  await loc.click();
  await page.waitForFunction((expected) => {
    let s = location.hash.startsWith('#') ? location.hash.slice(1) : location.hash;
    try { s = decodeURIComponent(s); } catch (e) {}
    if (s.startsWith('/')) s = s.slice(1);
    let expect = expected.hashBody;
    if (expect.startsWith('/')) expect = expect.slice(1);
    const head = document.querySelector('h1')?.textContent || '';
    if (s !== expect || !head.includes(expected.heading)) return false;
    if (expected.filter) return document.querySelector('.filterbar .active')?.dataset.filter === expected.filter;
    return true;
  }, { hashBody: link.hash.slice(1), heading: link.heading, filter: link.filter || '' });
}

async function runViewport(browser, width, height) {
  const label = `${width}x${height}`;
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  try {
    await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await ready(page);
    const menu = await page.locator('.nav-toggle').isVisible();
    record(label, 'menu control', true, menu ? 'hamburger visible' : 'nav already open');
    if (menu) {
      await openMenuIfNeeded(page);
      const navShown = await page.locator('#site-nav').isVisible();
      record(label, 'open menu', navShown, navShown ? 'nav visible' : 'nav stayed hidden');
    }
    for (const link of links) {
      try {
        await clickHeaderLink(page, link);
        const url = new URL(page.url());
        const hashOk = decodeURIComponent(url.hash) === link.hash;
        const text = await heading(page);
        const headOk = text.includes(link.heading);
        let filterOk = true;
        let filterDetail = '';
        if (link.filter) {
          const active = await page.locator('.filterbar .active').getAttribute('data-filter');
          filterOk = active === link.filter;
          filterDetail = ` filter=${active}`;
        }
        const closed = menu ? (await page.locator('.nav-toggle').getAttribute('aria-expanded')) === 'false' : true;
        const ok = hashOk && headOk && filterOk && closed;
        record(label, link.name, ok, `${url.hash} | ${text.replace(/\s+/g, ' ').slice(0, 42)}${filterDetail}${menu ? (closed ? ' | menu closed' : ' | menu stayed open') : ''}`);
      } catch (e) {
        record(label, link.name, false, e.message.split('\n')[0]);
      }
    }
    // same-hash click still leaves the right section
    await clickHeaderLink(page, links.find((l) => l.name === 'Shop all'));
    await clickHeaderLink(page, links.find((l) => l.name === 'Shop all'));
    const still = (await heading(page)).includes('Small wonders') && new URL(page.url()).hash === '#shop.html';
    record(label, 'same-hash Shop all', still, page.url());
    if (errors.length) record(label, 'console', false, errors.join(' | '));
    else record(label, 'console', true, 'no errors');
  } finally {
    await context.close();
  }
}

async function runDeepAndBack(browser) {
  const label = 'deep/back';
  const context = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  try {
    await page.goto(BASE + '#/story.html', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => (document.querySelector('h1')?.textContent || '').includes('It all started'));
    record(label, 'deep link #/story.html', new URL(page.url()).hash.includes('story.html'), page.url());
    await page.goto(BASE + '#shop.html?category=Music', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.querySelector('.filterbar .active')?.dataset.filter === 'Music');
    record(label, 'deep link Music', (await page.locator('.filterbar .active').getAttribute('data-filter')) === 'Music', page.url());
    await page.goto(BASE, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => (document.querySelector('h1')?.textContent || '').includes('Little things'));
    await page.locator('header nav a[href="#story.html"]').click();
    await page.waitForFunction(() => (document.querySelector('h1')?.textContent || '').includes('It all started'));
    await page.locator('header nav a[href="#shop.html"]').click();
    await page.waitForFunction(() => (document.querySelector('h1')?.textContent || '').includes('Small wonders'));
    await page.goBack();
    await page.waitForFunction(() => (document.querySelector('h1')?.textContent || '').includes('It all started'));
    const backHash = new URL(page.url()).hash;
    record(label, 'Back to story', backHash === '#story.html' && (await heading(page)).includes('It all started'), page.url());
    await page.goBack();
    await page.waitForFunction(() => (document.querySelector('h1')?.textContent || '').includes('Little things'));
    record(label, 'Back to home', (await heading(page)).includes('Little things'), page.url());
    await page.locator('a.cta[href="#/elfora"]').click();
    await page.waitForFunction(() => (document.querySelector('h1')?.textContent || '').includes('ELFORA'));
    record(label, 'home promo Discover ELFORA', new URL(page.url()).hash === '#/elfora', page.url());
    await page.goBack();
    await page.waitForFunction(() => (document.querySelector('h1')?.textContent || '').includes('Little things'));
    record(label, 'Back from Elfora', (await heading(page)).includes('Little things'), page.url());
    await page.goto(BASE + '#/elfora', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => (document.querySelector('h1')?.textContent || '').includes('ELFORA'));
    const elforaText = await page.locator('main').innerText();
    record(label, 'deep link #/elfora', new URL(page.url()).hash === '#/elfora' && elforaText.includes('Coming soon') && elforaText.includes('A miniature beauty counter'), page.url());
    await page.goto(BASE + '#/health-edit', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => location.hash === '#/elfora' && (document.querySelector('h1')?.textContent || '').includes('ELFORA'));
    record(label, '#/health-edit redirect', new URL(page.url()).hash === '#/elfora', page.url());
    if (errors.length) record(label, 'console', false, errors.join(' | '));
    else record(label, 'console', true, 'no errors');
  } catch (e) {
    record(label, 'deep/back flow', false, e.message.split('\n')[0]);
  } finally {
    await context.close();
  }
}

function recordBanned() {
  let html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  html = html.replace(/<style>[\s\S]*?<\/style>/, '');
  html = html.replace(/data:image\/[^"\\]+/g, '');
  for (const id of ['data-demo-finish', 'elfedit-demo-cart-v1', 'Object.prototype']) html = html.split(id).join('');
  const banned = ['concept', 'illustrative', 'prototype', 'demo', 'demonstration', 'proposed', 'studio', 'in development', 'preview', 'provisional'];
  const low = html.toLowerCase();
  let ok = true;
  const bits = [];
  for (const word of banned) {
    const n = low.split(word).length - 1;
    bits.push(`${word}=${n}`);
    if (n) ok = false;
  }
  record('grep', 'banned words', ok, bits.join(', '));
}

const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
try {
  recordBanned();
  await runViewport(browser, 1366, 900);
  await runViewport(browser, 390, 844);
  await runDeepAndBack(browser);
} finally {
  await browser.close();
}

const failed = rows.filter((r) => !r.ok);
console.log('\nTABLE');
console.log('| Viewport | Check | Result | Detail |');
console.log('|---|---|---|---|');
for (const r of rows) console.log(`| ${r.viewport} | ${r.check} | ${r.ok ? 'pass' : 'FAIL'} | ${r.detail.replace(/\|/g, '/')} |`);
if (failed.length) {
  console.error(`\n${failed.length} failed`);
  process.exit(1);
}
console.log(`\n${rows.length} passed`);

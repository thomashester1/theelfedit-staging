import { createRequire } from 'module';
import fs from 'fs';
import { execFileSync } from 'child_process';

const require = createRequire('/tmp/elf-npm/package.json');
const { chromium } = require('playwright');

const BASE = process.env.SITE_URL || 'http://127.0.0.1:8767';

const headerLinks = [
  { name: 'Shop all', href: '/shop', heading: 'Small wonders' },
  { name: 'Treats', href: '/treats', heading: 'Small wonders', filter: 'Treats' },
  { name: 'Play', href: '/play', heading: 'Small wonders', filter: 'Play' },
  { name: 'Music', href: '/music', heading: 'Small wonders', filter: 'Music' },
  { name: 'Elfora', href: '/elfora', heading: 'ELFORA' },
  { name: 'Our story', href: '/our-story', heading: 'It all started' },
  { name: 'Basket', href: '/basket', heading: 'Your little treasures', basket: true },
  { name: 'Logo', href: '/', heading: 'Little things', logo: true },
];

const footerLinks = [
  { name: 'Footer all miniatures', href: '/shop', heading: 'Small wonders' },
  { name: 'Footer Elfora', href: '/elfora', heading: 'ELFORA' },
  { name: 'Footer our story', href: '/our-story', heading: 'It all started' },
  { name: 'Footer questions', href: '/questions', heading: 'Little questions' },
  { name: 'Footer delivery', href: '/delivery', heading: 'Delivery' },
  { name: 'Footer safety', href: '/safety', heading: 'Safety' },
  { name: 'Footer privacy', href: '/privacy', heading: 'Privacy' },
  { name: 'Footer logo', href: '/', heading: 'Little things', logo: true },
];

const direct = [
  { path: '/', heading: 'Little things' },
  { path: '/shop', heading: 'Small wonders' },
  { path: '/treats', heading: 'Small wonders', filter: 'Treats' },
  { path: '/play', heading: 'Small wonders', filter: 'Play' },
  { path: '/music', heading: 'Small wonders', filter: 'Music' },
  { path: '/elfora', heading: 'ELFORA' },
  { path: '/our-story', heading: 'It all started' },
  { path: '/basket', heading: 'Your little treasures' },
  { path: '/questions', heading: 'Little questions' },
  { path: '/delivery', heading: 'Delivery' },
  { path: '/safety', heading: 'Safety' },
  { path: '/privacy', heading: 'Privacy' },
  { path: '/checkout', heading: 'One last sprinkle' },
  { path: '/product/candy-cane-can', heading: 'Candy Cane Can' },
];

const elforaSlugs = [
  'candy-cane-hand-cream',
  'blush',
  'red-tint',
  'christmas-pudding-fizz',
  'striped-vanity-bag',
  'gift-bag',
  'ice-skate',
  'santa-hat-mirror',
];

const oldHashes = [
  ['#/elfora', '/elfora', 'ELFORA'],
  ['#/health-edit', '/elfora', 'ELFORA'],
  ['#shop.html', '/shop', 'Small wonders'],
  ['#shop.html?category=Treats', '/treats', 'Small wonders'],
  ['#shop.html?category=Play', '/play', 'Small wonders'],
  ['#shop.html?category=Music', '/music', 'Small wonders'],
  ['#story.html', '/our-story', 'It all started'],
  ['#basket.html', '/basket', 'Your little treasures'],
  ['#index.html', '/', 'Little things'],
  ['#faq.html', '/questions', 'Little questions'],
  ['#product.html?id=candy-cane-can', '/product/candy-cane-can', 'Candy Cane Can'],
  ['#candy-cane-can.html', '/product/candy-cane-can', 'Candy Cane Can'],
];

const redirects = [
  ['/shop.html', '/shop'],
  ['/shop.html?category=Treats', '/treats'],
  ['/shop.html?category=Play', '/play'],
  ['/shop.html?category=Music', '/music'],
  ['/story.html', '/our-story'],
  ['/faq.html', '/questions'],
  ['/delivery.html', '/delivery'],
  ['/safety.html', '/safety'],
  ['/privacy.html', '/privacy'],
  ['/basket.html', '/basket'],
  ['/checkout.html', '/checkout'],
  ['/health-edit.html', '/elfora'],
  ['/index.html', '/'],
  ['/product.html?id=candy-cane-can', '/product/candy-cane-can'],
  ['/candy-cane-can.html', '/product/candy-cane-can'],
  ['/mini-pigs-and-blankets.html', '/product/mini-pigs-and-blankets'],
  ['/elfora/', '/elfora'],
  ['/product/candy-cane-can/', '/product/candy-cane-can'],
  ['/health-edit', '/elfora'],
];

const rows = [];
function record(viewport, check, ok, detail) {
  const text = String(detail || '').replace(/\s+/g, ' ').slice(0, 180);
  rows.push({ viewport, check, ok, detail: text });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${viewport}  ${check}  ${text}`);
}

async function ready(page, heading) {
  await page.waitForFunction((needle) => {
    const head = document.querySelector('h1')?.textContent || '';
    return head.includes(needle);
  }, heading, { timeout: 15000 });
}

async function openMenuIfNeeded(page) {
  const toggle = page.locator('.nav-toggle');
  if (!(await toggle.isVisible())) return false;
  if ((await toggle.getAttribute('aria-expanded')) !== 'true') await toggle.click();
  await page.waitForFunction(() => document.querySelector('.nav-toggle')?.getAttribute('aria-expanded') === 'true');
  return true;
}

async function clickLink(page, link, where) {
  const menu = await page.locator('.nav-toggle').isVisible();
  if (where === 'header' && menu && !link.logo && !link.basket) await openMenuIfNeeded(page);
  const loc = link.logo
    ? page.locator(`${where === 'footer' ? 'footer' : 'header'} a.brand`)
    : page.locator(`${where} a[href="${link.href}"]`).first();
  await loc.click();
  await ready(page, link.heading);
  if (link.filter) {
    await page.waitForFunction((filter) => document.querySelector('.filterbar .active')?.dataset.filter === filter, link.filter);
  }
}

function pathOf(page) {
  return new URL(page.url()).pathname;
}

async function runClicks(browser, width, height) {
  const label = `${width}x${height}`;
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  try {
    await page.goto(BASE + '/', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await ready(page, 'Little things');
    const menu = await page.locator('.nav-toggle').isVisible();
    record(label, 'menu control', width < 800 ? menu : !menu, menu ? 'hamburger visible' : 'desktop nav');
    for (const link of headerLinks) {
      try {
        await clickLink(page, link, 'header');
        const path = pathOf(page);
        const hash = new URL(page.url()).hash;
        const text = await page.locator('h1').innerText();
        const closed = menu ? (await page.locator('.nav-toggle').getAttribute('aria-expanded')) === 'false' : true;
        let filterOk = true;
        if (link.filter) filterOk = (await page.locator('.filterbar .active').getAttribute('data-filter')) === link.filter;
        const ok = path === link.href && hash === '' && text.includes(link.heading) && closed && filterOk;
        record(label, 'header ' + link.name, ok, `${path}${hash} | ${text.replace(/\s+/g, ' ').slice(0, 40)}`);
      } catch (e) {
        record(label, 'header ' + link.name, false, e.message.split('\n')[0]);
      }
    }
    await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await ready(page, 'Little things');
    for (const link of footerLinks) {
      try {
        await clickLink(page, link, 'footer');
        const path = pathOf(page);
        const ok = path === link.href && new URL(page.url()).hash === '' && (await page.locator('h1').innerText()).includes(link.heading);
        record(label, link.name, ok, path);
      } catch (e) {
        record(label, link.name, false, e.message.split('\n')[0]);
      }
    }
    await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await ready(page, 'Little things');
    await page.locator('a.cta[href="/elfora"]').click();
    await ready(page, 'ELFORA');
    record(label, 'Discover ELFORA', pathOf(page) === '/elfora' && new URL(page.url()).hash === '', pathOf(page));
    record(label, 'console', errors.length === 0, errors.join(' | ') || 'no errors');
  } finally {
    await context.close();
  }
}

async function runFlows(browser) {
  const label = 'flows';
  const context = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  try {
    for (const item of direct) {
      await page.goto(BASE + item.path, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await ready(page, item.heading);
      const path = pathOf(page);
      let ok = path === item.path && (await page.locator('h1').innerText()).includes(item.heading);
      if (item.filter) ok = ok && (await page.locator('.filterbar .active').getAttribute('data-filter')) === item.filter;
      record(label, 'direct ' + item.path, ok, path);
      await page.reload({ waitUntil: 'domcontentloaded' });
      await ready(page, item.heading);
      record(label, 'refresh ' + item.path, pathOf(page) === item.path, pathOf(page));
    }
    const elforaNames = {
      'candy-cane-hand-cream': 'Candy Cane Hand Cream',
      blush: 'Blush',
      'red-tint': 'Red Tint',
      'christmas-pudding-fizz': 'Christmas Pudding Fizz',
      'striped-vanity-bag': 'Striped Vanity Bag',
      'gift-bag': 'Gift Bag',
      'ice-skate': 'Ice Skate',
      'santa-hat-mirror': 'Santa Hat Mirror',
    };
    for (const slug of elforaSlugs) {
      const path = '/product/' + slug;
      await page.goto(BASE + path, { waitUntil: 'domcontentloaded' });
      await ready(page, elforaNames[slug]);
      const h = await page.locator('h1').innerText();
      const price = await page.locator('p.price').innerText();
      const add = await page.locator('[data-add]').count();
      const img = await page.locator('.productphoto img').evaluate((el) => el.naturalWidth);
      const ok = pathOf(page) === path && price.trim() === 'Coming soon' && add === 0 && img > 0 && h.length > 0;
      record(label, 'direct ' + path, ok, `${h} | ${price} | img ${img} | add ${add}`);
    }
    await page.goto(BASE + '/product/nope', { waitUntil: 'domcontentloaded' });
    await ready(page, 'Page not found');
    const missing = await page.locator('main').innerText();
    record(label, 'unknown product', pathOf(page) === '/product/nope' && missing.includes('That piece is not in the collection.') && missing.includes('shop'), pathOf(page));

    await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await ready(page, 'Little things');
    await page.locator('header nav a[href="/shop"]').click();
    await ready(page, 'Small wonders');
    await page.locator('header nav a[href="/elfora"]').click();
    await ready(page, 'ELFORA');
    await page.locator('header nav a[href="/our-story"]').click();
    await ready(page, 'It all started');
    await page.goBack();
    await ready(page, 'ELFORA');
    record(label, 'Back to Elfora', pathOf(page) === '/elfora', pathOf(page));
    await page.goBack();
    await ready(page, 'Small wonders');
    record(label, 'Back to shop', pathOf(page) === '/shop', pathOf(page));
    await page.goBack();
    await ready(page, 'Little things');
    record(label, 'Back to home', pathOf(page) === '/', pathOf(page));
    await page.goForward();
    await ready(page, 'Small wonders');
    record(label, 'Forward to shop', pathOf(page) === '/shop', pathOf(page));

    for (const [hash, path, heading] of oldHashes) {
      await page.goto(BASE + '/' + hash, { waitUntil: 'domcontentloaded' });
      await page.waitForFunction((expected) => location.pathname === expected && location.hash === '', path);
      await ready(page, heading);
      record(label, 'old ' + hash, pathOf(page) === path && new URL(page.url()).hash === '', pathOf(page));
    }

    await page.goto(BASE + '/shop', { waitUntil: 'domcontentloaded' });
    await ready(page, 'Small wonders');
    const before = pathOf(page);
    await page.locator('a[href="#collection"]').first().click();
    record(label, '#collection stays on shop', pathOf(page) === before && new URL(page.url()).hash === '', pathOf(page) + new URL(page.url()).hash);
    await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await ready(page, 'Little things');
    await page.locator('a.skip[href="#main"]').evaluate((el) => el.click());
    record(label, '#main stays on home', pathOf(page) === '/' && (new URL(page.url()).hash === '' || new URL(page.url()).hash === '#main'), page.url());

    await page.goto(BASE + '/elfora', { waitUntil: 'domcontentloaded' });
    await ready(page, 'ELFORA');
    await page.waitForFunction(() => {
      const imgs = [...document.querySelectorAll('#elfora-cards img')];
      return imgs.length === 8 && imgs.every((img) => img.naturalWidth > 0);
    });
    const cards = await page.locator('#elfora-cards article').evaluateAll((nodes) => nodes.map((n) => ({
      alt: n.querySelector('img')?.alt || '',
      w: n.querySelector('img')?.naturalWidth || 0,
      price: n.querySelector('.price')?.textContent || '',
      line: n.querySelector('p.small')?.textContent || '',
    })));
    const names = cards.map((c) => c.alt).join(', ');
    const cardsOk = cards.length === 8 && cards.every((c) => c.w > 0 && c.price.trim() === 'Coming soon' && c.line.length > 0);
    record(label, 'Elfora card images', cardsOk, names);

    await page.goto(BASE + '/product/candy-cane-can', { waitUntil: 'domcontentloaded' });
    await ready(page, 'Candy Cane Can');
    await page.locator('[data-add]').click();
    await page.locator('header a.basketlink').click();
    await ready(page, 'Your little treasures');
    const basket = await page.locator('main').innerText();
    const deliveryOk = basket.includes('UK delivery £3.99') && basket.includes('£8.98') && !basket.includes('£3.49');
    record(label, 'add to basket', pathOf(page) === '/basket' && basket.includes('Candy Cane Can'), pathOf(page));
    record(label, 'basket delivery £3.99', deliveryOk, basket.replace(/\s+/g, ' ').slice(0, 160));

    await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await ready(page, 'Little things');
    const snow = await page.locator('canvas.snow-canvas').evaluate((el) => {
      const cs = getComputedStyle(el);
      const field = getComputedStyle(el.parentElement);
      return {
        present: true,
        pe: cs.pointerEvents,
        fieldPe: field.pointerEvents,
        flakes: el.parentElement.dataset.flakes || window.__elfSnowCount || '',
      };
    });
    record(label, 'snow canvas', snow.present && snow.pe === 'none' && snow.fieldPe === 'none', `pointer-events ${snow.pe} flakes ${snow.flakes}`);
    await page.locator('.motion-toggle').click();
    const paused = await page.evaluate(() => ({
      cls: document.documentElement.classList.contains('motion-off'),
      label: document.querySelector('.motion-toggle')?.textContent || '',
      display: getComputedStyle(document.querySelector('.snowfield')).display,
      pe: getComputedStyle(document.querySelector('canvas.snow-canvas')).pointerEvents,
    }));
    record(label, 'Pause motion', paused.cls && paused.display === 'none' && paused.pe === 'none' && paused.label.includes('Enable'), paused.label + ' display ' + paused.display);

    record(label, 'console', errors.length === 0, errors.join(' | ') || 'no errors');
  } catch (e) {
    record(label, 'flow', false, e.message.split('\n')[0]);
  } finally {
    await context.close();
  }
}

async function runReduced(browser) {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  try {
    await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await ready(page, 'Little things');
    const state = await page.evaluate(() => document.documentElement.classList.contains('motion-off') && getComputedStyle(document.querySelector('.snowfield')).display === 'none');
    record('390 reduced', 'prefers-reduced-motion', state, state ? 'snow paused' : 'snow still running');
  } catch (e) {
    record('390 reduced', 'prefers-reduced-motion', false, e.message.split('\n')[0]);
  } finally {
    await context.close();
  }
}

async function shots(browser) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  try {
    await page.goto(BASE + '/elfora', { waitUntil: 'networkidle', timeout: 30000 });
    await ready(page, 'ELFORA');
    await page.waitForFunction(() => [...document.querySelectorAll('#elfora-cards img')].every((img) => img.naturalWidth > 0));
    await page.screenshot({ path: '/workspace/qa/elfora_page_390.png', fullPage: true });
    await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await ready(page, 'Little things');
    await page.waitForTimeout(700);
    await page.screenshot({ path: '/workspace/qa/elfora_home_snow_390.png' });
    await page.screenshot({ path: '/workspace/qa/snowflakes_390.png', clip: { x: 0, y: 70, width: 390, height: 320 } });
    await openMenuIfNeeded(page);
    await page.screenshot({ path: '/workspace/qa/elfora_menu_390.png' });
    record('390', 'screenshots', true, 'elfora page, home snow, snowflake crop, menu');
  } catch (e) {
    record('390', 'screenshots', false, e.message.split('\n')[0]);
  } finally {
    await context.close();
  }
}

function recordBanned() {
  let html = fs.readFileSync('/workspace/index.html', 'utf8');
  html = html.replace(/<style>[\s\S]*?<\/style>/g, '');
  html = html.replace(/data:image\/[^"\\]+/g, '');
  for (const id of ['data-demo-finish', 'elfedit-demo-cart-v1', 'Object.prototype']) html = html.split(id).join('');
  const banned = ['concept', 'illustrative', 'prototype', 'demo', 'demonstration', 'proposed', 'studio', 'in development', 'preview', 'provisional'];
  const low = html.toLowerCase();
  const bits = [];
  let ok = true;
  for (const word of banned) {
    const n = low.split(word).length - 1;
    bits.push(`${word}=${n}`);
    if (n) ok = false;
  }
  record('grep', 'banned words', ok, bits.join(', '));
}

function recordRedirects() {
  for (const [from, to] of redirects) {
    const out = execFileSync('curl', ['-sI', '-o', '/dev/null', '-w', '%{http_code} %{redirect_url}', '--max-redirs', '0', BASE + from], { encoding: 'utf8' });
    const [code, loc] = out.trim().split(' ');
    const dest = new URL(loc || 'http://bad/').pathname;
    record('curl', '301 ' + from, code === '301' && dest === to, `${code} ${dest}`);
  }
  const nope = execFileSync('curl', ['-s', '-o', '/tmp/elf-nope.html', '-w', '%{http_code}', BASE + '/nope'], { encoding: 'utf8' }).trim();
  const body = fs.readFileSync('/tmp/elf-nope.html', 'utf8');
  record('curl', '404 /nope', nope === '404' && body.includes('<h1>Page not found</h1>') && body.includes('Back to the home page'), nope);
  const robots = execFileSync('curl', ['-s', '-o', '/dev/null', '-w', '%{http_code}', BASE + '/robots.txt'], { encoding: 'utf8' }).trim();
  record('curl', 'robots.txt', robots === '200', robots);
}

recordBanned();
recordRedirects();

const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
try {
  await runClicks(browser, 1366, 900);
  await runClicks(browser, 390, 844);
  await runFlows(browser);
  await runReduced(browser);
  await shots(browser);
} finally {
  await browser.close();
}

console.log('\nTABLE');
console.log('| Viewport | Check | Result | Detail |');
console.log('|---|---|---|---|');
for (const r of rows) console.log(`| ${r.viewport} | ${r.check} | ${r.ok ? 'pass' : 'FAIL'} | ${r.detail.replace(/\|/g, '/')} |`);
const failed = rows.filter((r) => !r.ok);
if (failed.length) {
  console.error(`\n${failed.length} failed`);
  process.exit(1);
}
console.log(`\n${rows.length} passed`);

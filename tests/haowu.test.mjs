import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { createHaowuServer } from '../server/server.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const Catalog = require(path.join(__dirname, '..', 'site', 'js', 'catalog.js'));

test('Catalog has 3 modes, 12 sub-intents, and 72 complete vetted items', () => {
  assert.equal(Catalog.MODES.length, 3);
  assert.deepEqual(Catalog.MODES.map((m) => m.id), ['joy', 'longevity', 'dream']);

  let totalSubs = 0;
  for (const m of Catalog.MODES) {
    assert.equal(m.subs.length, 4, `Mode ${m.id} should have 4 sub-intents`);
    totalSubs += m.subs.length;
    for (const s of m.subs) {
      const subItems = Catalog.ITEMS.filter((it) => it.mode === m.id && it.sub === s.id);
      assert.equal(subItems.length, 6, `${m.id}/${s.id} should have 6 items`);
      assert.equal(subItems.filter((i) => i.tier === 'low').length, 2);
      assert.equal(subItems.filter((i) => i.tier === 'mid').length, 2);
      assert.equal(subItems.filter((i) => i.tier === 'high').length, 2);
    }
  }
  assert.equal(totalSubs, 12);
  assert.equal(Catalog.ITEMS.length, 72);

  const ids = new Set();
  const forbiddenInternalTerms = /(佣金|返佣|淘客|分销变现|affiliate commission)/i;
  for (const it of Catalog.ITEMS) {
    assert.ok(!ids.has(it.id), `Duplicate ID: ${it.id}`);
    ids.add(it.id);
    for (const field of ['zh', 'en', 'priceZh', 'priceEn', 'whyZh', 'whyEn', 'specZh', 'specEn', 'caveatZh', 'caveatEn', 'jdKw', 'tbKw', 'amzKw']) {
      assert.ok(String(it[field] || '').trim().length > 0, `Missing ${field} on ${it.id}`);
    }
    const userCopy = `${it.zh} ${it.whyZh} ${it.specZh} ${it.caveatZh} ${it.dealTipZh}`;
    assert.ok(!forbiddenInternalTerms.test(userCopy), `User copy on ${it.id} leaked internal monetization terms`);
  }
});

test('Recommendation engine deals progressive 3-item triads, rotates batches, and matches Chinese queries', () => {
  const rec1 = Catalog.recommend({ mode: 'longevity', sub: 'deep-sleep', budget: 'all', batch: 0, lang: 'zh' });
  assert.equal(rec1.items.length, 3);
  assert.deepEqual(rec1.items.map((x) => x.tier), ['low', 'mid', 'high']);

  const rec2 = Catalog.recommend({ mode: 'longevity', sub: 'deep-sleep', budget: 'all', batch: 1, lang: 'zh' });
  assert.equal(rec2.items.length, 3);
  assert.notEqual(rec1.items[0].id, rec2.items[0].id, 'Batch 1 should rotate to distinct items');

  const recTier = Catalog.recommend({ mode: 'dream', sub: 'wild-star', budget: 'low', batch: 0, lang: 'en' });
  assert.equal(recTier.items.length, 3);
  assert.ok(recTier.items.every((x) => x.tier === 'low'));

  const recQuery = Catalog.recommend({ mode: 'joy', query: '熬夜眼睛干涩脖子酸', budget: 'all', lang: 'zh' });
  assert.equal(recQuery.source, 'local-match');
  assert.equal(recQuery.items.length, 3);
});

test('HTTP Server serves static UI, /api/health, /api/recommend, and /api/go 302 redirects', async () => {
  const srv = createHaowuServer();
  await new Promise((resolve) => srv.listen(0, '127.0.0.1', resolve));
  const { port } = srv.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    const homeRes = await fetch(`${base}/`);
    assert.equal(homeRes.status, 200);
    const html = await homeRes.text();
    assert.ok(html.includes('恰物 · 好物直递'));

    const healthRes = await fetch(`${base}/api/health`);
    assert.equal(healthRes.status, 200);
    const health = await healthRes.json();
    assert.equal(health.ok, true);
    assert.equal(health.items, 72);

    const recRes = await fetch(`${base}/api/recommend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: '想在书房弄个静心喝茶焚香角落', mode: 'dream', budget: 'all', lang: 'zh' })
    });
    assert.equal(recRes.status, 200);
    const recJson = await recRes.json();
    assert.equal(recJson.picks.length, 3);

    const goAmz = await fetch(`${base}/api/go/magnesium-glycinate?p=amz`, { redirect: 'manual' });
    assert.equal(goAmz.status, 302);
    const locAmz = goAmz.headers.get('location') || '';
    assert.ok(locAmz.startsWith('https://www.amazon.com/s?k='));
    assert.ok(locAmz.includes('tag=hicuc-20'));

    const goJd = await fetch(`${base}/api/go/magnesium-glycinate?p=jd`, { redirect: 'manual' });
    assert.equal(goJd.status, 302);
    assert.ok((goJd.headers.get('location') || '').startsWith('https://search.jd.com/Search'));
  } finally {
    await new Promise((resolve) => srv.close(resolve));
  }
});

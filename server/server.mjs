#!/usr/bin/env node
/**
 * 恰物 HaoWu Server (zero external runtime dependencies, Node 20/22+)
 * - Static file server for ./site (local dev & standalone mode)
 * - POST /api/recommend : Live LLM custom state/wish -> 3 vetted catalog picks (with instant deterministic fallback)
 * - GET  /api/go/:id    : Unified JD / Taobao / Amazon outbound redirector with custom union link override support
 * - GET  /api/health    : Health check endpoint
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const SITE_DIR = path.join(ROOT_DIR, 'site');
const DATA_DIR = path.join(ROOT_DIR, 'data');

const require = createRequire(import.meta.url);
const Catalog = require(path.join(SITE_DIR, 'js', 'catalog.js'));

const PORT = parseInt(process.env.PORT || '8916', 10);
const HOST = process.env.HOST || '127.0.0.1';

const AI_BASE = (process.env.AI_BASE || process.env.AI_BASE_URL || '').trim();
const AI_KEY = (process.env.AI_KEY || process.env.AI_API_KEY || '').trim();
const AI_MODEL = (process.env.AI_MODEL_FAST || process.env.AI_MODEL || 'deepseek-chat').trim();

const AMAZON_TAG = (process.env.AMAZON_TAG || 'hicuc-20').trim();
const JD_UNION_PREFIX = (process.env.JD_UNION_PREFIX || '').trim();
const TB_UNION_PREFIX = (process.env.TB_UNION_PREFIX || '').trim();

fs.mkdirSync(DATA_DIR, { recursive: true });
const CUSTOM_LINKS_PATH = path.join(DATA_DIR, 'custom-links.json');
const CLICKS_LOG_PATH = path.join(DATA_DIR, 'clicks.jsonl');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

// Simple rate limiter & response cache
const rateMap = new Map();
const aiCache = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const recent = (rateMap.get(ip) || []).filter((t) => now - t < 300_000);
  if (recent.length >= 40) {
    rateMap.set(ip, recent);
    return false;
  }
  recent.push(now);
  rateMap.set(ip, recent);
  return true;
}

function loadCustomLinks() {
  try {
    if (!fs.existsSync(CUSTOM_LINKS_PATH)) return {};
    return JSON.parse(fs.readFileSync(CUSTOM_LINKS_PATH, 'utf8')) || {};
  } catch {
    return {};
  }
}

function buildChatCompletionsUrl(base) {
  if (!base) return '';
  if (base.endsWith('/chat/completions')) return base;
  return base.replace(/\/+$/, '') + '/chat/completions';
}

async function callLiveAiRecommend({ query, mode, budget, lang }) {
  const endpoint = buildChatCompletionsUrl(AI_BASE);
  if (!endpoint || !AI_KEY) return null;

  const cacheKey = crypto
    .createHash('sha256')
    .update(`${lang}|${budget}|${query.toLowerCase()}`)
    .digest('hex')
    .slice(0, 24);

  const cached = aiCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < 1800_000) {
    return cached.value;
  }

  const pool = Catalog.ITEMS.filter((it) => budget === 'all' || it.tier === budget);
  const catalogLines = pool
    .map((it) => `- ${it.id} [${it.mode}/${it.tier}/${it.priceZh}] ${it.zh}: ${it.specZh} | 标签:${(it.tags || []).join(',')}`)
    .join('\n');

  const isEn = lang === 'en';
  const sysPrompt = isEn
    ? 'You are a thoughtful, zero-hype personal product curator. Pick the 3 most helpful items from the provided catalog for the user\'s current state or wish. Output strict JSON only: {"suggestedMode":"joy|longevity|dream","summary":"1 short warm sentence","picks":[{"id":"exact_catalog_id","role":"01 · Quick Win","reason":"1 concrete sentence why this helps their exact situation"}]}. Never invent IDs outside the list. Never mention commissions or marketing.'
    : '你是一位克制、真诚、懂生活的好物买手。请仅从下方给定的严选目录中，为用户当下的状态或心愿挑选最契合的 3 件好物（尽量兼顾立竿见影与实用性）。只输出严格 JSON：{"suggestedMode":"joy|longevity|dream","summary":"一句温暖精炼的总结（28字内）","picks":[{"id":"目录中的准确id","role":"01 · 对症首选","reason":"一句具体贴切的大白话说明为什么它适合用户刚才说的状态（45字内）"}]}。绝不编造目录外的id，绝不出现任何营销推销套话。';

  const userPrompt = `用户状态/心愿: ${query}\n当前偏好视角: ${mode}\n可选商品目录:\n${catalogLines}`;

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8500);

  try {
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${AI_KEY}`
      },
      body: JSON.stringify({
        model: AI_MODEL,
        temperature: 0.4,
        max_tokens: 520,
        messages: [
          { role: 'system', content: sysPrompt },
          { role: 'user', content: userPrompt }
        ]
      }),
      signal: ctrl.signal
    });

    if (!resp.ok) return null;
    const json = await resp.json();
    const rawText = json?.choices?.[0]?.message?.content || '';
    const match = rawText.match(/\{[\s\S]*\}/);
    if (!match) return null;

    const parsed = JSON.parse(match[0]);
    if (!Array.isArray(parsed.picks)) return null;

    const validPicks = [];
    const seen = new Set();
    for (const p of parsed.picks) {
      const id = String(p?.id || '').trim();
      if (!Catalog.ITEM_MAP[id] || seen.has(id)) continue;
      if (budget !== 'all' && Catalog.ITEM_MAP[id].tier !== budget) continue;
      seen.add(id);
      validPicks.push({
        id,
        role: String(p.role || '').slice(0, 26),
        reason: String(p.reason || '').slice(0, 120)
      });
      if (validPicks.length === 3) break;
    }

    if (validPicks.length < 2) return null;

    const result = {
      source: 'ai-live',
      suggestedMode: Catalog.MODE_MAP[parsed.suggestedMode] ? parsed.suggestedMode : mode,
      summary: String(parsed.summary || '').slice(0, 90),
      picks: validPicks
    };
    aiCache.set(cacheKey, { ts: Date.now(), value: result });
    return result;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function resolveOutboundUrl(item, platform) {
  const customMap = loadCustomLinks();
  const itemCustom = customMap[item.id] || {};

  if (platform === 'tb') {
    if (itemCustom.tb) return itemCustom.tb;
    const target = `https://s.taobao.com/search?q=${encodeURIComponent(item.tbKw || item.zh)}`;
    return TB_UNION_PREFIX ? `${TB_UNION_PREFIX}${encodeURIComponent(target)}` : target;
  }

  if (platform === 'amz') {
    if (itemCustom.amz) return itemCustom.amz;
    let url = `https://www.amazon.com/s?k=${encodeURIComponent(item.amzKw || item.en)}`;
    if (AMAZON_TAG) url += `&tag=${encodeURIComponent(AMAZON_TAG)}`;
    return url;
  }

  // Default: JD
  if (itemCustom.jd) return itemCustom.jd;
  const jdTarget = `https://search.jd.com/Search?keyword=${encodeURIComponent(item.jdKw || item.zh)}&enc=utf-8`;
  return JD_UNION_PREFIX ? `${JD_UNION_PREFIX}${encodeURIComponent(jdTarget)}` : jdTarget;
}

function readJsonBody(req, maxBytes = 16_384) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('payload_too_large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? JSON.parse(text) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, obj) {
  const body = Buffer.from(JSON.stringify(obj), 'utf8');
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': body.length
  });
  res.end(body);
}

export function createHaowuServer() {
  return http.createServer(async (req, res) => {
    const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const pathname = urlObj.pathname;

    // 1. Health check
    if (req.method === 'GET' && pathname === '/api/health') {
      return sendJson(res, 200, {
        ok: true,
        items: Catalog.ITEMS.length,
        modes: Catalog.MODES.map((m) => m.id),
        aiConfigured: Boolean(AI_BASE && AI_KEY)
      });
    }

    // 2. Outbound platform redirector (/api/go/:id?p=jd|tb|amz)
    if ((req.method === 'GET' || req.method === 'HEAD') && pathname.startsWith('/api/go/')) {
      const rawId = decodeURIComponent(pathname.slice('/api/go/'.length)).replace(/[^a-z0-9_-]/gi, '');
      const item = Catalog.ITEM_MAP[rawId];
      if (!item) {
        res.writeHead(302, { Location: '/' });
        return res.end();
      }
      const platform = ['jd', 'tb', 'amz'].includes(urlObj.searchParams.get('p'))
        ? urlObj.searchParams.get('p')
        : 'jd';
      const dest = resolveOutboundUrl(item, platform);

      if (req.method === 'GET') {
        const record = JSON.stringify({
          ts: new Date().toISOString(),
          id: item.id,
          mode: item.mode,
          p: platform
        }) + '\n';
        fs.appendFile(CLICKS_LOG_PATH, record, () => {});
      }

      res.writeHead(302, {
        Location: dest,
        'Cache-Control': 'no-store'
      });
      return res.end();
    }

    // 3. AI custom recommendation (/api/recommend)
    if (req.method === 'POST' && pathname === '/api/recommend') {
      const clientIp = String(req.headers['cf-connecting-ip'] || req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'local').split(',')[0].trim();
      if (!checkRateLimit(clientIp)) {
        return sendJson(res, 429, { error: '请求太频繁，请稍后再试' });
      }

      let body;
      try {
        body = await readJsonBody(req);
      } catch {
        return sendJson(res, 400, { error: 'invalid_json' });
      }

      const query = String(body.query || '').trim().slice(0, 120);
      const mode = Catalog.MODE_MAP[body.mode] ? body.mode : 'joy';
      const budget = ['all', 'low', 'mid', 'high'].includes(body.budget) ? body.budget : 'all';
      const lang = body.lang === 'en' ? 'en' : 'zh';

      if (!query) {
        return sendJson(res, 400, { error: 'query_required' });
      }

      const aiRes = await callLiveAiRecommend({ query, mode, budget, lang });
      if (aiRes) {
        return sendJson(res, 200, aiRes);
      }

      // Deterministic instant fallback
      const localRec = Catalog.recommend({ mode, budget, query, lang, batch: 0 });
      return sendJson(res, 200, {
        source: 'local-match',
        suggestedMode: mode,
        summary: localRec.summary,
        picks: localRec.items.map((it) => ({
          id: it.id,
          role: it.role,
          reason: it.why
        }))
      });
    }

    // 4. Static files from ./site
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Method Not Allowed');
    }

    const relPath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    const safePath = path.resolve(SITE_DIR, relPath);
    if (!safePath.startsWith(SITE_DIR)) {
      res.writeHead(403);
      return res.end('Forbidden');
    }

    fs.stat(safePath, (err, stat) => {
      if (err || !stat.isFile()) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        return res.end('Not Found');
      }
      const ext = path.extname(safePath).toLowerCase();
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
        'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=300'
      });
      if (req.method === 'HEAD') return res.end();
      fs.createReadStream(safePath).pipe(res);
    });
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const srv = createHaowuServer();
  srv.listen(PORT, HOST, () => {
    console.log(`HaoWu server listening at http://${HOST}:${PORT}`);
  });
}

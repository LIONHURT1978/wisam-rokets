import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';
const UA = 'WisamRocketEncyclopedia/1.0 (https://wisam-rocket-tech.org; educational encyclopedia)';

const ALLOWED_IMAGE_HOSTS = new Set([
  'images-assets.nasa.gov',
  'images.nasa.gov',
  'upload.wikimedia.org',
  'thumb.wikimedia.org',
  'www.esa.int',
  'esa.int',
  'www.isro.gov.in',
  'global.jaxa.jp',
]);

const DATA_DIR = path.resolve(__dirname, 'data');
const STORE_PATH = path.join(DATA_DIR, 'cms-store.json');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function isAllowedPublicImageUrl(raw: string): URL | null {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    if (!ALLOWED_IMAGE_HOSTS.has(parsed.hostname)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function isSafeExternalCheckUrl(raw: string): URL | null {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    const host = parsed.hostname.toLowerCase();
    // Block localhost and obvious private IPv4/IPv6 ranges
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      host.endsWith('.local') ||
      host.endsWith('.internal')
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

// Simple in-memory cache for proxied images (up to 150 items)
const imageCache = new Map<string, { buffer: Buffer; contentType: string; ts: number }>();
const MAX_CACHE_ITEMS = 120;
const CACHE_TTL_MS = 1000 * 60 * 60 * 6; // 6 hours

const app = express();
app.use(express.json({ limit: '6mb' }));

// Security headers (iframe-safe)
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Image proxy endpoint (prevents Wikimedia/NASA hotlink blocking & enables caching)
app.get('/api/images/proxy', async (req: Request, res: Response) => {
  const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
  const parsed = isAllowedPublicImageUrl(rawUrl);
  if (!parsed) {
    res.status(400).json({ error: 'Invalid or disallowed image host' });
    return;
  }

  const cacheKey = parsed.toString();
  const cached = imageCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    res.setHeader('Content-Type', cached.contentType);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('X-Cache', 'HIT');
    res.send(cached.buffer);
    return;
  }

  try {
    const upstream = await fetch(cacheKey, {
      headers: {
        'User-Agent': UA,
        Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
      },
      redirect: 'follow',
      signal: AbortSignal.timeout(12000),
    });

    if (!upstream.ok) {
      res.status(upstream.status).json({ error: `Upstream HTTP ${upstream.status}` });
      return;
    }

    const contentType = upstream.headers.get('content-type') || 'image/jpeg';
    if (!contentType.startsWith('image/')) {
      res.status(415).json({ error: 'Upstream response is not an image' });
      return;
    }

    const arrayBuf = await upstream.arrayBuffer();
    const buffer = Buffer.from(arrayBuf);

    // Store in bounded LRU-ish cache if <= 2.5MB
    if (buffer.length <= 2.5 * 1024 * 1024) {
      if (imageCache.size >= MAX_CACHE_ITEMS) {
        const oldestKey = imageCache.keys().next().value;
        if (oldestKey) imageCache.delete(oldestKey);
      }
      imageCache.set(cacheKey, { buffer, contentType, ts: Date.now() });
    }

    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('X-Cache', 'MISS');
    res.send(buffer);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to fetch image';
    res.status(502).json({ error: message });
  }
});

// Live image search across NASA Image & Video Library and Wikimedia Commons
app.get('/api/images/search', async (req: Request, res: Response) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  const source = typeof req.query.source === 'string' ? req.query.source : 'all';
  if (!q || q.length > 120) {
    res.status(400).json({ error: 'Query parameter q is required (max 120 chars)' });
    return;
  }

  interface SearchResult {
    id: string;
    title: string;
    url: string;
    source: string;
    sourceUrl: string;
    license: string;
    credit: string;
  }

  const results: SearchResult[] = [];
  const tasks: Promise<void>[] = [];

  if (source === 'all' || source === 'nasa') {
    tasks.push(
      (async () => {
        try {
          const url = `https://images-api.nasa.gov/search?q=${encodeURIComponent(q)}&media_type=image&page_size=12`;
          const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(10000) });
          if (!r.ok) return;
          const data = (await r.json()) as {
            collection?: {
              items?: Array<{
                links?: Array<{ render?: string; href?: string }>;
                data?: Array<{ nasa_id?: string; title?: string; center?: string }>;
              }>;
            };
          };
          for (const item of data.collection?.items || []) {
            const lk = item.links?.find((l) => l.render === 'image' && l.href && /\.(jpg|jpeg|png|webp)$/i.test(l.href));
            if (!lk?.href) continue;
            const meta = item.data?.[0] || {};
            results.push({
              id: `nasa-${meta.nasa_id || results.length}`,
              title: meta.title || q,
              url: lk.href.replace('http://', 'https://'),
              source: 'NASA Image and Video Library',
              sourceUrl: `https://images.nasa.gov/details/${encodeURIComponent(meta.nasa_id || '')}`,
              license: 'Public Domain (NASA)',
              credit: meta.center ? `NASA / ${meta.center}` : 'NASA',
            });
          }
        } catch {
          // Non-fatal
        }
      })()
    );
  }

  if (source === 'all' || source === 'wiki') {
    tasks.push(
      (async () => {
        try {
          const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
            `${q} filetype:bitmap`
          )}&gsrnamespace=6&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=1200&format=json&gsrlimit=12&origin=*`;
          const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(10000) });
          if (!r.ok) return;
          const data = (await r.json()) as {
            query?: {
              pages?: Record<
                string,
                {
                  pageid: number;
                  title: string;
                  imageinfo?: Array<{
                    thumburl?: string;
                    url?: string;
                    descriptionurl?: string;
                    width?: number;
                    extmetadata?: {
                      LicenseShortName?: { value?: string };
                      Artist?: { value?: string };
                    };
                  }>;
                }
              >;
            };
          };
          for (const page of Object.values(data.query?.pages || {})) {
            const info = page.imageinfo?.[0];
            const imgUrl = (info?.thumburl || info?.url || '').split('?')[0];
            if (!imgUrl || !/\.(jpg|jpeg|png|webp)$/i.test(imgUrl)) continue;
            if (info?.width && info.width < 400) continue;
            results.push({
              id: `wiki-${page.pageid}`,
              title: page.title.replace(/^File:/, '').replace(/\.[^.]+$/, ''),
              url: imgUrl,
              source: 'Wikimedia Commons',
              sourceUrl: info?.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title)}`,
              license: (info?.extmetadata?.LicenseShortName?.value || 'Wikimedia Commons').replace(/<[^>]+>/g, ''),
              credit: (info?.extmetadata?.Artist?.value || 'Wikimedia Commons').replace(/<[^>]+>/g, '').slice(0, 80),
            });
          }
        } catch {
          // Non-fatal
        }
      })()
    );
  }

  await Promise.all(tasks);
  res.json({ query: q, count: results.length, results });
});

// Real server-side URL & image health checker
app.post('/api/images/check', async (req: Request, res: Response) => {
  const urls: unknown = req.body?.urls;
  if (!Array.isArray(urls)) {
    res.status(400).json({ error: 'urls array is required' });
    return;
  }

  const list = urls
    .filter((u): u is string => typeof u === 'string')
    .slice(0, 60);

  const checks = await Promise.all(
    list.map(async (rawUrl) => {
      const parsed = isSafeExternalCheckUrl(rawUrl);
      if (!parsed) {
        return { url: rawUrl, ok: false, status: 0, contentType: '', latencyMs: 0, error: 'Blocked or invalid URL' };
      }
      const start = Date.now();
      try {
        const r = await fetch(parsed.toString(), {
          method: 'GET',
          headers: { 'User-Agent': UA, Range: 'bytes=0-1024' },
          redirect: 'follow',
          signal: AbortSignal.timeout(7000),
        });
        const ct = r.headers.get('content-type') || '';
        const ok = r.ok && ct.startsWith('image/');
        return {
          url: rawUrl,
          ok,
          status: r.status,
          contentType: ct,
          latencyMs: Date.now() - start,
          error: ok ? undefined : !r.ok ? `HTTP ${r.status}` : `Non-image content (${ct})`,
        };
      } catch (err: unknown) {
        return {
          url: rawUrl,
          ok: false,
          status: 0,
          contentType: '',
          latencyMs: Date.now() - start,
          error: err instanceof Error ? err.message : 'Request failed',
        };
      }
    })
  );

  res.json({ checkedAt: new Date().toISOString(), total: checks.length, results: checks });
});

// CMS Persistent Store API (local JSON database file — no user login required)
app.get('/api/cms', (_req: Request, res: Response) => {
  try {
    ensureDataDir();
    if (!fs.existsSync(STORE_PATH)) {
      res.json({ exists: false, data: null });
      return;
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    res.json({ exists: true, data: JSON.parse(raw) });
  } catch (err: unknown) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to read CMS store' });
  }
});

app.put('/api/cms', (req: Request, res: Response) => {
  try {
    if (!req.body || typeof req.body !== 'object') {
      res.status(400).json({ error: 'Invalid CMS payload' });
      return;
    }
    ensureDataDir();
    const payload = {
      ...req.body,
      updatedAt: new Date().toISOString(),
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(payload, null, 2), 'utf8');
    res.json({ ok: true, updatedAt: payload.updatedAt });
  } catch (err: unknown) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to save CMS store' });
  }
});

app.delete('/api/cms', (_req: Request, res: Response) => {
  try {
    if (fs.existsSync(STORE_PATH)) {
      fs.unlinkSync(STORE_PATH);
    }
    res.json({ ok: true });
  } catch (err: unknown) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to reset CMS store' });
  }
});

async function startServer() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.use((_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`WISAM Missile & Rocket Technology server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

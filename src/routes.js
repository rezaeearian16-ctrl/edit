'use strict';

const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const crypto = require('node:crypto');

const { checkCommanderName, makeNameKey } = require('./profanity');
const {
  hashPassword,
  verifyPassword,
  sha256Hex,
  signJwt,
  verifyJwt,
  safeEqual,
  getClientIp,
  applySecurityHeaders
} = require('./security');
const {
  inspectSaveUpdate,
  signMatchToken,
  validateMatchFinish,
  recordViolation
} = require('./anticheat');
const {
  openChest,
  claimBpReward,
  claimDailyReward,
  buyShopItem,
  getEventsConfig,
  getBpState,
  addBpXp,
  getDailyMissionsState,
  commitDailyMissions,
  claimDailyMission
} = require('./economy');

function sendJson(res, statusCode, payload) {
  const body = Buffer.from(JSON.stringify(payload), 'utf8');
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': body.length,
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function readJsonBody(req, maxBytes = 256 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let aborted = false;

    req.on('data', (chunk) => {
      if (aborted) return;
      size += chunk.length;
      if (size > maxBytes) {
        aborted = true;
        const err = new Error('حجم درخواست بیش از حد مجاز است.');
        err.status = 413;
        reject(err);
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (aborted) return;
      if (chunks.length === 0) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch (_) {
        const err = new Error('فرمت JSON نامعتبر است.');
        err.status = 400;
        reject(err);
      }
    });

    req.on('error', (e) => {
      if (!aborted) reject(e);
    });
  });
}

function publicUser(u) {
  return {
    id: u.id,
    name: u.name,
    email: u.email || null,
    guest: !!u.is_guest,
    google: !!u.google_sub,
    hasPassword: !!u.pass_hash,
    trustScore: Number(u.trust_score ?? 100),
    createdAt: u.created_at
  };
}

const ASSET_MIMES = {
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2'
};

const COMPRESSIBLE_EXTS = new Set(['.css', '.js', '.json', '.svg', '.html']);

function createStaticHtmlCache(filePath, tagPrefix) {
  let cache = null;

  function load() {
    if (!fs.existsSync(filePath)) return null;
    const st = fs.statSync(filePath);
    if (cache && cache.mtimeMs === st.mtimeMs && cache.size === st.size) return cache;
    const raw = fs.readFileSync(filePath);
    const gzip = zlib.gzipSync(raw, { level: 6 });
    const etag = `"${tagPrefix}-${st.size}-${Math.floor(st.mtimeMs)}"`;
    cache = { mtimeMs: st.mtimeMs, size: st.size, raw, gzip, etag };
    return cache;
  }

  return { load, filePath };
}

function serveCachedHtml(req, res, entry, maxAgeSec = 300) {
  if (!entry) {
    return sendJson(res, 404, { error: 'فایل صفحه در سرور یافت نشد.' });
  }
  if (req.headers['if-none-match'] === entry.etag) {
    res.writeHead(304, { ETag: entry.etag });
    res.end();
    return;
  }
  const acceptEnc = String(req.headers['accept-encoding'] || '');
  if (acceptEnc.includes('gzip')) {
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Encoding': 'gzip',
      'Content-Length': entry.gzip.length,
      ETag: entry.etag,
      'Cache-Control': 'no-cache, must-revalidate'
    });
    res.end(entry.gzip);
  } else {
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Length': entry.raw.length,
      ETag: entry.etag,
      'Cache-Control': 'no-cache, must-revalidate'
    });
    res.end(entry.raw);
  }
}

function createRouter({ db, config, limiter, wsServer, testOpts = {} }) {
  const indexCache = createStaticHtmlCache(path.join(config.publicDir, 'index.html'), 'v312-idx');
  const lobbyCache = createStaticHtmlCache(path.join(config.publicDir, 'lobby.html'), 'v312-lob');
  const assetsRoot = path.resolve(config.publicDir, 'assets');
  const textAssetCache = new Map();

  function issueSession(user) {
    const token = signJwt({ sub: user.id, name: user.name, guest: !!user.is_guest }, config.jwtSecret, config.tokenTtlSec);
    const now = Date.now();
    db.stmts.insertSession.run(sha256Hex(token), user.id, now + config.tokenTtlSec * 1000, now);
    db.stmts.touchLogin.run(now, user.id);
    return token;
  }

  function extractBearer(req) {
    const h = String(req.headers.authorization || '');
    if (!h.toLowerCase().startsWith('bearer ')) return null;
    return h.slice(7).trim();
  }

  function requireAuth(req, res) {
    const token = extractBearer(req);
    if (!token) {
      sendJson(res, 401, { error: 'لطفاً ابتدا وارد حساب کاربری شوید.' });
      return null;
    }
    const payload = verifyJwt(token, config.jwtSecret);
    if (!payload || !payload.sub) {
      sendJson(res, 401, { error: 'نشست شما منقضی یا نامعتبر شده است.' });
      return null;
    }
    const sess = db.stmts.getSession.get(sha256Hex(token), Date.now());
    if (!sess) {
      sendJson(res, 401, { error: 'نشست کاربری لغو شده است. لطفاً مجدداً وارد شوید.' });
      return null;
    }
    const user = db.stmts.getUserById.get(Number(payload.sub));
    if (!user) {
      sendJson(res, 401, { error: 'کاربر یافت نشد.' });
      return null;
    }
    if (user.is_banned) {
      sendJson(res, 403, { error: `حساب کاربری مسدود شده است: ${user.ban_reason || 'نقض قوانین'}` });
      return null;
    }
    return { user, token };
  }

  function requireAdmin(req, res) {
    const provided = String(req.headers['x-admin-key'] || '');
    if (!provided || !safeEqual(provided, config.adminKey)) {
      sendJson(res, 403, { error: 'دسترسی ادمین مجاز نیست.' });
      return false;
    }
    return true;
  }

  function allocateUniqueGuestName(baseName) {
    const baseKey = makeNameKey(baseName);
    if (!db.stmts.getUserByNameKey.get(baseKey)) {
      return { name: baseName, key: baseKey };
    }
    for (let i = 0; i < 8; i++) {
      const suffix = crypto.randomInt(10, 999);
      const candidate = `${baseName.slice(0, 14)}_${suffix}`;
      const candKey = makeNameKey(candidate);
      if (!db.stmts.getUserByNameKey.get(candKey)) {
        return { name: candidate, key: candKey };
      }
    }
    const fallback = `${baseName.slice(0, 12)}_${Date.now().toString(36).slice(-4)}`;
    return { name: fallback, key: makeNameKey(fallback) };
  }

  return async function handleRequest(req, res) {
    applySecurityHeaders(req, res, config);

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    const ip = getClientIp(req);
    const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const pathname = urlObj.pathname;
    const method = req.method || 'GET';

    // Rate limit API endpoints
    if (pathname.startsWith('/api/')) {
      const rl = limiter.check(ip, 1);
      res.setHeader('X-RateLimit-Remaining', String(rl.remaining));
      if (!rl.ok) {
        return sendJson(res, 429, { error: 'تعداد درخواست‌ها بیش از حد مجاز است. یک دقیقه صبر کنید.' });
      }
    }

    try {
      // ====================================================================
      // 1. STATIC GAME DELIVERY (GET /, /index.html, /lobby.html, /assets/*)
      // ====================================================================
      if (method === 'GET' && (pathname === '/' || pathname === '/index.html')) {
        return serveCachedHtml(req, res, indexCache.load(), 300);
      }

      if (method === 'GET' && pathname === '/lobby.html') {
        return serveCachedHtml(req, res, lobbyCache.load(), 300);
      }

      if (method === 'GET' && pathname.startsWith('/assets/')) {
        let relPath;
        try {
          relPath = decodeURIComponent(pathname.slice('/assets/'.length));
        } catch (_) {
          return sendJson(res, 400, { error: 'مسیر نامعتبر است.' });
        }
        if (relPath.includes('\0') || relPath.includes('..') || relPath.includes('\\')) {
          return sendJson(res, 403, { error: 'دسترسی غیرمجاز است.' });
        }
        const resolved = path.resolve(assetsRoot, relPath);
        if (!resolved.startsWith(assetsRoot + path.sep)) {
          return sendJson(res, 403, { error: 'دسترسی غیرمجاز است.' });
        }
        if (!fs.existsSync(resolved)) {
          return sendJson(res, 404, { error: 'فایل مورد نظر یافت نشد.' });
        }
        const st = fs.statSync(resolved);
        if (!st.isFile()) {
          return sendJson(res, 404, { error: 'فایل مورد نظر یافت نشد.' });
        }
        const ext = path.extname(resolved).toLowerCase();
        const mime = ASSET_MIMES[ext] || 'application/octet-stream';
        const etag = `"ast-${st.size}-${Math.floor(st.mtimeMs)}"`;
        if (req.headers['if-none-match'] === etag) {
          res.writeHead(304, { ETag: etag, 'Cache-Control': 'public, max-age=31536000, immutable' });
          res.end();
          return;
        }
        const acceptEnc = String(req.headers['accept-encoding'] || '');
        if (COMPRESSIBLE_EXTS.has(ext) && acceptEnc.includes('gzip')) {
          let cached = textAssetCache.get(resolved);
          if (!cached || cached.mtimeMs !== st.mtimeMs || cached.size !== st.size) {
            cached = { mtimeMs: st.mtimeMs, size: st.size, gz: zlib.gzipSync(fs.readFileSync(resolved), { level: 6 }) };
            textAssetCache.set(resolved, cached);
          }
          res.writeHead(200, {
            'Content-Type': mime,
            'Content-Encoding': 'gzip',
            'Content-Length': cached.gz.length,
            ETag: etag,
            'Cache-Control': 'public, max-age=31536000, immutable'
          });
          res.end(cached.gz);
        } else {
          res.writeHead(200, {
            'Content-Type': mime,
            'Content-Length': st.size,
            ETag: etag,
            'Cache-Control': 'public, max-age=31536000, immutable'
          });
          fs.createReadStream(resolved).pipe(res);
        }
        return;
      }

      // ====================================================================
      // 2. HEALTH, SERVER CLOCK, & LIVE EVENTS
      // ====================================================================
      if (method === 'GET' && pathname === '/api/health') {
        const uStats = db.stmts.countUsers.get();
        return sendJson(res, 200, {
          ok: true,
          service: 'setad-jang-1939-server',
          version: config.version,
          uptimeSec: Math.floor(process.uptime()),
          serverTime: Date.now(),
          users: Number(uStats.total || 0),
          ws: wsServer ? wsServer.stats() : null
        });
      }

      if (method === 'GET' && pathname === '/api/time') {
        return sendJson(res, 200, { serverTime: Date.now() });
      }

      if (method === 'GET' && pathname === '/api/events/config') {
        return sendJson(res, 200, getEventsConfig());
      }

      // ====================================================================
      // 3. AUTHENTICATION (Guest, Register, Login, OTP, Google, Logout, Me)
      // ====================================================================
      if (method === 'POST' && pathname === '/api/auth/guest') {
        const body = await readJsonBody(req, 16 * 1024);
        const chk = checkCommanderName(body.name, { minLen: 2, maxLen: 8 });
        if (!chk.ok) {
          return sendJson(res, 400, { error: chk.error, field: 'name' });
        }
        const allocated = allocateUniqueGuestName(chk.name);
        const now = Date.now();
        const info = db.stmts.insertUser.run(
          allocated.name,
          allocated.key,
          null,
          null,
          null,
          null,
          null,
          1,
          now,
          now
        );
        const user = db.stmts.getUserById.get(Number(info.lastInsertRowid));
        const token = issueSession(user);
        return sendJson(res, 201, { token, user: publicUser(user) });
      }

      if (method === 'POST' && pathname === '/api/auth/register') {
        const body = await readJsonBody(req, 16 * 1024);
        const chk = checkCommanderName(body.name, { minLen: 2, maxLen: 8 });
        if (!chk.ok) return sendJson(res, 400, { error: chk.error, field: 'name' });

        const email = String(body.email || '').trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
          return sendJson(res, 400, { error: 'ایمیل معتبر نیست.', field: 'email' });
        }
        const password = String(body.password || '');
        if (password.length < 8 || password.length > 128) {
          return sendJson(res, 400, { error: 'رمز عبور باید حداقل ۸ کاراکتر باشد.', field: 'password' });
        }

        if (db.stmts.getUserByNameKey.get(chk.key)) {
          return sendJson(res, 409, { error: 'این نام فرمانده قبلاً ثبت شده است.', field: 'name' });
        }
        if (db.stmts.getUserByEmail.get(email)) {
          return sendJson(res, 409, { error: 'با این ایمیل قبلاً حساب ساخته شده است؛ وارد شوید.', field: 'email' });
        }

        const { salt, hash } = hashPassword(password);
        const now = Date.now();
        const info = db.stmts.insertUser.run(
          chk.name,
          chk.key,
          email,
          null,
          hash,
          salt,
          null,
          0,
          now,
          now
        );
        const user = db.stmts.getUserById.get(Number(info.lastInsertRowid));
        const token = issueSession(user);
        return sendJson(res, 201, { token, user: publicUser(user) });
      }

      if (method === 'POST' && pathname === '/api/auth/login') {
        const body = await readJsonBody(req, 16 * 1024);
        const loginStr = String(body.login || body.email || '').trim();
        const password = String(body.password || '');
        if (!loginStr || !password) {
          return sendJson(res, 400, { error: 'نام/ایمیل و رمز عبور الزامی است.' });
        }

        const user = db.stmts.getUserByEmail.get(loginStr.toLowerCase())
          || db.stmts.getUserByNameKey.get(makeNameKey(loginStr));
        if (!user || !verifyPassword(password, user.pass_salt, user.pass_hash)) {
          return sendJson(res, 401, { error: 'ایمیل/نام یا رمز عبور اشتباه است.' });
        }
        if (user.is_banned) {
          return sendJson(res, 403, { error: `حساب شما مسدود شده است: ${user.ban_reason || 'نقض قوانین'}` });
        }

        const token = issueSession(user);
        return sendJson(res, 200, { token, user: publicUser(user) });
      }

      if (method === 'POST' && pathname === '/api/auth/forgot') {
        await readJsonBody(req, 8 * 1024);
        return sendJson(res, 200, {
          ok: true,
          msg: 'اگر حسابی با این ایمیل ثبت شده باشد، راهنمای بازیابی رمز ارسال خواهد شد.'
        });
      }

      if (method === 'POST' && pathname === '/api/auth/google') {
        if (!config.googleClientId) {
          return sendJson(res, 503, { error: 'ورود با گوگل هنوز روی سرور پیکربندی نشده است (GOOGLE_CLIENT_ID).' });
        }
        return sendJson(res, 501, { error: 'تأیید توکن گوگل نیازمند تنظیم گواهی OAuth روی سرور است.' });
      }

      if (method === 'POST' && pathname === '/api/auth/logout') {
        const token = extractBearer(req);
        if (token) db.stmts.revokeSession.run(sha256Hex(token));
        return sendJson(res, 200, { ok: true });
      }

      if (method === 'GET' && pathname === '/api/me') {
        const auth = requireAuth(req, res);
        if (!auth) return;
        return sendJson(res, 200, { user: publicUser(auth.user) });
      }

      if (method === 'POST' && pathname === '/api/profile/name') {
        const auth = requireAuth(req, res);
        if (!auth) return;
        const body = await readJsonBody(req, 8 * 1024);
        const chk = checkCommanderName(body.name, { minLen: 2, maxLen: 8 });
        if (!chk.ok) return sendJson(res, 400, { error: chk.error, field: 'name' });

        const taken = db.stmts.getUserByNameKey.get(chk.key);
        if (taken && taken.id !== auth.user.id) {
          return sendJson(res, 409, { error: 'این نام فرمانده قبلاً توسط بازیکن دیگری انتخاب شده است.', field: 'name' });
        }
        db.stmts.updateUserName.run(chk.name, chk.key, auth.user.id);
        db.stmts.updateLeaderboardName.run(chk.name, auth.user.id);
        const updated = db.stmts.getUserById.get(auth.user.id);
        return sendJson(res, 200, { ok: true, user: publicUser(updated) });
      }

      // ====================================================================
      // 4. CLOUD SAVE + SERVER ANTI-CHEAT VALIDATION (/api/save/:slot)
      // ====================================================================
      const saveMatch = pathname.match(/^\/api\/save\/([a-zA-Z0-9_-]{1,32})$/);
      if (saveMatch) {
        const auth = requireAuth(req, res);
        if (!auth) return;
        const slot = saveMatch[1];

        if (method === 'GET') {
          const row = db.stmts.getSave.get(auth.user.id, slot);
          return sendJson(res, 200, {
            slot,
            version: row ? row.version : 0,
            updatedAt: row ? row.updated_at : null,
            data: row ? JSON.parse(row.data_json) : null
          });
        }

        if (method === 'PUT' || method === 'POST') {
          const body = await readJsonBody(req, config.maxSaveBytes);
          const bundle = body && typeof body.data === 'object' && body.data !== null ? body.data : body;
          const prevRow = db.stmts.getSave.get(auth.user.id, slot);

          const check = inspectSaveUpdate(db, auth.user, prevRow, bundle, ip);
          if (!check.ok) {
            return sendJson(res, 409, {
              error: check.error,
              code: check.code,
              restore: check.restore
            });
          }

          const now = Date.now();
          db.stmts.upsertSave.run(
            auth.user.id,
            slot,
            JSON.stringify(bundle),
            check.metrics.bars,
            check.metrics.xp,
            check.metrics.vkeys,
            now
          );
          return sendJson(res, 200, { ok: true, updatedAt: now });
        }
      }

      // ====================================================================
      // 5. SERVER-AUTHORITATIVE ECONOMY (Chests, Battle Pass, Daily, Shop)
      // ====================================================================
      if (method === 'POST' && pathname === '/api/chests/open') {
        const auth = requireAuth(req, res);
        if (!auth) return;
        const body = await readJsonBody(req, 32 * 1024);
        const out = openChest(db, auth.user, body.chestType || body.pack, body.ownedCards);
        if (!out.ok) return sendJson(res, out.status, { error: out.error });
        return sendJson(res, 200, out.result);
      }

      if (method === 'GET' && pathname === '/api/bp/state') {
        const auth = requireAuth(req, res);
        if (!auth) return;
        return sendJson(res, 200, { ok: true, bp: getBpState(db, auth.user) });
      }

      if (method === 'POST' && pathname === '/api/bp/progress') {
        const auth = requireAuth(req, res);
        if (!auth) return;
        const body = await readJsonBody(req, 16 * 1024);
        const out = addBpXp(db, auth.user, body.xp, body.source || 'match');
        return sendJson(res, 200, out);
      }

      if (method === 'POST' && pathname === '/api/bp/claim') {
        const auth = requireAuth(req, res);
        if (!auth) return;
        const body = await readJsonBody(req, 16 * 1024);
        const out = claimBpReward(db, auth.user, body.track, body.level, !!body.isPremium);
        if (!out.ok) return sendJson(res, out.status, { error: out.error });
        return sendJson(res, 200, out);
      }

      if (method === 'GET' && pathname === '/api/missions/state') {
        const auth = requireAuth(req, res);
        if (!auth) return;
        return sendJson(res, 200, Object.assign({ ok: true }, getDailyMissionsState(db, auth.user)));
      }

      if (method === 'POST' && pathname === '/api/missions/commit') {
        const auth = requireAuth(req, res);
        if (!auth) return;
        const body = await readJsonBody(req, 32 * 1024);
        const out = commitDailyMissions(db, auth.user, body);
        if (!out.ok) return sendJson(res, out.status, { error: out.error });
        return sendJson(res, 200, out);
      }

      if (method === 'POST' && pathname === '/api/missions/claim') {
        const auth = requireAuth(req, res);
        if (!auth) return;
        const body = await readJsonBody(req, 16 * 1024);
        const out = claimDailyMission(db, auth.user, body.missionId);
        if (!out.ok) return sendJson(res, out.status, { error: out.error });
        return sendJson(res, 200, out);
      }

      if (method === 'POST' && pathname === '/api/daily/claim') {
        const auth = requireAuth(req, res);
        if (!auth) return;
        const out = claimDailyReward(db, auth.user);
        if (!out.ok) return sendJson(res, out.status, { error: out.error });
        return sendJson(res, 200, out);
      }

      if (method === 'POST' && pathname === '/api/shop/buy') {
        const auth = requireAuth(req, res);
        if (!auth) return;
        const body = await readJsonBody(req, 16 * 1024);
        const out = buyShopItem(db, auth.user, body.itemId);
        if (!out.ok) return sendJson(res, out.status, { error: out.error });
        return sendJson(res, 200, out);
      }

      // ====================================================================
      // 6. SIGNED MATCHES & LEADERBOARD
      // ====================================================================
      if (method === 'POST' && pathname === '/api/match/start') {
        const auth = requireAuth(req, res);
        if (!auth) return;
        const body = await readJsonBody(req, 16 * 1024);
        const matchId = `m_${Date.now().toString(36)}_${crypto.randomBytes(6).toString('hex')}`;
        const mode = String(body.mode || 'offline').slice(0, 32);
        const country = String(body.country || 'IRN').slice(0, 32);
        const seed = crypto.randomInt(100000, 999999999);
        const sig = signMatchToken(matchId, auth.user.id, seed, config.jwtSecret);
        const now = Date.now();

        db.stmts.insertMatch.run(matchId, auth.user.id, mode, country, seed, sig, now);
        return sendJson(res, 201, { matchId, seed, token: sig, startedAt: now });
      }

      if (method === 'POST' && pathname === '/api/match/finish') {
        const auth = requireAuth(req, res);
        if (!auth) return;
        const body = await readJsonBody(req, 16 * 1024);
        const matchRow = db.stmts.getMatch.get(String(body.matchId || ''));
        const ver = validateMatchFinish(db, auth.user, matchRow, body, config.jwtSecret, ip, {
          minWinSec: testOpts.minWinSec
        });
        if (!ver.ok) return sendJson(res, ver.status, { error: ver.error });

        const now = Date.now();
        db.stmts.finishMatch.run(
          now,
          ver.result,
          ver.durationSec,
          ver.score,
          ver.xpAwarded,
          ver.barsAwarded,
          matchRow.match_id
        );
        db.stmts.bumpSnapshot.run(ver.barsAwarded, ver.xpAwarded, 0, now, auth.user.id);
        db.stmts.upsertLeaderboard.run(
          auth.user.id,
          auth.user.name,
          ver.result === 'win' ? 1 : 0,
          ver.result === 'loss' ? 1 : 0,
          ver.xpAwarded,
          1000 + ver.rankDelta,
          now
        );

        return sendJson(res, 200, {
          ok: true,
          matchId: matchRow.match_id,
          result: ver.result,
          durationSec: ver.durationSec,
          xpAwarded: ver.xpAwarded,
          barsAwarded: ver.barsAwarded,
          rankDelta: ver.rankDelta
        });
      }

      if (method === 'GET' && pathname === '/api/leaderboard') {
        const limit = Math.max(1, Math.min(100, Number(urlObj.searchParams.get('limit') || 50)));
        const rows = db.stmts.topLeaderboard.all(limit);
        return sendJson(res, 200, { leaderboard: rows, serverTime: Date.now() });
      }

      // ====================================================================
      // 7. TELEMETRY & CLIENT ERROR INGESTION (/api/ev, /api/err)
      // ====================================================================
      if (method === 'POST' && (pathname === '/api/ev' || pathname === '/api/err')) {
        const body = await readJsonBody(req, 32 * 1024);
        let userId = null;
        const tok = extractBearer(req);
        if (tok) {
          const dec = verifyJwt(tok, config.jwtSecret);
          if (dec && dec.sub) userId = Number(dec.sub);
        }
        db.stmts.insertTelemetry.run(
          userId,
          pathname === '/api/err' ? 'error' : 'event',
          JSON.stringify(body).slice(0, 8192),
          Date.now()
        );
        return sendJson(res, 200, { ok: true });
      }

      // ====================================================================
      // 8. ADMIN MONITORING & MODERATION API (Header: X-Admin-Key)
      // ====================================================================
      if (pathname.startsWith('/api/admin/')) {
        if (!requireAdmin(req, res)) return;

        if (method === 'GET' && pathname === '/api/admin/overview') {
          const u = db.stmts.countUsers.get();
          const m = db.stmts.countMatches.get();
          const a = db.stmts.countAuditHigh.get();
          return sendJson(res, 200, {
            version: config.version,
            uptimeSec: Math.floor(process.uptime()),
            users: {
              total: Number(u.total || 0),
              guests: Number(u.guests || 0),
              banned: Number(u.banned || 0)
            },
            matches: {
              total: Number(m.total || 0),
              finished: Number(m.finished || 0)
            },
            highRiskFlags: Number(a.total || 0),
            ws: wsServer ? wsServer.stats() : null
          });
        }

        if (method === 'GET' && pathname === '/api/admin/users') {
          const limit = Math.max(1, Math.min(200, Number(urlObj.searchParams.get('limit') || 50)));
          const offset = Math.max(0, Number(urlObj.searchParams.get('offset') || 0));
          return sendJson(res, 200, { users: db.stmts.listUsers.all(limit, offset) });
        }

        if (method === 'GET' && pathname === '/api/admin/flags') {
          const limit = Math.max(1, Math.min(200, Number(urlObj.searchParams.get('limit') || 50)));
          return sendJson(res, 200, { flags: db.stmts.listAudit.all(limit) });
        }

        if (method === 'POST' && pathname === '/api/admin/ban') {
          const body = await readJsonBody(req, 8 * 1024);
          const userId = Number(body.userId);
          const user = db.stmts.getUserById.get(userId);
          if (!user) return sendJson(res, 404, { error: 'کاربر یافت نشد.' });
          const reason = String(body.reason || 'مسدودسازی توسط مدیریت').slice(0, 200);
          db.stmts.setBanStatus.run(1, reason, userId);
          db.stmts.revokeUserSessions.run(userId);
          recordViolation(db, null, ip, 'critical', 'ADMIN_BAN', { targetUserId: userId, reason }, 0);
          return sendJson(res, 200, { ok: true, userId, banned: true, reason });
        }

        if (method === 'POST' && pathname === '/api/admin/unban') {
          const body = await readJsonBody(req, 8 * 1024);
          const userId = Number(body.userId);
          const user = db.stmts.getUserById.get(userId);
          if (!user) return sendJson(res, 404, { error: 'کاربر یافت نشد.' });
          db.stmts.setBanStatus.run(0, null, userId);
          db.stmts.updateTrustScore.run(100, userId);
          return sendJson(res, 200, { ok: true, userId, banned: false });
        }
      }

      return sendJson(res, 404, { error: 'مسیر درخواستی یافت نشد.' });
    } catch (err) {
      const status = err && err.status ? err.status : 500;
      return sendJson(res, status, {
        error: status >= 500 ? 'خطای داخلی سرور رخ داد.' : (err.message || 'خطای درخواست')
      });
    }
  };
}

module.exports = { createRouter };

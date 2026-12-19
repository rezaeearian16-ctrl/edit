'use strict';

const assert = require('node:assert/strict');
const { createServer } = require('../server');

async function reqJson(base, method, path, body, headers = {}) {
  const res = await fetch(`${base}${path}`, {
    method,
    headers: Object.assign({ 'Content-Type': 'application/json' }, headers),
    body: (body !== undefined && body !== null) ? JSON.stringify(body) : undefined
  });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch (_) {}
  return { status: res.status, headers: res.headers, json, text };
}

function connectWs(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    const inbox = [];
    const waiters = [];

    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(String(ev.data));
      for (let i = 0; i < waiters.length; i++) {
        if (waiters[i].pred(msg)) {
          const w = waiters.splice(i, 1)[0];
          clearTimeout(w.timer);
          w.resolve(msg);
          return;
        }
      }
      inbox.push(msg);
    });

    ws.addEventListener('open', () => {
      resolve({
        ws,
        send(obj) {
          ws.send(JSON.stringify(obj));
        },
        waitFor(pred, timeoutMs = 4000) {
          for (let i = 0; i < inbox.length; i++) {
            if (pred(inbox[i])) return Promise.resolve(inbox.splice(i, 1)[0]);
          }
          return new Promise((res, rej) => {
            const timer = setTimeout(() => rej(new Error('WS waitFor timeout')), timeoutMs);
            waiters.push({ pred, resolve: res, timer });
          });
        },
        close() {
          return new Promise((res) => {
            if (ws.readyState === WebSocket.CLOSED) return res();
            ws.addEventListener('close', () => res(), { once: true });
            ws.close();
          });
        }
      });
    });

    ws.addEventListener('error', (err) => reject(err));
  });
}

async function runTests() {
  const ADMIN_KEY = 'test-admin-secret-1939';
  const srv = createServer({
    dbPath: ':memory:',
    port: 0,
    host: '127.0.0.1',
    adminKey: ADMIN_KEY,
    jwtSecret: 'unit-test-super-secret-jwt-key-1939-xyz',
    rateLimitRpm: 1000
  });

  const addr = await srv.listen(0, '127.0.0.1');
  const base = `http://127.0.0.1:${addr.port}`;
  const wsUrl = `ws://127.0.0.1:${addr.port}/ws`;
  let passed = 0;

  async function test(name, fn) {
    try {
      await fn();
      passed++;
      console.log(`  [PASS] ${name}`);
    } catch (err) {
      console.error(`  [FAIL] ${name}:`, err.message);
      throw err;
    }
  }

  console.log(`\nRunning Setad Jang 1939 Backend E2E Tests against ${base} ...\n`);

  try {
    // 1. Static Game Serving (Modular v349 index.html + lobby.html + external CSS/JS/MAP_DATA + /assets/img/* + zero season remnants)
    await test('GET /, /lobby.html, and modular /assets/* serve lightweight v349 files & block traversal', async () => {
      const r = await fetch(`${base}/`, { headers: { 'Accept-Encoding': 'gzip' } });
      assert.equal(r.status, 200);
      assert.ok(r.headers.get('etag'));
      const html = await r.text();
      assert.ok(html.includes('v349'), 'Served index.html should be v349');
      assert.ok(html.includes('/assets/game.css?v=349'), 'index.html should link /assets/game.css');
      assert.ok(html.includes('/assets/map-data.js?v=349'), 'index.html should link /assets/map-data.js');
      assert.ok(html.includes('/assets/game.js?v=349'), 'index.html should link /assets/game.js');
      assert.ok(html.length < 400_000, `index.html should be ultra-light (<400KB), got ${html.length}`);

      const lob = await fetch(`${base}/lobby.html`, { headers: { 'Accept-Encoding': 'gzip' } });
      assert.equal(lob.status, 200);
      assert.ok(lob.headers.get('etag'));
      const lobHtml = await lob.text();
      assert.ok(lobHtml.includes('v349'), 'Served lobby.html should be v349');
      assert.ok(lobHtml.includes('/assets/lobby.css?v=349'), 'lobby.html should link /assets/lobby.css');
      assert.ok(!lobHtml.includes('seasonBtn') && !lobHtml.includes('fxToggleBtn'), 'Season/FX buttons must be completely removed');
      assert.ok(lobHtml.length < 300_000, `lobby.html should be ultra-light (<300KB), got ${lobHtml.length}`);

      for (const p of ['/assets/game.css', '/assets/map-data.js', '/assets/game.js', '/assets/lobby.css', '/assets/fonts.css']) {
        const ar = await fetch(`${base}${p}`, { headers: { 'Accept-Encoding': 'gzip' } });
        assert.equal(ar.status, 200, `Expected 200 for ${p}`);
        assert.ok((ar.headers.get('cache-control') || '').includes('immutable'));
        const atxt = await ar.text();
        assert.ok(atxt.length > 1000, `${p} should be non-empty`);
      }

      const lobCssText = await (await fetch(`${base}/assets/lobby.css`)).text();
      const imgMatch = lobCssText.match(/\/assets\/img\/[a-f0-9]+\.(webp|png|jpg)/);
      assert.ok(imgMatch, 'Expected at least one extracted /assets/img/ reference');
      const imgRes = await fetch(`${base}${imgMatch[0]}`);
      assert.equal(imgRes.status, 200);
      assert.ok((imgRes.headers.get('cache-control') || '').includes('immutable'));
      const imgBuf = Buffer.from(await imgRes.arrayBuffer());
      assert.ok(imgBuf.length > 500, 'Static image asset should have binary data');

      // Path traversal must be rejected
      const trav = await fetch(`${base}/assets/..%2F.env`);
      assert.ok(trav.status === 403 || trav.status === 404, `Expected 403/404 on traversal, got ${trav.status}`);
    });

    await test('GET /api/health, /api/time, /api/events/config', async () => {
      const h = await reqJson(base, 'GET', '/api/health');
      assert.equal(h.status, 200);
      assert.equal(h.json.ok, true);
      assert.equal(h.json.version, '3.15.0');

      const t = await reqJson(base, 'GET', '/api/time');
      assert.equal(t.status, 200);
      assert.ok(Math.abs(t.json.serverTime - Date.now()) < 5000);

      const ev = await reqJson(base, 'GET', '/api/events/config');
      assert.equal(ev.status, 200);
      assert.equal(ev.json.season.id, 4);
      assert.ok(ev.json.activeEvents.length >= 1);
    });

    // 2. Guest Login + Comprehensive Profanity Filter (Persian, Pinglish, English, Obfuscated)
    let guestToken = '';
    let guestUser = null;

    await test('POST /api/auth/guest rejects Persian, Pinglish, English & obfuscated profanity', async () => {
      const badNames = [
        'کـیـر۱۲۳',
        'بی‌شرف',
        'کصکش',
        'f@ck_you',
        'k0skesh99',
        'b1tch_king',
        'جـــنـــده',
        'admin',
        'a'
      ];
      for (const bad of badNames) {
        const r = await reqJson(base, 'POST', '/api/auth/guest', { name: bad });
        assert.equal(r.status, 400, `Expected 400 for profane/invalid name "${bad}", got ${r.status}`);
        assert.ok(r.json && r.json.error);
      }
    });

    await test('POST /api/auth/guest accepts clean commander name & returns JWT', async () => {
      const r = await reqJson(base, 'POST', '/api/auth/guest', { name: 'آریا' });
      assert.equal(r.status, 201);
      assert.ok(r.json.token);
      assert.equal(r.json.user.name, 'آریا');
      assert.equal(r.json.user.guest, true);
      guestToken = r.json.token;
      guestUser = r.json.user;

      const me = await reqJson(base, 'GET', '/api/me', undefined, { Authorization: `Bearer ${guestToken}` });
      assert.equal(me.status, 200);
      assert.equal(me.json.user.name, 'آریا');
    });

    // 3. Account Register, Login, Profile Rename & Logout
    let regToken = '';
    let regUser = null;

    await test('POST /api/auth/register + /api/auth/login + /api/profile/name', async () => {
      const r = await reqJson(base, 'POST', '/api/auth/register', {
        name: 'پارس',
        email: 'pars@setad1939.ir',
        password: 'StrongPassword1939!'
      });
      assert.equal(r.status, 201);
      assert.ok(r.json.token);
      regToken = r.json.token;
      regUser = r.json.user;

      // Duplicate email rejected
      const dup = await reqJson(base, 'POST', '/api/auth/register', {
        name: 'سردار۲',
        email: 'pars@setad1939.ir',
        password: 'StrongPassword1939!'
      });
      assert.equal(dup.status, 409);

      // Login works
      const li = await reqJson(base, 'POST', '/api/auth/login', {
        login: 'pars@setad1939.ir',
        password: 'StrongPassword1939!'
      });
      assert.equal(li.status, 200);
      assert.ok(li.json.token);
      regToken = li.json.token;

      // Profane rename rejected
      const badRen = await reqJson(base, 'POST', '/api/profile/name', { name: 'koskhol' }, { Authorization: `Bearer ${regToken}` });
      assert.equal(badRen.status, 400);

      // Clean rename accepted
      const okRen = await reqJson(base, 'POST', '/api/profile/name', { name: 'کیان' }, { Authorization: `Bearer ${regToken}` });
      assert.equal(okRen.status, 200);
      assert.equal(okRen.json.user.name, 'کیان');
    });

    // 4. Cloud Save + Anti-Cheat Tamper Detection (409 + Clean Restore!)
    await test('PUT /api/save/local accepts normal save & rejects forged +999999 gold bars with 409 restore', async () => {
      const cleanBundle = {
        'commandHub.v3': JSON.stringify({
          player: { name: 'آریا', bars: 120, xp: 600, vkeys: 2 },
          bp: { lv: 4, xp: 300 }
        }),
        'setad-guest-name': 'آریا'
      };
      const s1 = await reqJson(base, 'PUT', '/api/save/local', { data: cleanBundle }, { Authorization: `Bearer ${guestToken}` });
      assert.equal(s1.status, 200);

      // Read back
      const g1 = await reqJson(base, 'GET', '/api/save/local', undefined, { Authorization: `Bearer ${guestToken}` });
      assert.equal(g1.status, 200);
      assert.deepEqual(g1.json.data, cleanBundle);

      // Tampered save (+999999 gold bars!)
      const hackedBundle = {
        'commandHub.v3': JSON.stringify({
          player: { name: 'آریا', bars: 999999, xp: 600, vkeys: 2 },
          bp: { lv: 4, xp: 300 }
        })
      };
      const s2 = await reqJson(base, 'PUT', '/api/save/local', { data: hackedBundle }, { Authorization: `Bearer ${guestToken}` });
      assert.equal(s2.status, 409);
      assert.equal(s2.json.code, 'BARS_TAMPER');
      assert.deepEqual(s2.json.restore, cleanBundle, 'Anti-cheat must return last clean save for automatic client restore!');
    });

    // 5. Server-Authoritative Economy: Normandy Chest (ZERO gold bars + No Dupes), BP Claim, Daily Claim, Shop
    await test('POST /api/chests/open enforces ZERO gold bars & Normandy no-duplicate cards', async () => {
      const owned = [];
      for (let i = 0; i < 5; i++) {
        const r = await reqJson(base, 'POST', '/api/chests/open', {
          chestType: 'normandy',
          ownedCards: owned
        }, { Authorization: `Bearer ${guestToken}` });
        assert.equal(r.status, 200);
        assert.equal(r.json.bars, 0, 'Chests MUST NEVER drop gold bars');
        assert.equal(r.json.drops.length, 1);
        const drop = r.json.drops[0];
        assert.equal(drop.type, 'card');
        assert.equal(drop.isNew, true);
        assert.ok(!owned.includes(drop.id), `Duplicate Normandy card dropped: ${drop.id}`);
        owned.push(drop.id);
      }
      assert.equal(owned.length, 5);
    });

    await test('POST /api/bp/claim & /api/daily/claim prevent double-claiming', async () => {
      // BP Free Lv 7 is now vkey (boost2x removed!)
      const b1 = await reqJson(base, 'POST', '/api/bp/claim', { track: 'free', level: 7 }, { Authorization: `Bearer ${guestToken}` });
      assert.equal(b1.status, 200);
      assert.equal(b1.json.reward.value, 'vkey');

      // Second claim on same level blocked!
      const b2 = await reqJson(base, 'POST', '/api/bp/claim', { track: 'free', level: 7 }, { Authorization: `Bearer ${guestToken}` });
      assert.equal(b2.status, 409);

      // Daily claim works once per server day with unified 5 gold bars on Day 1
      const d1 = await reqJson(base, 'POST', '/api/daily/claim', {}, { Authorization: `Bearer ${guestToken}` });
      assert.equal(d1.status, 200);
      assert.equal(d1.json.reward.streakDay, 1);
      assert.equal(d1.json.reward.type, 'bars');
      assert.equal(d1.json.reward.amount, 5);

      const d2 = await reqJson(base, 'POST', '/api/daily/claim', {}, { Authorization: `Bearer ${guestToken}` });
      assert.equal(d2.status, 409);
    });

    await test('Daily Missions backend blocks mid-game/quit progress & commits only on full match end', async () => {
      const st0 = await reqJson(base, 'GET', '/api/missions/state', undefined, { Authorization: `Bearer ${guestToken}` });
      assert.equal(st0.status, 200);
      assert.equal(st0.json.list.length, 4);

      // Incomplete or quit match MUST be rejected (400)
      const bad1 = await reqJson(base, 'POST', '/api/missions/commit', { completed: false, deltas: { kills: 50 } }, { Authorization: `Bearer ${guestToken}` });
      assert.equal(bad1.status, 400);
      const bad2 = await reqJson(base, 'POST', '/api/missions/commit', { completed: true, quit: true, deltas: { kills: 50 } }, { Authorization: `Bearer ${guestToken}` });
      assert.equal(bad2.status, 400);

      // Completed full match commits & allows claiming completed mission + adds BP XP
      const m0 = st0.json.list[0];
      const deltas = {};
      deltas[m0.k] = m0.goal;
      const ok1 = await reqJson(base, 'POST', '/api/missions/commit', { completed: true, quit: false, deltas }, { Authorization: `Bearer ${guestToken}` });
      assert.equal(ok1.status, 200);
      assert.ok(ok1.json.completedNow.includes(m0.id));

      const cl1 = await reqJson(base, 'POST', '/api/missions/claim', { missionId: m0.id }, { Authorization: `Bearer ${guestToken}` });
      assert.equal(cl1.status, 200);
      assert.equal(cl1.json.xpAwarded, m0.xp);
      assert.ok(cl1.json.bp.totalXp >= m0.xp);

      // Duplicate claim blocked (409)
      const cl2 = await reqJson(base, 'POST', '/api/missions/claim', { missionId: m0.id }, { Authorization: `Bearer ${guestToken}` });
      assert.equal(cl2.status, 409);
    });

    await test('POST /api/shop/buy checks server-verified balance & rejects overpriced buys', async () => {
      // Guest has 120 + 15 (daily) = 135 bars; can buy pack_bronze (40 bars)
      const okBuy = await reqJson(base, 'POST', '/api/shop/buy', { itemId: 'pack_bronze' }, { Authorization: `Bearer ${guestToken}` });
      assert.equal(okBuy.status, 200);
      assert.equal(okBuy.json.item.priceBars, 40);

      // Cannot buy bp_prem_s4 (450 bars)
      const failBuy = await reqJson(base, 'POST', '/api/shop/buy', { itemId: 'bp_prem_s4' }, { Authorization: `Bearer ${guestToken}` });
      assert.equal(failBuy.status, 402);
    });

    // 6. Signed Matches, Speed-Hack Anti-Cheat, & Leaderboard
    await test('POST /api/match/start + /api/match/finish rejects instant win speed-hack & accepts valid finish', async () => {
      const mStart = await reqJson(base, 'POST', '/api/match/start', { mode: 'normandy', country: 'IRN' }, { Authorization: `Bearer ${regToken}` });
      assert.equal(mStart.status, 201);
      assert.ok(mStart.json.matchId && mStart.json.token);

      // Immediate 0-second win must be flagged & rejected as speed-hack!
      const hackWin = await reqJson(base, 'POST', '/api/match/finish', {
        matchId: mStart.json.matchId,
        token: mStart.json.token,
        result: 'win',
        score: 9999
      }, { Authorization: `Bearer ${regToken}` });
      assert.equal(hackWin.status, 422);

      // Backdate started_at in DB by 90s to simulate a real 90-second match victory
      srv.db.raw.prepare('UPDATE matches SET started_at = ? WHERE match_id = ?').run(Date.now() - 90000, mStart.json.matchId);

      const realWin = await reqJson(base, 'POST', '/api/match/finish', {
        matchId: mStart.json.matchId,
        token: mStart.json.token,
        result: 'win',
        score: 2400
      }, { Authorization: `Bearer ${regToken}` });
      assert.equal(realWin.status, 200);
      assert.equal(realWin.json.result, 'win');
      assert.ok(realWin.json.xpAwarded > 300);

      // Replay must be rejected
      const replay = await reqJson(base, 'POST', '/api/match/finish', {
        matchId: mStart.json.matchId,
        token: mStart.json.token,
        result: 'win',
        score: 2400
      }, { Authorization: `Bearer ${regToken}` });
      assert.equal(replay.status, 409);

      // Leaderboard lists winner
      const lb = await reqJson(base, 'GET', '/api/leaderboard');
      assert.equal(lb.status, 200);
      assert.ok(lb.json.leaderboard.some((row) => row.name === 'کیان' && row.wins === 1));
    });

    // 7. Live WebSocket serverLayer() Protocol (auth, watch, set, join, presence, emit + chat profanity censor)
    await test('WebSocket /ws supports full serverLayer ops + live watch push + chat profanity filtering', async () => {
      const c1 = await connectWs(wsUrl);
      const c2 = await connectWs(wsUrl);

      // Auth both clients
      c1.send({ id: 1, op: 'auth', token: guestToken });
      const a1 = await c1.waitFor((m) => m.id === 1);
      assert.equal(a1.data.ok, true);
      assert.equal(a1.data.user.name, 'آریا');

      c2.send({ id: 1, op: 'auth', token: regToken });
      const a2 = await c2.waitFor((m) => m.id === 1);
      assert.equal(a2.data.ok, true);

      // c1 watches doc, c2 sets it -> c1 receives live doc event!
      c1.send({ id: 2, op: 'watch', path: 'lobbies/room-alpha' });
      await c1.waitFor((m) => m.id === 2);

      c2.send({ id: 2, op: 'set', path: 'lobbies/room-alpha', data: { map: 'normandy', status: 'ready' } });
      const docEv = await c1.waitFor((m) => m.ev === 'doc' && m.path === 'lobbies/room-alpha');
      assert.equal(docEv.data.map, 'normandy');

      // Join room + presence + emit profane chat -> server automatically censors it!
      c1.send({ id: 3, op: 'join', room: 'global-chat' });
      await c1.waitFor((m) => m.id === 3);
      c2.send({ id: 3, op: 'join', room: 'global-chat' });
      const j2 = await c2.waitFor((m) => m.id === 3);
      assert.equal(j2.data.peers.length, 2);

      c2.send({ id: 4, op: 'emit', room: 'global-chat', topic: 'chat', data: { text: 'سلام فرمانده fuck تو کیر' } });
      const chatEv = await c1.waitFor((m) => m.ev === 'msg' && m.topic === 'chat');
      assert.equal(chatEv.by, 'کیان');
      assert.ok(!chatEv.data.text.includes('fuck') && !chatEv.data.text.includes('کیر'), `Profanity leaked in chat: ${chatEv.data.text}`);
      assert.ok(chatEv.data.text.includes('***'));

      await c1.close();
      await c2.close();
    });

    // 8. Admin Overview, Anti-Cheat Flags, Ban & Unban
    await test('Admin API (/api/admin/*) enforces X-Admin-Key, exposes flags, & bans/unbans users', async () => {
      const noKey = await reqJson(base, 'GET', '/api/admin/overview');
      assert.equal(noKey.status, 403);

      const ov = await reqJson(base, 'GET', '/api/admin/overview', undefined, { 'X-Admin-Key': ADMIN_KEY });
      assert.equal(ov.status, 200);
      assert.ok(ov.json.users.total >= 2);
      assert.ok(ov.json.highRiskFlags >= 2, 'Expected anti-cheat flags from save tamper & speedhack');

      const flags = await reqJson(base, 'GET', '/api/admin/flags', undefined, { 'X-Admin-Key': ADMIN_KEY });
      assert.equal(flags.status, 200);
      assert.ok(flags.json.flags.some((f) => f.code === 'BARS_TAMPER'));
      assert.ok(flags.json.flags.some((f) => f.code === 'MATCH_SPEEDHACK'));

      // Ban guest user -> immediately revokes session
      const ban = await reqJson(base, 'POST', '/api/admin/ban', { userId: guestUser.id, reason: 'تست مسدودسازی' }, { 'X-Admin-Key': ADMIN_KEY });
      assert.equal(ban.status, 200);

      const bannedMe = await reqJson(base, 'GET', '/api/me', undefined, { Authorization: `Bearer ${guestToken}` });
      assert.ok(bannedMe.status === 401 || bannedMe.status === 403);

      // Unban user
      const unban = await reqJson(base, 'POST', '/api/admin/unban', { userId: guestUser.id }, { 'X-Admin-Key': ADMIN_KEY });
      assert.equal(unban.status, 200);
      assert.equal(unban.json.banned, false);
    });

    // 9. Logout revokes token cleanly
    await test('POST /api/auth/logout revokes active JWT session', async () => {
      const lo = await reqJson(base, 'POST', '/api/auth/logout', {}, { Authorization: `Bearer ${regToken}` });
      assert.equal(lo.status, 200);
      const after = await reqJson(base, 'GET', '/api/me', undefined, { Authorization: `Bearer ${regToken}` });
      assert.equal(after.status, 401);
    });

    console.log(`\nALL ${passed} BACKEND E2E TESTS PASSED!\n`);
  } finally {
    await srv.close();
  }
}

runTests().catch((err) => {
  console.error('\nBACKEND TEST SUITE FAILED:', err);
  process.exit(1);
});

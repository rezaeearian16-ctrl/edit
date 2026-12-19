'use strict';

const crypto = require('node:crypto');

// ============================================================================
// Server-Authoritative Economy, CSPRNG Chest Opener, Battle Pass S4, Daily & Shop
// Strict Rules:
//  - ZERO Gold Bar drops inside ANY chest (bars: 0 always!)
//  - Normandy chests never drop duplicate Normandy generals until all 5 are owned
//  - Server clock authority (Asia/Tehran UTC+3:30 day key) prevents clock cheating
//  - Every BP & Daily claim is idempotently guarded in SQLite economy_claims
// ============================================================================

const NORMANDY_CARDS = [
  'bradley_normandy',
  'ramsey_normandy',
  'montgomery_normandy',
  'rommel_normandy',
  'eisenhower_normandy'
];

const STANDARD_POOLS = {
  bronze: ['graziani', 'gamelin', 'badoglio', 'budyonny'],
  silver: ['wavell', 'timoshenko', 'keitel', 'clark', 'model'],
  gold: ['patton', 'guderian', 'rokossovsky', 'yamamoto', 'nimitz', 'degaulle'],
  legendary: ['zhukov', 'manstein', 'macarthur', 'rommel', 'montgomery', 'eisenhower']
};

// Per-chest rules in one place (no nested ternaries): how many cards are drawn,
// the XP granted and the shards given for a duplicate card.
const CHEST_RULES = {
  bronze: { pool: STANDARD_POOLS.bronze, draws: 1, xp: 100, dupShards: 5 },
  silver: { pool: STANDARD_POOLS.silver, draws: 1, xp: 180, dupShards: 5 },
  gold: { pool: STANDARD_POOLS.gold, draws: 1, xp: 300, dupShards: 8 },
  legendary: { pool: STANDARD_POOLS.legendary, draws: 2, xp: 500, dupShards: 12 }
};
const NORMANDY_RULES = {
  newCardXp: { base: 250, spread: 150 },
  duplicateXp: { base: 400, spread: 200 },
  duplicateShards: 15
};
const CHEST_ALIASES = { chest_dday: 'normandy' };
const CHEST_TYPES = [...Object.keys(CHEST_RULES), 'normandy', ...Object.keys(CHEST_ALIASES)];

const BP_XP_PER_LEVEL = 1000;
const BP_MAX_LEVEL = 30;

// Season 4 Battle Pass (boost2x removed!). Each track is an ordered list:
// the reward at index 0 is level 1, index 1 is level 2, and so on.
const bpReward = {
  bars: (n) => ['bars', n],
  xp: (n) => ['xp', n],
  pack: (name) => ['pack', name],
  card: (id) => ['card', id],
  s4: (item) => ['s4', item]
};
const { bars, xp: xpReward, pack, card, s4 } = bpReward;

const BP_FREE_REWARDS = [
  bars(15), pack('bronze'), s4('vkey'), xpReward(400), s4('av_dday'),
  pack('silver'), s4('vkey'), card('graziani'), bars(25), s4('chest_dday'),
  xpReward(600), pack('silver'), bars(30), s4('vkey'), s4('sk_inf_dday'),
  xpReward(750), pack('gold'), card('ramsey_normandy'), bars(35), s4('chest_dday'),
  pack('gold'), xpReward(900), bars(40), s4('vkey'), s4('sk_tank_dday'),
  bars(45), pack('gold'), bars(50), s4('chest_dday'), card('montgomery_normandy')
];

const BP_PREM_REWARDS = [
  pack('gold'), bars(30), s4('vkey'), s4('vkey'), s4('chest_dday'),
  bars(40), s4('sk_inf_dday'), pack('gold'), bars(45), card('bradley_normandy'),
  s4('vkey'), s4('bg_dday'), pack('gold'), pack('gold'), s4('sk_tank_dday'),
  bars(55), s4('chest_dday'), pack('legendary'), s4('vkey'), s4('sk_plane_dday'),
  bars(60), s4('fr_dday'), pack('legendary'), s4('chest_dday'), card('rommel_normandy'),
  bars(75), s4('sk_ship_dday'), pack('legendary'), s4('chest_dday'), card('eisenhower_normandy')
];

/** Turns an ordered reward list into the `{ level: reward }` lookup used by claims. */
function toLevelTable(rewards) {
  if (rewards.length !== BP_MAX_LEVEL) {
    throw new Error(`Battle pass track must define ${BP_MAX_LEVEL} levels, got ${rewards.length}`);
  }
  return Object.fromEntries(rewards.map((entry, i) => [i + 1, entry]));
}

const BP_FREE = toLevelTable(BP_FREE_REWARDS);
const BP_PREM = toLevelTable(BP_PREM_REWARDS);

const DAILY_CYCLE = [
  { day: 1, type: 'bars', amount: 5, label: '۵ شمش طلا' },
  { day: 2, type: 'bars', amount: 10, label: '۱۰ شمش طلا' },
  { day: 3, type: 'pack', pack: 'bronze', label: 'صندوق برنزی' },
  { day: 4, type: 'bars', amount: 15, label: '۱۵ شمش طلا' },
  { day: 5, type: 'bars', amount: 25, label: '۲۵ شمش طلا' },
  { day: 6, type: 'bars', amount: 35, label: '۳۵ شمش طلا' },
  { day: 7, type: 'bars', amount: 50, label: '۵۰ شمش طلا' }
];

const MISSION_POOL = {
  provinces: { g: [3, 6, 12], maxDelta: 120 },
  kills: { g: [8, 18, 35], maxDelta: 400 },
  ships: { g: [1, 3, 6], maxDelta: 60 },
  days: { g: [5, 10, 20], maxDelta: 200 },
  builds: { g: [2, 4, 8], maxDelta: 80 },
  trades: { g: [1, 3, 5], maxDelta: 50 },
  caps: { g: [1, 2, 3], maxDelta: 30 },
  cities: { g: [1, 2, 4], maxDelta: 40 },
  armor: { g: [3, 8, 15], maxDelta: 150 },
  air: { g: [2, 5, 10], maxDelta: 120 },
  wins: { g: [1, 1, 2], maxDelta: 1 },
  games: { g: [1, 2, 3], maxDelta: 1 },
  techs: { g: [1, 2, 4], maxDelta: 30 },
  units: { g: [5, 10, 20], maxDelta: 200 }
};
const MISSION_REWARDS = [400, 700, 1100, 1500];

const SHOP_CATALOG = {
  pack_bronze: { id: 'pack_bronze', priceBars: 40, type: 'pack', pack: 'bronze', label: 'صندوق برنزی' },
  pack_silver: { id: 'pack_silver', priceBars: 90, type: 'pack', pack: 'silver', label: 'صندوق نقره‌ای' },
  pack_gold: { id: 'pack_gold', priceBars: 180, type: 'pack', pack: 'gold', label: 'صندوق طلایی' },
  pack_legendary: { id: 'pack_legendary', priceBars: 360, type: 'pack', pack: 'legendary', label: 'صندوق افسانه‌ای' },
  chest_dday: { id: 'chest_dday', priceBars: 240, type: 'pack', pack: 'normandy', label: 'صندوق ویژه نرماندی' },
  vkey_1: { id: 'vkey_1', priceBars: 60, type: 'vkey', amount: 1, label: '۱ کلید صندوق' },
  vkey_5: { id: 'vkey_5', priceBars: 260, type: 'vkey', amount: 5, label: '۵ کلید صندوق' },
  bp_prem_s4: { id: 'bp_prem_s4', priceBars: 450, type: 'bp_prem', season: 4, label: 'بتل‌پس طلایی فصل ۴ نرماندی' },
  id_card: { id: 'id_card', priceBars: 50, type: 'id_card', amount: 1, label: 'مجوز تغییر نام فرمانده' }
};

function tehranDayKey(ms = Date.now()) {
  // UTC+3:30 consistent daily rollover for Persian players
  const tehran = new Date(ms + 210 * 60 * 1000);
  const y = tehran.getUTCFullYear();
  const m = String(tehran.getUTCMonth() + 1).padStart(2, '0');
  const d = String(tehran.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function pickRandom(arr) {
  return arr[crypto.randomInt(0, arr.length)];
}

function randomBonus({ base, spread }) {
  return base + crypto.randomInt(0, spread + 1);
}

function drawNormandy(ownedSet) {
  const missing = NORMANDY_CARDS.filter((id) => !ownedSet.has(id));
  if (missing.length > 0) {
    return {
      drops: [{ type: 'card', id: pickRandom(missing), isNew: true, shards: 0 }],
      xp: randomBonus(NORMANDY_RULES.newCardXp)
    };
  }
  return {
    drops: [{ type: 'shards', id: pickRandom(NORMANDY_CARDS), isNew: false, shards: NORMANDY_RULES.duplicateShards }],
    xp: randomBonus(NORMANDY_RULES.duplicateXp)
  };
}

function drawStandard(rules, ownedSet) {
  const drops = [];
  for (let i = 0; i < rules.draws; i++) {
    const id = pickRandom(rules.pool);
    const isNew = !ownedSet.has(id);
    ownedSet.add(id);
    drops.push({ type: isNew ? 'card' : 'shards', id, isNew, shards: isNew ? 0 : rules.dupShards });
  }
  return { drops, xp: rules.xp };
}

function openChest(db, user, chestTypeRaw, ownedCardsRaw) {
  const requested = String(chestTypeRaw || 'bronze').toLowerCase();
  if (!CHEST_TYPES.includes(requested)) {
    return { ok: false, status: 400, error: 'نوع صندوق نامعتبر است.' };
  }

  const chestType = CHEST_ALIASES[requested] || requested;
  const ownedSet = new Set(Array.isArray(ownedCardsRaw) ? ownedCardsRaw.map(String) : []);
  const { drops, xp } = chestType === 'normandy'
    ? drawNormandy(ownedSet)
    : drawStandard(CHEST_RULES[chestType], ownedSet);

  // Strictly ZERO gold bar drops in chests!
  const result = { chestType, bars: 0, xp, drops, serverTime: Date.now() };

  db.stmts.bumpSnapshot.run(0, xp, 0, Date.now(), user.id);
  return { ok: true, result };
}

function claimBpReward(db, user, trackRaw, levelRaw, isPremiumUser) {
  const track = String(trackRaw || 'free').toLowerCase();
  const level = Math.floor(Number(levelRaw));
  if (track !== 'free' && track !== 'prem') {
    return { ok: false, status: 400, error: 'مسیر بتل‌پس نامعتبر است.' };
  }
  if (!Number.isFinite(level) || level < 1 || level > BP_MAX_LEVEL) {
    return { ok: false, status: 400, error: 'سطح بتل‌پس باید بین ۱ تا ۳۰ باشد.' };
  }
  if (track === 'prem' && !isPremiumUser) {
    const premBought = db.stmts.getClaim.get(user.id, 'shop', 'bp_prem_s4');
    if (!premBought) {
      return { ok: false, status: 403, error: 'برای دریافت ردیف طلایی باید بتل‌پس طلایی فصل ۴ را فعال کرده باشید.' };
    }
  }

  const table = track === 'prem' ? BP_PREM : BP_FREE;
  const entry = table[level];
  if (!entry) return { ok: false, status: 404, error: 'جایزهٔ این سطح یافت نشد.' };

  const claimKey = `s4:${track}:${level}`;
  const existing = db.stmts.getClaim.get(user.id, 'bp', claimKey);
  if (existing) {
    return { ok: false, status: 409, error: 'این جایزهٔ بتل‌پس قبلاً دریافت شده است.' };
  }

  const reward = { type: entry[0], value: entry[1], track, level, season: 4 };
  const now = Date.now();
  db.stmts.insertClaim.run(user.id, 'bp', claimKey, JSON.stringify(reward), now);

  // Sync anti-cheat snapshot allowances so subsequent client save stays cleanly in bounds!
  const barsDelta = reward.type === 'bars' ? Number(reward.value) : 0;
  const xpDelta = reward.type === 'xp' ? Number(reward.value) : 0;
  const vkeysDelta = reward.type === 's4' && reward.value === 'vkey' ? 1 : 0;
  if (barsDelta || xpDelta || vkeysDelta) {
    db.stmts.bumpSnapshot.run(barsDelta, xpDelta, vkeysDelta, now, user.id);
  }

  return { ok: true, claimKey, reward };
}

function claimDailyReward(db, user) {
  const now = Date.now();
  const dayKey = tehranDayKey(now);
  const existing = db.stmts.getClaim.get(user.id, 'daily', dayKey);
  if (existing) {
    return { ok: false, status: 409, error: 'جایزهٔ روزانهٔ امروز قبلاً دریافت شده است. فردا دوباره سر بزنید.' };
  }

  const priorClaims = db.stmts.listUserClaims.all(user.id, 'daily');
  const streakIndex = priorClaims.length % DAILY_CYCLE.length;
  const reward = Object.assign({ dayKey, streakDay: streakIndex + 1 }, DAILY_CYCLE[streakIndex]);

  db.stmts.insertClaim.run(user.id, 'daily', dayKey, JSON.stringify(reward), now);

  const barsDelta = reward.type === 'bars' ? Number(reward.amount || 0) : 0;
  const xpDelta = reward.type === 'xp' ? Number(reward.amount || 0) : 0;
  const vkeysDelta = reward.type === 'vkey' ? Number(reward.amount || 0) : 0;
  if (barsDelta || xpDelta || vkeysDelta) {
    db.stmts.bumpSnapshot.run(barsDelta, xpDelta, vkeysDelta, now, user.id);
  }

  return { ok: true, reward };
}

function buyShopItem(db, user, itemIdRaw) {
  const item = SHOP_CATALOG[String(itemIdRaw || '')];
  if (!item) {
    return { ok: false, status: 404, error: 'آیتم مورد نظر در فروشگاه موجود نیست.' };
  }

  const saveRow = db.stmts.getSave.get(user.id, 'local');
  const currentBars = saveRow ? Number(saveRow.bars_snapshot || 0) : 0;
  if (currentBars < item.priceBars) {
    return {
      ok: false,
      status: 402,
      error: `موجودی شمش طلا کافی نیست (نیاز به ${item.priceBars} شمش، موجودی ثبت‌شده: ${currentBars}).`
    };
  }

  const now = Date.now();
  if (item.type === 'bp_prem') {
    const already = db.stmts.getClaim.get(user.id, 'shop', item.id);
    if (already) {
      return { ok: false, status: 409, error: 'بتل‌پس طلایی این فصل قبلاً خریداری شده است.' };
    }
    db.stmts.insertClaim.run(user.id, 'shop', item.id, JSON.stringify(item), now);
  }

  const vkeysDelta = item.type === 'vkey' ? Number(item.amount || 0) : 0;
  db.stmts.bumpSnapshot.run(-item.priceBars, 0, vkeysDelta, now, user.id);

  return {
    ok: true,
    item,
    newBarsEstimate: Math.max(0, currentBars - item.priceBars)
  };
}

function getEventsConfig() {
  const now = Date.now();
  return {
    serverTime: now,
    dayKey: tehranDayKey(now),
    season: {
      id: 4,
      code: 's4_normandy',
      title: 'عملیات نرماندی (D-Day)',
      maxLevel: 30,
      endsAt: now + 26 * 24 * 60 * 60 * 1000
    },
    activeEvents: [
      {
        id: 'ev_normandy_landing',
        title: 'نبرد ویژه نرماندی · پایگاه غنیمت',
        active: true,
        xpMultiplier: 1.5,
        featuredChest: 'chest_dday',
        featuredCards: NORMANDY_CARDS
      }
    ],
    shopCatalog: Object.values(SHOP_CATALOG)
  };
}

function generateServerMissions(dayKey) {
  let seed = 7;
  for (const ch of dayKey) seed = (seed * 31 + ch.charCodeAt(0)) % 2147483647;
  const rnd = () => { seed = (seed * 16807 + 11) % 2147483647; return seed / 2147483647; };
  const parts = dayKey.split('-').map(Number);
  const di = Math.round((Date.UTC(parts[0], (parts[1] || 1) - 1, parts[2] || 1) - Date.UTC(2024, 0, 1)) / 86400000);
  const GA = ['provinces', 'kills', 'ships', 'days', 'builds', 'trades', 'caps'];
  const GB = ['cities', 'armor', 'air', 'wins', 'games', 'techs', 'units'];
  const kinds = (di % 2 ? GB : GA).slice();
  for (let i = kinds.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [kinds[i], kinds[j]] = [kinds[j], kinds[i]];
  }
  return kinds.slice(0, 4).map((k, i) => {
    const lv = [0, 1, 1, 2][i] || 0;
    const goal = (MISSION_POOL[k] && MISSION_POOL[k].g[lv]) || 1;
    return { id: `${dayKey}:${i}`, k, goal, xp: MISSION_REWARDS[i] || 400, v: 0, got: false };
  });
}

function getBpState(db, user) {
  const key = `bp_state:${user.id}`;
  const row = db.stmts.getKv.get(key);
  let st = { level: 1, xp: 0, totalXp: 0, premium: false };
  if (row && row.data_json) {
    try { st = Object.assign(st, JSON.parse(row.data_json)); } catch (_) {}
  }
  const premClaim = db.stmts.getClaim.get(user.id, 'shop', 'bp_prem_s4');
  if (premClaim) st.premium = true;
  const claims = db.stmts.listUserClaims.all(user.id, 'bp');
  const claimed = {};
  for (const c of claims) claimed[c.claim_key] = true;
  return {
    season: 4,
    level: Math.max(1, Math.min(BP_MAX_LEVEL, Number(st.level) || 1)),
    xp: Math.max(0, Number(st.xp) || 0),
    totalXp: Math.max(0, Number(st.totalXp) || 0),
    xpPerLevel: BP_XP_PER_LEVEL,
    maxLevel: BP_MAX_LEVEL,
    premium: !!st.premium,
    claimed
  };
}

function addBpXp(db, user, deltaRaw, source) {
  const delta = Math.max(0, Math.min(5000, Math.floor(Number(deltaRaw) || 0)));
  if (delta <= 0) return { ok: true, added: 0, state: getBpState(db, user) };
  const st = getBpState(db, user);
  let level = st.level;
  let xp = st.xp + delta;
  let totalXp = st.totalXp + delta;
  let levelsGained = 0;
  while (xp >= BP_XP_PER_LEVEL && level < BP_MAX_LEVEL) {
    xp -= BP_XP_PER_LEVEL;
    level++;
    levelsGained++;
  }
  if (level >= BP_MAX_LEVEL) xp = Math.min(xp, BP_XP_PER_LEVEL);
  const now = Date.now();
  db.stmts.upsertKv.run(
    `bp_state:${user.id}`,
    JSON.stringify({ level, xp, totalXp, premium: st.premium, lastSource: String(source || 'match').slice(0, 32) }),
    user.id,
    now
  );
  return {
    ok: true,
    added: delta,
    levelsGained,
    state: getBpState(db, user)
  };
}

function getDailyMissionsState(db, user) {
  const dayKey = tehranDayKey(Date.now());
  const kvKey = `missions:${user.id}:${dayKey}`;
  const row = db.stmts.getKv.get(kvKey);
  let list = null;
  if (row && row.data_json) {
    try {
      const parsed = JSON.parse(row.data_json);
      if (Array.isArray(parsed) && parsed.length === 4) list = parsed;
    } catch (_) {}
  }
  if (!list) {
    list = generateServerMissions(dayKey);
    db.stmts.upsertKv.run(kvKey, JSON.stringify(list), user.id, Date.now());
  }
  // Sync claimed status from authoritative economy_claims
  for (const m of list) {
    const cl = db.stmts.getClaim.get(user.id, 'mission', m.id);
    if (cl) m.got = true;
  }
  return { dayKey, list };
}

function commitDailyMissions(db, user, payload) {
  const body = payload && typeof payload === 'object' ? payload : {};
  // HARD RULE: Daily missions NEVER progress or complete unless the full match finished cleanly!
  if (body.completed !== true || body.quit === true) {
    return {
      ok: false,
      status: 400,
      error: 'مأموریت‌های روزانه فقط پس از پایان کامل نبرد ثبت و تکمیل می‌شوند.'
    };
  }
  const deltas = body.deltas && typeof body.deltas === 'object' ? body.deltas : {};
  const state = getDailyMissionsState(db, user);
  const completedNow = [];

  for (const m of state.list) {
    const spec = MISSION_POOL[m.k];
    if (!spec) continue;
    const rawVal = Number(deltas[m.k] || 0);
    if (!Number.isFinite(rawVal) || rawVal <= 0) continue;
    const addVal = Math.min(spec.maxDelta, Math.floor(rawVal));
    if (addVal <= 0) continue;
    const before = Number(m.v || 0);
    m.v = Math.min(m.goal, before + addVal);
    if (before < m.goal && m.v >= m.goal) {
      completedNow.push(m.id);
    }
  }

  const now = Date.now();
  db.stmts.upsertKv.run(`missions:${user.id}:${state.dayKey}`, JSON.stringify(state.list), user.id, now);
  return {
    ok: true,
    dayKey: state.dayKey,
    completedNow,
    list: state.list
  };
}

function claimDailyMission(db, user, missionIdRaw) {
  const missionId = String(missionIdRaw || '').trim();
  const state = getDailyMissionsState(db, user);
  const m = state.list.find((x) => x.id === missionId);
  if (!m) {
    return { ok: false, status: 404, error: 'مأموریت روزانه مورد نظر یافت نشد.' };
  }
  if (Number(m.v || 0) < Number(m.goal || 1)) {
    return { ok: false, status: 400, error: 'این مأموریت هنوز تکمیل نشده است. ابتدا یک نبرد را تا پایان کامل انجام دهید.' };
  }
  const existing = db.stmts.getClaim.get(user.id, 'mission', m.id);
  if (existing || m.got) {
    return { ok: false, status: 409, error: 'جایزهٔ این مأموریت قبلاً دریافت شده است.' };
  }

  const now = Date.now();
  const xpAward = Number(m.xp || 400);
  db.stmts.insertClaim.run(user.id, 'mission', m.id, JSON.stringify({ id: m.id, k: m.k, xp: xpAward }), now);
  m.got = true;
  db.stmts.upsertKv.run(`missions:${user.id}:${state.dayKey}`, JSON.stringify(state.list), user.id, now);
  db.stmts.bumpSnapshot.run(0, xpAward, 0, now, user.id);
  const bpRes = addBpXp(db, user, xpAward, 'daily_mission');

  return {
    ok: true,
    missionId: m.id,
    xpAwarded: xpAward,
    bp: bpRes.state,
    list: state.list
  };
}

module.exports = {
  BP_FREE,
  BP_PREM,
  DAILY_CYCLE,
  NORMANDY_CARDS,
  SHOP_CATALOG,
  tehranDayKey,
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
};

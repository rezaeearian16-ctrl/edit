'use strict';

const crypto = require('node:crypto');

const MAX_BARS_DELTA = 300;
const MAX_XP_DELTA = 8000;
const MAX_VKEYS_DELTA = 8;
const MAX_BP_LEVEL = 30;
const AUTO_BAN_TRUST_THRESHOLD = 20;

function extractSaveMetrics(bundle) {
  let bars = 0;
  let xp = 0;
  let vkeys = 0;
  let bpLv = 1;
  let bpXp = 0;
  let invalid = null;

  if (!bundle || typeof bundle !== 'object') {
    return { bars, xp, vkeys, bpLv, bpXp, invalid: null };
  }

  const hubRaw = bundle['commandHub.v3'] || bundle['commandHub.v1'];
  if (typeof hubRaw === 'string' && hubRaw.trim()) {
    try {
      const hub = JSON.parse(hubRaw);
      const pl = hub && hub.player ? hub.player : {};
      bars = Number(pl.bars || 0);
      xp = Number(pl.xp || 0);
      vkeys = Number(pl.vkeys || 0);
      if (hub && hub.bp) {
        bpLv = Number(hub.bp.lv || 1);
        bpXp = Number(hub.bp.xp || 0);
      }
      if (!Number.isFinite(bars) || bars < 0 || bars > 5_000_000) invalid = 'INVALID_BARS';
      else if (!Number.isFinite(xp) || xp < 0 || xp > 50_000_000) invalid = 'INVALID_XP';
      else if (!Number.isFinite(vkeys) || vkeys < 0 || vkeys > 10_000) invalid = 'INVALID_VKEYS';
      else if (!Number.isFinite(bpLv) || bpLv < 0 || bpLv > MAX_BP_LEVEL + 1) invalid = 'INVALID_BP_LEVEL';
    } catch (_) {
      invalid = 'CORRUPT_HUB_JSON';
    }
  } else if (typeof bundle['setad-jang-profile'] === 'string') {
    try {
      const prof = JSON.parse(bundle['setad-jang-profile']);
      xp = Number(prof && prof.xp ? prof.xp : 0);
      if (!Number.isFinite(xp) || xp < 0) invalid = 'INVALID_PROFILE_XP';
    } catch (_) {
      invalid = 'CORRUPT_PROFILE_JSON';
    }
  }

  return {
    bars: Math.floor(bars || 0),
    xp: Math.floor(xp || 0),
    vkeys: Math.floor(vkeys || 0),
    bpLv: Math.floor(bpLv || 1),
    bpXp: Math.floor(bpXp || 0),
    invalid
  };
}

function recordViolation(db, user, ip, severity, code, details, trustPenalty = 25) {
  const now = Date.now();
  db.stmts.insertAudit.run(
    user ? user.id : null,
    ip || 'unknown',
    severity,
    code,
    JSON.stringify(details || {}),
    now
  );

  if (user) {
    const nextTrust = Math.max(0, Number(user.trust_score ?? 100) - trustPenalty);
    db.stmts.updateTrustScore.run(nextTrust, user.id);
    if (nextTrust <= AUTO_BAN_TRUST_THRESHOLD && !user.is_banned) {
      db.stmts.setBanStatus.run(1, `مسدودسازی خودکار ضدتقلب (${code})`, user.id);
      db.stmts.revokeUserSessions.run(user.id);
      db.stmts.insertAudit.run(
        user.id,
        ip || 'unknown',
        'critical',
        'AUTO_BAN',
        JSON.stringify({ trustScore: nextTrust, trigger: code }),
        now
      );
    }
  }
}

function inspectSaveUpdate(db, user, prevRow, incomingBundle, ip) {
  const metrics = extractSaveMetrics(incomingBundle);

  if (metrics.invalid) {
    recordViolation(db, user, ip, 'high', metrics.invalid, { metrics }, 30);
    return {
      ok: false,
      code: metrics.invalid,
      error: 'تغییر غیرمجاز در مقادیر ذخیره شناسایی شد.',
      restore: prevRow ? JSON.parse(prevRow.data_json) : null
    };
  }

  if (prevRow) {
    const deltaBars = metrics.bars - Number(prevRow.bars_snapshot || 0);
    const deltaXp = metrics.xp - Number(prevRow.xp_snapshot || 0);
    const deltaVkeys = metrics.vkeys - Number(prevRow.vkeys_snapshot || 0);

    if (deltaBars > MAX_BARS_DELTA) {
      recordViolation(db, user, ip, 'high', 'BARS_TAMPER', {
        prevBars: prevRow.bars_snapshot,
        nextBars: metrics.bars,
        deltaBars
      }, 35);
      return {
        ok: false,
        code: 'BARS_TAMPER',
        error: 'تغییر غیرمجاز در موجودی شمش طلا شناسایی شد. ذخیرهٔ سالم بازیابی می‌شود.',
        restore: JSON.parse(prevRow.data_json)
      };
    }

    if (deltaXp > MAX_XP_DELTA) {
      recordViolation(db, user, ip, 'high', 'XP_TAMPER', {
        prevXp: prevRow.xp_snapshot,
        nextXp: metrics.xp,
        deltaXp
      }, 25);
      return {
        ok: false,
        code: 'XP_TAMPER',
        error: 'تغییر غیرمجاز در تجربهٔ فرمانده شناسایی شد.',
        restore: JSON.parse(prevRow.data_json)
      };
    }

    if (deltaVkeys > MAX_VKEYS_DELTA) {
      recordViolation(db, user, ip, 'high', 'VKEY_TAMPER', {
        prevVkeys: prevRow.vkeys_snapshot,
        nextVkeys: metrics.vkeys,
        deltaVkeys
      }, 25);
      return {
        ok: false,
        code: 'VKEY_TAMPER',
        error: 'تغییر غیرمجاز در کلیدهای صندوق شناسایی شد.',
        restore: JSON.parse(prevRow.data_json)
      };
    }
  } else {
    // First-ever save sanity cap (brand new players cannot start with 999,999 forged bars)
    if (metrics.bars > 10000 || metrics.xp > 500000) {
      recordViolation(db, user, ip, 'high', 'INITIAL_SAVE_TAMPER', { metrics }, 30);
      return {
        ok: false,
        code: 'INITIAL_SAVE_TAMPER',
        error: 'مقادیر اولیهٔ ذخیره غیرمجاز است.',
        restore: null
      };
    }
  }

  return { ok: true, metrics };
}

function signMatchToken(matchId, userId, seed, secret) {
  return crypto
    .createHmac('sha256', secret)
    .update(`${matchId}:${userId}:${seed}`)
    .digest('hex');
}

function validateMatchFinish(db, user, matchRow, body, secret, ip, opts = {}) {
  const minWinSec = opts.minWinSec !== undefined ? opts.minWinSec : 20;

  if (!matchRow || matchRow.user_id !== user.id) {
    return { ok: false, status: 404, error: 'نبرد مورد نظر یافت نشد.' };
  }
  if (matchRow.status !== 'active') {
    recordViolation(db, user, ip, 'medium', 'MATCH_REPLAY', { matchId: matchRow.match_id }, 15);
    return { ok: false, status: 409, error: 'نتیجهٔ این نبرد قبلاً ثبت شده است.' };
  }

  const expectedSig = signMatchToken(matchRow.match_id, user.id, matchRow.seed, secret);
  if (!body.token || String(body.token) !== expectedSig) {
    recordViolation(db, user, ip, 'high', 'MATCH_BAD_TOKEN', { matchId: matchRow.match_id }, 30);
    return { ok: false, status: 403, error: 'توکن اعتبارسنجی نبرد نامعتبر است.' };
  }

  const result = String(body.result || '').toLowerCase();
  if (!['win', 'loss', 'draw'].includes(result)) {
    return { ok: false, status: 400, error: 'نتیجهٔ نبرد نامعتبر است.' };
  }

  const realElapsedSec = Math.max(0, Math.floor((Date.now() - Number(matchRow.started_at)) / 1000));
  const claimedSec = Math.max(0, Math.floor(Number(body.durationSec || realElapsedSec)));

  if (result === 'win' && realElapsedSec < minWinSec) {
    recordViolation(db, user, ip, 'high', 'MATCH_SPEEDHACK', {
      matchId: matchRow.match_id,
      realElapsedSec,
      claimedSec,
      minWinSec
    }, 30);
    return { ok: false, status: 422, error: 'مدت زمان پیروزی غیرطبیعی تشخیص داده شد.' };
  }

  if (claimedSec > realElapsedSec + 45) {
    recordViolation(db, user, ip, 'medium', 'MATCH_CLOCK_SKEW', {
      matchId: matchRow.match_id,
      realElapsedSec,
      claimedSec
    }, 15);
  }

  const clampedScore = Math.max(0, Math.min(50000, Math.floor(Number(body.score || 0))));
  const xpAwarded = result === 'win' ? Math.min(900, 320 + Math.floor(clampedScore / 40)) : (result === 'draw' ? 180 : 110);
  const barsAwarded = result === 'win' ? 15 : (result === 'draw' ? 6 : 3);
  const rankDelta = result === 'win' ? 28 : (result === 'draw' ? 4 : -14);

  return {
    ok: true,
    result,
    durationSec: realElapsedSec,
    score: clampedScore,
    xpAwarded,
    barsAwarded,
    rankDelta
  };
}

module.exports = {
  extractSaveMetrics,
  recordViolation,
  inspectSaveUpdate,
  signMatchToken,
  validateMatchFinish
};

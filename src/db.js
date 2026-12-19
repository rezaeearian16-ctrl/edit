'use strict';

const { DatabaseSync } = require('node:sqlite');

function createDatabase(dbPath) {
  const db = new DatabaseSync(dbPath);

  // High-concurrency WAL settings for production SQLite
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA synchronous = NORMAL;
    PRAGMA foreign_keys = ON;
    PRAGMA busy_timeout = 5000;
    PRAGMA temp_store = MEMORY;
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      name_key TEXT NOT NULL UNIQUE,
      email TEXT UNIQUE,
      phone TEXT UNIQUE,
      pass_hash TEXT,
      pass_salt TEXT,
      google_sub TEXT UNIQUE,
      is_guest INTEGER NOT NULL DEFAULT 0,
      is_banned INTEGER NOT NULL DEFAULT 0,
      ban_reason TEXT,
      trust_score INTEGER NOT NULL DEFAULT 100,
      created_at INTEGER NOT NULL,
      last_login_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      expires_at INTEGER NOT NULL,
      created_at INTEGER NOT NULL,
      revoked INTEGER NOT NULL DEFAULT 0,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS otp_codes (
      phone TEXT PRIMARY KEY,
      code_hash TEXT NOT NULL,
      expires_at INTEGER NOT NULL,
      attempts INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS saves (
      user_id INTEGER NOT NULL,
      slot TEXT NOT NULL,
      data_json TEXT NOT NULL,
      bars_snapshot INTEGER NOT NULL DEFAULT 0,
      xp_snapshot INTEGER NOT NULL DEFAULT 0,
      vkeys_snapshot INTEGER NOT NULL DEFAULT 0,
      version INTEGER NOT NULL DEFAULT 1,
      updated_at INTEGER NOT NULL,
      PRIMARY KEY (user_id, slot),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS economy_claims (
      user_id INTEGER NOT NULL,
      claim_type TEXT NOT NULL,
      claim_key TEXT NOT NULL,
      reward_json TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      PRIMARY KEY (user_id, claim_type, claim_key),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS matches (
      match_id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      mode TEXT NOT NULL,
      country TEXT NOT NULL,
      seed INTEGER NOT NULL,
      sig TEXT NOT NULL,
      started_at INTEGER NOT NULL,
      finished_at INTEGER,
      result TEXT,
      duration_sec INTEGER,
      score INTEGER DEFAULT 0,
      xp_awarded INTEGER DEFAULT 0,
      bars_awarded INTEGER DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'active',
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS leaderboard (
      user_id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      wins INTEGER NOT NULL DEFAULT 0,
      losses INTEGER NOT NULL DEFAULT 0,
      matches_played INTEGER NOT NULL DEFAULT 0,
      xp INTEGER NOT NULL DEFAULT 0,
      rank_points INTEGER NOT NULL DEFAULT 1000,
      updated_at INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS kv_docs (
      path TEXT PRIMARY KEY,
      data_json TEXT NOT NULL,
      owner_id INTEGER,
      updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      ip TEXT,
      severity TEXT NOT NULL,
      code TEXT NOT NULL,
      details_json TEXT,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS telemetry (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      kind TEXT NOT NULL,
      payload_json TEXT,
      created_at INTEGER NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
    CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_logs(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_audit_user ON audit_logs(user_id);
    CREATE INDEX IF NOT EXISTS idx_leaderboard_rank ON leaderboard(rank_points DESC, wins DESC);
    CREATE INDEX IF NOT EXISTS idx_matches_user ON matches(user_id, started_at DESC);
  `);

  const stmts = {
    // Users
    getUserById: db.prepare('SELECT * FROM users WHERE id = ?'),
    getUserByEmail: db.prepare('SELECT * FROM users WHERE email = ?'),
    getUserByPhone: db.prepare('SELECT * FROM users WHERE phone = ?'),
    getUserByNameKey: db.prepare('SELECT * FROM users WHERE name_key = ?'),
    getUserByGoogleSub: db.prepare('SELECT * FROM users WHERE google_sub = ?'),
    insertUser: db.prepare(`
      INSERT INTO users (name, name_key, email, phone, pass_hash, pass_salt, google_sub, is_guest, created_at, last_login_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `),
    touchLogin: db.prepare('UPDATE users SET last_login_at = ? WHERE id = ?'),
    updateUserName: db.prepare('UPDATE users SET name = ?, name_key = ? WHERE id = ?'),
    updateTrustScore: db.prepare('UPDATE users SET trust_score = ? WHERE id = ?'),
    setBanStatus: db.prepare('UPDATE users SET is_banned = ?, ban_reason = ? WHERE id = ?'),
    listUsers: db.prepare('SELECT id, name, email, phone, is_guest, is_banned, ban_reason, trust_score, created_at, last_login_at FROM users ORDER BY id DESC LIMIT ? OFFSET ?'),
    countUsers: db.prepare('SELECT COUNT(*) AS total, SUM(is_guest) AS guests, SUM(is_banned) AS banned FROM users'),

    // Sessions
    insertSession: db.prepare('INSERT OR REPLACE INTO sessions (token_hash, user_id, expires_at, created_at, revoked) VALUES (?, ?, ?, ?, 0)'),
    getSession: db.prepare('SELECT * FROM sessions WHERE token_hash = ? AND revoked = 0 AND expires_at > ?'),
    revokeSession: db.prepare('UPDATE sessions SET revoked = 1 WHERE token_hash = ?'),
    revokeUserSessions: db.prepare('UPDATE sessions SET revoked = 1 WHERE user_id = ?'),

    // OTP
    upsertOtp: db.prepare('INSERT OR REPLACE INTO otp_codes (phone, code_hash, expires_at, attempts, created_at) VALUES (?, ?, ?, 0, ?)'),
    getOtp: db.prepare('SELECT * FROM otp_codes WHERE phone = ?'),
    incOtpAttempts: db.prepare('UPDATE otp_codes SET attempts = attempts + 1 WHERE phone = ?'),
    delOtp: db.prepare('DELETE FROM otp_codes WHERE phone = ?'),

    // Saves
    getSave: db.prepare('SELECT * FROM saves WHERE user_id = ? AND slot = ?'),
    upsertSave: db.prepare(`
      INSERT INTO saves (user_id, slot, data_json, bars_snapshot, xp_snapshot, vkeys_snapshot, version, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, 1, ?)
      ON CONFLICT(user_id, slot) DO UPDATE SET
        data_json = excluded.data_json,
        bars_snapshot = excluded.bars_snapshot,
        xp_snapshot = excluded.xp_snapshot,
        vkeys_snapshot = excluded.vkeys_snapshot,
        version = saves.version + 1,
        updated_at = excluded.updated_at
    `),
    bumpSnapshot: db.prepare(`
      UPDATE saves
      SET bars_snapshot = bars_snapshot + ?, xp_snapshot = xp_snapshot + ?, vkeys_snapshot = vkeys_snapshot + ?, updated_at = ?
      WHERE user_id = ? AND slot = 'local'
    `),

    // Claims
    getClaim: db.prepare('SELECT * FROM economy_claims WHERE user_id = ? AND claim_type = ? AND claim_key = ?'),
    listUserClaims: db.prepare('SELECT claim_type, claim_key, reward_json, created_at FROM economy_claims WHERE user_id = ? AND claim_type = ?'),
    insertClaim: db.prepare('INSERT INTO economy_claims (user_id, claim_type, claim_key, reward_json, created_at) VALUES (?, ?, ?, ?, ?)'),

    // Matches
    insertMatch: db.prepare(`
      INSERT INTO matches (match_id, user_id, mode, country, seed, sig, started_at, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'active')
    `),
    getMatch: db.prepare('SELECT * FROM matches WHERE match_id = ?'),
    finishMatch: db.prepare(`
      UPDATE matches
      SET finished_at = ?, result = ?, duration_sec = ?, score = ?, xp_awarded = ?, bars_awarded = ?, status = 'finished'
      WHERE match_id = ? AND status = 'active'
    `),
    countMatches: db.prepare("SELECT COUNT(*) AS total, SUM(CASE WHEN status = 'finished' THEN 1 ELSE 0 END) AS finished FROM matches"),

    // Leaderboard
    upsertLeaderboard: db.prepare(`
      INSERT INTO leaderboard (user_id, name, wins, losses, matches_played, xp, rank_points, updated_at)
      VALUES (?, ?, ?, ?, 1, ?, ?, ?)
      ON CONFLICT(user_id) DO UPDATE SET
        name = excluded.name,
        wins = leaderboard.wins + excluded.wins,
        losses = leaderboard.losses + excluded.losses,
        matches_played = leaderboard.matches_played + 1,
        xp = leaderboard.xp + excluded.xp,
        rank_points = MAX(0, leaderboard.rank_points + excluded.rank_points - 1000),
        updated_at = excluded.updated_at
    `),
    updateLeaderboardName: db.prepare('UPDATE leaderboard SET name = ? WHERE user_id = ?'),
    topLeaderboard: db.prepare('SELECT user_id, name, wins, losses, matches_played, xp, rank_points, updated_at FROM leaderboard ORDER BY rank_points DESC, wins DESC, xp DESC LIMIT ?'),

    // KV Docs (for WebSocket serverLayer)
    getKv: db.prepare('SELECT * FROM kv_docs WHERE path = ?'),
    upsertKv: db.prepare('INSERT OR REPLACE INTO kv_docs (path, data_json, owner_id, updated_at) VALUES (?, ?, ?, ?)'),
    delKv: db.prepare('DELETE FROM kv_docs WHERE path = ?'),
    listKvPrefix: db.prepare('SELECT path, data_json, updated_at FROM kv_docs WHERE path LIKE ? ORDER BY updated_at DESC LIMIT ?'),

    // Audit & Telemetry
    insertAudit: db.prepare('INSERT INTO audit_logs (user_id, ip, severity, code, details_json, created_at) VALUES (?, ?, ?, ?, ?, ?)'),
    listAudit: db.prepare('SELECT a.*, u.name AS user_name FROM audit_logs a LEFT JOIN users u ON u.id = a.user_id ORDER BY a.id DESC LIMIT ?'),
    countAuditHigh: db.prepare("SELECT COUNT(*) AS total FROM audit_logs WHERE severity IN ('high','critical')"),
    insertTelemetry: db.prepare('INSERT INTO telemetry (user_id, kind, payload_json, created_at) VALUES (?, ?, ?, ?)')
  };

  return {
    raw: db,
    stmts,
    close() {
      try { db.close(); } catch (_) {}
    }
  };
}

module.exports = { createDatabase };

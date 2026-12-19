'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

function loadDotEnv(envPath) {
  if (!fs.existsSync(envPath)) return {};
  const parsed = {};
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    parsed[key] = val;
  }
  return parsed;
}

function resolveSecret(rootDir, envSecret) {
  if (envSecret && envSecret.length >= 16) return envSecret;
  const dataDir = path.join(rootDir, 'data');
  fs.mkdirSync(dataDir, { recursive: true });
  const secretFile = path.join(dataDir, '.secret');
  if (fs.existsSync(secretFile)) {
    const existing = fs.readFileSync(secretFile, 'utf8').trim();
    if (existing.length >= 32) return existing;
  }
  const generated = crypto.randomBytes(48).toString('hex');
  fs.writeFileSync(secretFile, generated, { mode: 0o600 });
  return generated;
}

function loadConfig(overrides = {}) {
  const rootDir = overrides.rootDir || path.resolve(__dirname, '..');
  const dot = loadDotEnv(path.join(rootDir, '.env'));
  const env = Object.assign({}, dot, process.env, overrides);

  const dbPath = overrides.dbPath
    ? overrides.dbPath
    : path.resolve(rootDir, env.DB_PATH || './data/setad1939.sqlite');

  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }

  const allowedOriginsRaw = String(env.ALLOWED_ORIGINS || '*').trim();
  const allowedOrigins = allowedOriginsRaw === '*'
    ? '*'
    : allowedOriginsRaw.split(',').map((s) => s.trim()).filter(Boolean);

  return {
    rootDir,
    publicDir: overrides.publicDir || path.join(rootDir, 'public'),
    host: String(env.HOST || '0.0.0.0'),
    port: overrides.port !== undefined ? Number(overrides.port) : Number(env.PORT || 3000),
    nodeEnv: String(env.NODE_ENV || 'production'),
    jwtSecret: overrides.jwtSecret || resolveSecret(rootDir, env.JWT_SECRET),
    adminKey: String(overrides.adminKey || env.ADMIN_KEY || 'setad-admin-change-me-1939'),
    dbPath,
    allowedOrigins,
    allowDemoOtp: String(env.ALLOW_DEMO_OTP ?? 'true').toLowerCase() !== 'false',
    googleClientId: String(env.GOOGLE_CLIENT_ID || ''),
    rateLimitRpm: Math.max(20, Number(env.RATE_LIMIT_RPM || 180)),
    maxSaveBytes: Math.max(65536, Number(env.MAX_SAVE_BYTES || 2 * 1024 * 1024)),
    tokenTtlSec: 60 * 60 * 24 * 30, // 30 days
    version: '3.15.0'
  };
}

module.exports = { loadConfig };

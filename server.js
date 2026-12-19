'use strict';

const http = require('node:http');
const { loadConfig } = require('./src/config');
const { createDatabase } = require('./src/db');
const { RateLimiter } = require('./src/security');
const { attachWebSocketServer } = require('./src/ws');
const { createRouter } = require('./src/routes');

function createServer(overrides = {}) {
  const config = loadConfig(overrides);
  const db = createDatabase(config.dbPath);
  const limiter = new RateLimiter(config.rateLimitRpm);

  let wsServer = null;
  let router = null;

  const httpServer = http.createServer((req, res) => {
    router(req, res);
  });

  wsServer = attachWebSocketServer(httpServer, { db, config });
  router = createRouter({
    db,
    config,
    limiter,
    wsServer,
    testOpts: overrides.testOpts || {}
  });

  function listen(port = config.port, host = config.host) {
    return new Promise((resolve, reject) => {
      httpServer.once('error', reject);
      httpServer.listen(port, host, () => {
        httpServer.removeListener('error', reject);
        resolve(httpServer.address());
      });
    });
  }

  function close() {
    return new Promise((resolve) => {
      limiter.destroy();
      if (wsServer) wsServer.close();
      httpServer.close(() => {
        db.close();
        resolve();
      });
    });
  }

  return {
    config,
    db,
    httpServer,
    wsServer,
    listen,
    close
  };
}

if (require.main === module) {
  const srv = createServer();
  srv.listen().then((addr) => {
    const hostDisplay = addr.address === '0.0.0.0' ? 'localhost' : addr.address;
    console.log('==============================================================');
    console.log(`  Setad Jang 1939 Backend Server v${srv.config.version} (Node ${process.version})`);
    console.log(`  Game URL   : http://${hostDisplay}:${addr.port}/`);
    console.log(`  REST API   : http://${hostDisplay}:${addr.port}/api/health`);
    console.log(`  WebSocket  : ws://${hostDisplay}:${addr.port}/ws`);
    console.log(`  SQLite WAL : ${srv.config.dbPath}`);
    console.log('==============================================================');
  }).catch((err) => {
    console.error('[FATAL] Failed to start server:', err);
    process.exit(1);
  });

  const shutdown = (sig) => {
    console.log(`\n[SHUTDOWN] Received ${sig}, closing server gracefully...`);
    srv.close().then(() => process.exit(0));
  };
  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

module.exports = { createServer };

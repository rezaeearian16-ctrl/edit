'use strict';

const crypto = require('node:crypto');
const { verifyJwt, sha256Hex } = require('./security');
const { censorChat } = require('./profanity');

const WS_GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
const MAX_FRAME_BYTES = 256 * 1024; // 256 KB per WS frame

function encodeWsFrame(payloadBuf, opcode = 0x1) {
  const len = payloadBuf.length;
  let header;
  if (len < 126) {
    header = Buffer.allocUnsafe(2);
    header[0] = 0x80 | opcode;
    header[1] = len;
  } else if (len < 65536) {
    header = Buffer.allocUnsafe(4);
    header[0] = 0x80 | opcode;
    header[1] = 126;
    header.writeUInt16BE(len, 2);
  } else {
    header = Buffer.allocUnsafe(10);
    header[0] = 0x80 | opcode;
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(len), 2);
  }
  return Buffer.concat([header, payloadBuf]);
}

function sendJson(client, obj) {
  if (!client || client.closed || !client.socket || client.socket.destroyed) return;
  try {
    const buf = Buffer.from(JSON.stringify(obj), 'utf8');
    client.socket.write(encodeWsFrame(buf, 0x1));
  } catch (_) {}
}

function sanitizePayloadStrings(val, depth = 0) {
  if (depth > 4) return val;
  if (typeof val === 'string') {
    return censorChat(val).text;
  }
  if (Array.isArray(val)) {
    return val.slice(0, 50).map((item) => sanitizePayloadStrings(item, depth + 1));
  }
  if (val && typeof val === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(val)) {
      if (k === 'text' || k === 'msg' || k === 'message' || k === 'chat' || k === 'body') {
        out[k] = typeof v === 'string' ? censorChat(v).text : sanitizePayloadStrings(v, depth + 1);
      } else {
        out[k] = v;
      }
    }
    return out;
  }
  return val;
}

function attachWebSocketServer(httpServer, { db, config }) {
  const clients = new Set();
  const rooms = new Map(); // room -> Set<client>
  const watchers = new Map(); // path -> Set<client>
  let peerSeq = 1;

  function peerInfo(client) {
    return {
      peer: client.peerId,
      id: client.user ? client.user.id : null,
      name: client.user ? client.user.name : 'مهمان'
    };
  }

  function broadcastPeers(roomName) {
    const set = rooms.get(roomName);
    if (!set) return;
    const list = Array.from(set).map(peerInfo);
    for (const member of set) {
      sendJson(member, { ev: 'peers', room: roomName, peers: list });
    }
  }

  function notifyWatchers(docPath, data) {
    const set = watchers.get(docPath);
    if (!set) return;
    for (const w of set) {
      sendJson(w, { ev: 'doc', path: docPath, data });
    }
  }

  function cleanupClient(client) {
    if (client.closed) return;
    client.closed = true;
    clients.delete(client);

    for (const roomName of client.rooms) {
      const set = rooms.get(roomName);
      if (set) {
        set.delete(client);
        if (set.size === 0) rooms.delete(roomName);
        else broadcastPeers(roomName);
      }
    }
    client.rooms.clear();

    for (const wPath of client.watches) {
      const set = watchers.get(wPath);
      if (set) {
        set.delete(client);
        if (set.size === 0) watchers.delete(wPath);
      }
    }
    client.watches.clear();
  }

  function authenticateToken(token) {
    const decoded = verifyJwt(token, config.jwtSecret);
    if (!decoded || !decoded.sub) return null;
    const sess = db.stmts.getSession.get(sha256Hex(token), Date.now());
    if (!sess) return null;
    const user = db.stmts.getUserById.get(Number(decoded.sub));
    if (!user || user.is_banned) return null;
    return user;
  }

  function checkFlood(client) {
    const now = Date.now();
    if (now - client.msgWinStart > 10000) {
      client.msgWinStart = now;
      client.msgCount = 0;
    }
    client.msgCount++;
    return client.msgCount <= 45; // max 45 WS ops per 10 seconds
  }

  function handleMessage(client, rawStr) {
    if (!checkFlood(client)) {
      sendJson(client, { error: 'تعداد درخواست‌ها بیش از حد مجاز است. کمی صبر کنید.' });
      return;
    }

    let msg;
    try {
      msg = JSON.parse(rawStr);
    } catch (_) {
      return;
    }
    if (!msg || typeof msg !== 'object') return;

    const id = msg.id;
    const op = String(msg.op || '');
    const reply = (data) => { if (id !== undefined) sendJson(client, { id, data }); };
    const fail = (error) => { if (id !== undefined) sendJson(client, { id, error }); };

    if (op === 'ping') {
      return reply({ ok: true, serverTime: Date.now() });
    }

    if (op === 'auth') {
      const token = String(msg.token || '').trim();
      if (!token) {
        return reply({ ok: true, guest: true, peer: client.peerId });
      }
      const user = authenticateToken(token);
      if (!user) return fail('نشست نامعتبر یا مسدود شده است.');
      client.user = user;
      return reply({
        ok: true,
        peer: client.peerId,
        user: { id: user.id, name: user.name, guest: !!user.is_guest }
      });
    }

    if (op === 'get') {
      const p = String(msg.path || '').trim().slice(0, 160);
      if (!p) return fail('مسیر نامعتبر است.');
      const row = db.stmts.getKv.get(p);
      return reply(row ? JSON.parse(row.data_json) : null);
    }

    if (op === 'set' || op === 'update') {
      const p = String(msg.path || '').trim().slice(0, 160);
      if (!p || p.startsWith('admin/') || p.startsWith('system/')) {
        return fail('دسترسی به این مسیر مجاز نیست.');
      }
      let nextData = msg.data;
      if (op === 'update') {
        const existing = db.stmts.getKv.get(p);
        const base = existing ? JSON.parse(existing.data_json) : {};
        nextData = Object.assign({}, base && typeof base === 'object' ? base : {}, nextData && typeof nextData === 'object' ? nextData : {});
      }
      const sanitized = sanitizePayloadStrings(nextData);
      const serialized = JSON.stringify(sanitized);
      if (serialized.length > 65536) return fail('حجم داده بیش از حد مجاز است.');
      db.stmts.upsertKv.run(p, serialized, client.user ? client.user.id : null, Date.now());
      notifyWatchers(p, sanitized);
      return reply({ ok: true, data: sanitized });
    }

    if (op === 'del') {
      const p = String(msg.path || '').trim().slice(0, 160);
      if (!p || p.startsWith('admin/') || p.startsWith('system/')) return fail('مجاز نیست.');
      db.stmts.delKv.run(p);
      notifyWatchers(p, null);
      return reply({ ok: true });
    }

    if (op === 'list') {
      const prefix = String(msg.prefix || '').trim().slice(0, 120);
      const limit = Math.max(1, Math.min(100, Number(msg.limit || 50)));
      const rows = db.stmts.listKvPrefix.all(`${prefix}%`, limit);
      return reply(rows.map((r) => ({ path: r.path, data: JSON.parse(r.data_json), updatedAt: r.updated_at })));
    }

    if (op === 'watch') {
      const p = String(msg.path || '').trim().slice(0, 160);
      if (!p) return fail('مسیر نامعتبر است.');
      if (!watchers.has(p)) watchers.set(p, new Set());
      watchers.get(p).add(client);
      client.watches.add(p);
      const row = db.stmts.getKv.get(p);
      return reply(row ? JSON.parse(row.data_json) : null);
    }

    if (op === 'unwatch') {
      const p = String(msg.path || '').trim().slice(0, 160);
      const set = watchers.get(p);
      if (set) {
        set.delete(client);
        if (set.size === 0) watchers.delete(p);
      }
      client.watches.delete(p);
      return reply({ ok: true });
    }

    if (op === 'join') {
      const roomName = String(msg.room || '').trim().slice(0, 80);
      if (!roomName) return fail('نام اتاق نامعتبر است.');
      if (!rooms.has(roomName)) rooms.set(roomName, new Set());
      rooms.get(roomName).add(client);
      client.rooms.add(roomName);
      broadcastPeers(roomName);
      return reply({
        ok: true,
        room: roomName,
        peers: Array.from(rooms.get(roomName)).map(peerInfo)
      });
    }

    if (op === 'leave') {
      const roomName = String(msg.room || '').trim().slice(0, 80);
      const set = rooms.get(roomName);
      if (set) {
        set.delete(client);
        if (set.size === 0) rooms.delete(roomName);
        else broadcastPeers(roomName);
      }
      client.rooms.delete(roomName);
      return reply({ ok: true });
    }

    if (op === 'presence') {
      const roomName = String(msg.room || '').trim().slice(0, 80);
      const set = rooms.get(roomName);
      return reply(set ? Array.from(set).map(peerInfo) : []);
    }

    if (op === 'emit') {
      const roomName = String(msg.room || '').trim().slice(0, 80);
      const topic = String(msg.topic || 'msg').trim().slice(0, 48);
      const set = rooms.get(roomName);
      if (!set || !set.has(client)) {
        return fail('ابتدا وارد اتاق شوید.');
      }
      const cleanData = sanitizePayloadStrings(msg.data);
      const packet = {
        ev: 'msg',
        room: roomName,
        topic,
        data: cleanData,
        by: client.user ? client.user.name : 'مهمان',
        peer: client.peerId,
        ts: Date.now()
      };
      for (const member of set) {
        sendJson(member, packet);
      }
      return reply({ ok: true });
    }

    return fail(`دستور ناشناخته: ${op}`);
  }

  httpServer.on('upgrade', (req, socket) => {
    const urlPath = (req.url || '').split('?')[0];
    if (urlPath !== '/ws' && urlPath !== '/') {
      socket.write('HTTP/1.1 404 Not Found\r\n\r\n');
      socket.destroy();
      return;
    }

    const key = req.headers['sec-websocket-key'];
    const upgrade = String(req.headers.upgrade || '').toLowerCase();
    if (!key || upgrade !== 'websocket') {
      socket.write('HTTP/1.1 400 Bad Request\r\n\r\n');
      socket.destroy();
      return;
    }

    const accept = crypto.createHash('sha1').update(key + WS_GUID).digest('base64');
    socket.write(
      'HTTP/1.1 101 Switching Protocols\r\n' +
      'Upgrade: websocket\r\n' +
      'Connection: Upgrade\r\n' +
      `Sec-WebSocket-Accept: ${accept}\r\n\r\n`
    );

    const client = {
      socket,
      peerId: `p${peerSeq++}`,
      user: null,
      rooms: new Set(),
      watches: new Set(),
      buffer: Buffer.alloc(0),
      closed: false,
      msgWinStart: Date.now(),
      msgCount: 0,
      lastPong: Date.now()
    };

    // Optional token in query string (?token=...)
    try {
      const u = new URL(req.url, 'http://localhost');
      const qTok = u.searchParams.get('token');
      if (qTok) client.user = authenticateToken(qTok);
    } catch (_) {}

    clients.add(client);

    socket.on('data', (chunk) => {
      if (client.closed) return;
      client.buffer = Buffer.concat([client.buffer, chunk]);
      if (client.buffer.length > MAX_FRAME_BYTES * 2) {
        cleanupClient(client);
        socket.destroy();
        return;
      }

      while (client.buffer.length >= 2) {
        const b0 = client.buffer[0];
        const b1 = client.buffer[1];
        const opcode = b0 & 0x0f;
        const masked = (b1 & 0x80) !== 0;
        let payloadLen = b1 & 0x7f;
        let offset = 2;

        if (payloadLen === 126) {
          if (client.buffer.length < 4) break;
          payloadLen = client.buffer.readUInt16BE(2);
          offset = 4;
        } else if (payloadLen === 127) {
          if (client.buffer.length < 10) break;
          const bigLen = client.buffer.readBigUInt64BE(2);
          if (bigLen > BigInt(MAX_FRAME_BYTES)) {
            cleanupClient(client);
            socket.destroy();
            return;
          }
          payloadLen = Number(bigLen);
          offset = 10;
        }

        if (payloadLen > MAX_FRAME_BYTES) {
          cleanupClient(client);
          socket.destroy();
          return;
        }

        const totalLen = offset + (masked ? 4 : 0) + payloadLen;
        if (client.buffer.length < totalLen) break;

        let payload;
        if (masked) {
          const maskKey = client.buffer.subarray(offset, offset + 4);
          const raw = client.buffer.subarray(offset + 4, totalLen);
          payload = Buffer.allocUnsafe(payloadLen);
          for (let i = 0; i < payloadLen; i++) {
            payload[i] = raw[i] ^ maskKey[i & 3];
          }
        } else {
          payload = Buffer.from(client.buffer.subarray(offset, totalLen));
        }

        client.buffer = client.buffer.subarray(totalLen);

        if (opcode === 0x8) {
          // Close frame
          try { socket.write(encodeWsFrame(Buffer.alloc(0), 0x8)); } catch (_) {}
          cleanupClient(client);
          socket.end();
          return;
        } else if (opcode === 0x9) {
          // Ping -> Pong
          try { socket.write(encodeWsFrame(payload, 0xa)); } catch (_) {}
        } else if (opcode === 0xa) {
          client.lastPong = Date.now();
        } else if (opcode === 0x1) {
          handleMessage(client, payload.toString('utf8'));
        }
      }
    });

    socket.on('close', () => cleanupClient(client));
    socket.on('error', () => cleanupClient(client));
  });

  // Periodic WebSocket heartbeat
  const hb = setInterval(() => {
    const pingFrame = encodeWsFrame(Buffer.from('hb'), 0x9);
    for (const c of clients) {
      if (c.closed || c.socket.destroyed) {
        cleanupClient(c);
        continue;
      }
      try { c.socket.write(pingFrame); } catch (_) { cleanupClient(c); }
    }
  }, 30000);
  if (hb.unref) hb.unref();

  return {
    stats() {
      return {
        onlineConnections: clients.size,
        activeRooms: rooms.size,
        activeWatchers: watchers.size
      };
    },
    close() {
      clearInterval(hb);
      for (const c of Array.from(clients)) {
        try { c.socket.end(encodeWsFrame(Buffer.alloc(0), 0x8)); } catch (_) {}
        cleanupClient(c);
      }
    }
  };
}

module.exports = { attachWebSocketServer };

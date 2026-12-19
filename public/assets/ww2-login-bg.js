/* =========================================================================
   SETAD JANG 1939 — v357 Live Animated WW2 Pixel-Art Login Backgrounds
   4 iconic 16-bit animated WW2 pixel scenes rendered at crisp 320x180 scale
   (image-rendering: pixelated), inspired by RollerCoin's live pixel login.
   Auto-pauses when #auth is hidden for 0% in-game CPU overhead.
   ========================================================================= */
(function () {
  'use strict';

  var W = 320, H = 180;
  var SCENES = [
    { id: 'raid',     label: 'حمله شبانه ۱۹۴۰',    icon: '✈' },
    { id: 'warroom',  label: 'اتاق فرماندهی ستاد', icon: '📡' },
    { id: 'armada',   label: 'ناوگان اطلس ۱۹۴۲',   icon: '⚓' },
    { id: 'eastern',  label: 'جبهه شرقی برفی',     icon: '❄' }
  ];

  // Deterministic PRNG for pixel stars, buildings, snow, pines
  function mulberry32(seed) {
    return function () {
      var t = (seed += 0x6D2B79F5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function px(ctx, x, y, w, h, c) {
    ctx.fillStyle = c;
    ctx.fillRect(x | 0, y | 0, w | 0, h | 0);
  }

  // Pre-generated scene data
  var rnd = mulberry32(19390901);

  // Stars (shared across night scenes)
  var STARS = [];
  for (var i = 0; i < 72; i++) {
    STARS.push({
      x: (rnd() * W) | 0,
      y: (rnd() * 98) | 0,
      p: rnd() * 6.28,
      s: 0.7 + rnd() * 1.8,
      c: rnd() > 0.75 ? '#8be8ff' : (rnd() > 0.5 ? '#ffe7a3' : '#d7e2ff')
    });
  }

  // City skyline for Scene 0 (Night Air Raid)
  var BUILDINGS = [];
  var bx = 0;
  while (bx < W) {
    var bw = 10 + ((rnd() * 16) | 0);
    var bh = 22 + ((rnd() * 44) | 0);
    var roofType = (rnd() * 4) | 0; // 0 flat, 1 spire, 2 dome, 3 factory sawtooth
    var wins = [];
    for (var wy = H - bh + 5; wy < H - 8; wy += 5) {
      for (var wx = bx + 2; wx < bx + bw - 3; wx += 4) {
        if (rnd() > 0.45) {
          wins.push({ x: wx, y: wy, lit: rnd() > 0.35, warm: rnd() > 0.3, blink: rnd() * 12 });
        }
      }
    }
    BUILDINGS.push({ x: bx, w: bw, h: bh, roof: roofType, wins: wins, col: rnd() > 0.5 ? '#10152b' : '#161c38' });
    bx += bw - 1;
  }

  // Clouds
  var CLOUDS = [];
  for (var ci = 0; ci < 9; ci++) {
    CLOUDS.push({
      x: rnd() * W,
      y: 14 + ((rnd() * 54) | 0),
      w: 28 + ((rnd() * 36) | 0),
      h: 7 + ((rnd() * 7) | 0),
      sp: 2.2 + rnd() * 4.5
    });
  }

  // Bombers for Scene 0
  var BOMBERS = [
    { x: 40,  y: 42, sp: 11, sz: 1 },
    { x: 115, y: 31, sp: 12, sz: 1 },
    { x: 185, y: 50, sp: 10, sz: 1 },
    { x: 255, y: 36, sp: 13, sz: 0 }
  ];

  // Flak bursts
  var FLAKS = [];
  for (var fi = 0; fi < 7; fi++) {
    FLAKS.push({
      x: 24 + ((rnd() * (W - 48)) | 0),
      y: 22 + ((rnd() * 68) | 0),
      t: rnd() * 4.5,
      dur: 1.6 + rnd() * 1.4
    });
  }

  // Rain drops for Scene 1 (War Room window)
  var RAIN = [];
  for (var ri = 0; ri < 34; ri++) {
    RAIN.push({ x: 14 + rnd() * 96, y: 20 + rnd() * 68, sp: 48 + rnd() * 34 });
  }

  // Dust motes for Scene 1
  var DUST = [];
  for (var di = 0; di < 22; di++) {
    DUST.push({ x: rnd() * W, y: 20 + rnd() * 130, p: rnd() * 6.28, sp: 3 + rnd() * 5 });
  }

  // Snowflakes for Scene 3 (Eastern Front)
  var SNOW = [];
  for (var si = 0; si < 95; si++) {
    var depth = si < 35 ? 0 : (si < 70 ? 1 : 2);
    SNOW.push({
      x: rnd() * W,
      y: rnd() * H,
      d: depth,
      vy: 9 + depth * 8 + rnd() * 5,
      vx: -4 - depth * 3 - rnd() * 3,
      p: rnd() * 6.28
    });
  }

  // Pine trees for Scene 3
  var PINES = [];
  for (var pi = 0; pi < 28; pi++) {
    PINES.push({
      x: (pi * 12 + ((rnd() * 8) | 0)) % W,
      h: 22 + ((rnd() * 22) | 0),
      layer: pi % 2
    });
  }

  // Fire sparks for Scene 3
  var SPARKS = [];
  for (var ki = 0; ki < 18; ki++) {
    SPARKS.push({ x: 228 + rnd() * 14, y: 142 - rnd() * 30, vy: 12 + rnd() * 16, p: rnd() * 6.28 });
  }

  // =========================================================================
  // SCENE 0: NIGHT AIR RAID 1940 (Searchlights, Bombers, Flak, Pixel City)
  // =========================================================================
  function drawRaid(ctx, t) {
    // Deep RollerCoin-indigo night sky gradient bands (crisp pixel banding)
    var sky = ['#080b1c', '#0b1028', '#101738', '#151e48', '#1c2556', '#252b63', '#2f2c66'];
    var bandH = Math.ceil(132 / sky.length);
    for (var i = 0; i < sky.length; i++) {
      px(ctx, 0, i * bandH, W, bandH, sky[i]);
    }

    // Horizon fire glow behind skyline
    var glowPulse = 0.7 + 0.3 * Math.sin(t * 2.1);
    ctx.fillStyle = 'rgba(255, 108, 42, ' + (0.14 * glowPulse).toFixed(3) + ')';
    ctx.fillRect(0, 112, W, 30);
    ctx.fillStyle = 'rgba(255, 184, 68, ' + (0.10 * glowPulse).toFixed(3) + ')';
    ctx.fillRect(40, 122, 240, 20);

    // Pixel crescent moon
    px(ctx, 268, 18, 14, 14, '#fff3c4');
    px(ctx, 270, 16, 10, 18, '#fff3c4');
    px(ctx, 266, 20, 18, 10, '#fff3c4');
    px(ctx, 272, 16, 12, 14, '#0b1028');
    px(ctx, 274, 18, 10, 10, '#0b1028');

    // Twinkling pixel stars
    for (var s = 0; s < STARS.length; s++) {
      var st = STARS[s];
      var tw = Math.sin(t * st.s + st.p);
      if (tw > -0.3) {
        ctx.fillStyle = st.c;
        ctx.globalAlpha = 0.45 + 0.55 * Math.max(0, tw);
        ctx.fillRect(st.x, st.y, 1, 1);
      }
    }
    ctx.globalAlpha = 1;

    // Sweeping Searchlight Beams (4 beams pivoting from city skyline)
    var beams = [
      { ox: 48,  ang: -0.35 + Math.sin(t * 0.55) * 0.48, w: 18, col: 'rgba(130, 232, 255, 0.14)' },
      { ox: 128, ang:  0.10 + Math.cos(t * 0.42 + 1.1) * 0.52, w: 22, col: 'rgba(255, 242, 170, 0.13)' },
      { ox: 205, ang: -0.18 + Math.sin(t * 0.62 + 2.3) * 0.44, w: 16, col: 'rgba(130, 232, 255, 0.13)' },
      { ox: 278, ang:  0.25 + Math.cos(t * 0.48 + 3.4) * 0.45, w: 20, col: 'rgba(255, 236, 160, 0.12)' }
    ];
    for (var bi = 0; bi < beams.length; bi++) {
      var b = beams[bi];
      var topX = b.ox + Math.sin(b.ang) * 165;
      ctx.fillStyle = b.col;
      ctx.beginPath();
      ctx.moveTo(b.ox - 2, 145);
      ctx.lineTo(b.ox + 2, 145);
      ctx.lineTo(topX + b.w, 0);
      ctx.lineTo(topX - b.w, 0);
      ctx.closePath();
      ctx.fill();
      // Bright pixel core line
      ctx.fillStyle = 'rgba(220, 252, 255, 0.12)';
      ctx.beginPath();
      ctx.moveTo(b.ox - 1, 145);
      ctx.lineTo(b.ox + 1, 145);
      ctx.lineTo(topX + 4, 0);
      ctx.lineTo(topX - 4, 0);
      ctx.closePath();
      ctx.fill();
    }

    // Drifting pixel clouds
    for (var c = 0; c < CLOUDS.length; c++) {
      var cl = CLOUDS[c];
      var cx = ((cl.x + t * cl.sp) % (W + 70)) - 45;
      px(ctx, cx, cl.y, cl.w, cl.h, 'rgba(38, 48, 96, 0.65)');
      px(ctx, cx + 4, cl.y - 3, cl.w - 8, 4, 'rgba(54, 68, 128, 0.55)');
      px(ctx, cx + 2, cl.y + cl.h - 2, cl.w - 4, 2, 'rgba(20, 24, 54, 0.6)');
    }

    // Anti-aircraft tracer streaks & pixel flak puffs
    for (var f = 0; f < FLAKS.length; f++) {
      var fl = FLAKS[f];
      var ft = (t + fl.t) % (fl.dur + 2.2);
      if (ft < 0.45) {
        // Rising tracer dots
        var prog = ft / 0.45;
        var sx = fl.x - 16 + prog * 16;
        var sy = 148 - prog * (148 - fl.y);
        px(ctx, sx, sy, 2, 2, '#ffe066');
        px(ctx, sx - 2, sy + 4, 1, 2, '#ff8833');
      } else if (ft < fl.dur) {
        var age = (ft - 0.45) / (fl.dur - 0.45);
        if (age < 0.22) {
          // Bright pixel flash
          px(ctx, fl.x - 4, fl.y - 4, 9, 9, '#fff7cc');
          px(ctx, fl.x - 6, fl.y - 1, 13, 3, '#ffaa33');
          px(ctx, fl.x - 1, fl.y - 6, 3, 13, '#ffaa33');
        } else {
          // Expanding pixel smoke puff
          var r = (3 + age * 6) | 0;
          ctx.globalAlpha = Math.max(0, 1 - age) * 0.78;
          px(ctx, fl.x - r, fl.y - r + 1, r * 2, r * 2 - 2, '#4a5478');
          px(ctx, fl.x - r + 2, fl.y - r, r * 2 - 4, r * 2, '#6975a3');
          ctx.globalAlpha = 1;
        }
      }
    }

    // Bomber squadron silhouettes flying left-to-right
    for (var m = 0; m < BOMBERS.length; m++) {
      var bm = BOMBERS[m];
      var mx = (((bm.x + t * bm.sp) % (W + 60)) - 30) | 0;
      var my = (bm.y + Math.sin(t * 1.4 + m) * 1.5) | 0;
      // Twin-engine pixel bomber silhouette
      px(ctx, mx, my, 14, 2, '#070914');       // fuselage
      px(ctx, mx + 4, my - 4, 3, 10, '#070914'); // wings
      px(ctx, mx + 5, my - 2, 2, 6, '#141b36');  // wing engines
      px(ctx, mx, my - 2, 2, 5, '#070914');      // tail
      // Blinking nav light
      if (((t * 3 + m) | 0) % 2 === 0) {
        px(ctx, mx + 5, my - 4, 1, 1, '#ff4d6d');
        px(ctx, mx + 5, my + 5, 1, 1, '#22e5ff');
      }
    }

    // Distant silhouette layer
    px(ctx, 0, 138, W, 42, '#0c1024');

    // Detailed Pixel-Art City Skyline
    for (var k = 0; k < BUILDINGS.length; k++) {
      var bld = BUILDINGS[k];
      var by = H - bld.h;
      px(ctx, bld.x, by, bld.w, bld.h, bld.col);
      // Highlight rim on top edge
      px(ctx, bld.x, by, bld.w, 1, '#2c376b');
      if (bld.roof === 1) {
        // Spire / church tower
        px(ctx, bld.x + (bld.w >> 1) - 1, by - 10, 3, 10, bld.col);
        px(ctx, bld.x + (bld.w >> 1), by - 15, 1, 5, '#2c376b');
      } else if (bld.roof === 2) {
        // Cathedral dome
        px(ctx, bld.x + 2, by - 4, bld.w - 4, 4, bld.col);
        px(ctx, bld.x + 4, by - 7, bld.w - 8, 3, '#1e274f');
      } else if (bld.roof === 3) {
        // Factory chimney + rising smoke
        px(ctx, bld.x + 2, by - 8, 3, 8, bld.col);
        var smY = ((t * 8 + k * 7) % 16) | 0;
        px(ctx, bld.x + 2 + ((smY >> 2) | 0), by - 10 - smY, 3, 2, 'rgba(110,125,175,0.4)');
      }
      // Windows
      for (var wi = 0; wi < bld.wins.length; wi++) {
        var wn = bld.wins[wi];
        if (wn.lit) {
          var flk = Math.sin(t * 1.3 + wn.blink) > -0.85;
          if (flk) {
            px(ctx, wn.x, wn.y, 2, 2, wn.warm ? '#ffd269' : '#7ae7ff');
          }
        }
      }
    }

    // Foreground dark embankment + glowing street-level cyan/amber dots
    px(ctx, 0, H - 10, W, 10, '#070917');
    px(ctx, 0, H - 11, W, 1, '#273161');
    for (var rx = 12; rx < W; rx += 28) {
      px(ctx, rx, H - 6, 3, 2, ((rx / 28) | 0) % 2 ? '#ff9f43' : '#22e5ff');
    }
  }

  // =========================================================================
  // SCENE 1: WW2 WAR ROOM HQ (RollerCoin-style Cozy Animated Pixel Bunker)
  // =========================================================================
  function drawWarRoom(ctx, t) {
    // Concrete/indigo bunker wall panels
    px(ctx, 0, 0, W, H, '#121733');
    for (var wx = 0; wx < W; wx += 32) {
      px(ctx, wx, 0, 1, 132, '#1b234a');
      px(ctx, wx + 1, 0, 1, 132, '#0d1126');
    }
    // Horizontal steel beam & rivets
    px(ctx, 0, 0, W, 12, '#1c244d');
    px(ctx, 0, 12, W, 2, '#0a0d1f');
    for (var rv = 8; rv < W; rv += 16) {
      px(ctx, rv, 5, 2, 2, '#3a4a8f');
    }
    // Lower wainscoting & floor
    px(ctx, 0, 118, W, 4, '#252f63');
    px(ctx, 0, 122, W, 58, '#0c1024');
    // Pixel floor tiles perspective
    for (var fy = 124; fy < H; fy += 10) {
      px(ctx, 0, fy, W, 1, '#151b3b');
    }

    // === LEFT: Armored Observation Window looking out to stormy night ===
    px(ctx, 12, 22, 100, 72, '#2a356e');
    px(ctx, 15, 25, 94, 66, '#090d21');
    // Night sky & distant horizon flash inside window
    var flash = Math.sin(t * 2.7) > 0.94 ? 1 : 0;
    if (flash) {
      px(ctx, 15, 58, 94, 33, '#2c2f63');
    }
    // Window searchlight sweep
    var wAng = Math.sin(t * 0.8) * 28;
    ctx.fillStyle = 'rgba(100, 230, 255, 0.16)';
    ctx.beginPath();
    ctx.moveTo(62, 91);
    ctx.lineTo(66, 91);
    ctx.lineTo(66 + wAng + 14, 25);
    ctx.lineTo(62 + wAng - 14, 25);
    ctx.closePath();
    ctx.fill();
    // Distant city silhouette in window
    px(ctx, 15, 76, 20, 15, '#070a18');
    px(ctx, 38, 70, 16, 21, '#070a18');
    px(ctx, 58, 74, 22, 17, '#070a18');
    px(ctx, 84, 68, 25, 23, '#070a18');
    // Rain streaks in window
    ctx.fillStyle = 'rgba(138, 216, 255, 0.55)';
    for (var r = 0; r < RAIN.length; r++) {
      var rn = RAIN[r];
      var rx = 15 + (((rn.x - t * 14) % 92 + 92) % 92);
      var ry = 25 + (((rn.y + t * rn.sp) % 64 + 64) % 64);
      ctx.fillRect(rx | 0, ry | 0, 1, 4);
    }
    // Window iron mullions
    px(ctx, 61, 25, 3, 66, '#232c5c');
    px(ctx, 15, 56, 94, 3, '#232c5c');

    // === CENTER: Illuminated Tactical War-Map Table ===
    // Hanging lamp above map table
    var sway = Math.sin(t * 1.1) * 2;
    px(ctx, 160 + sway * 0.5, 12, 2, 16, '#394785');
    px(ctx, 150 + sway, 28, 22, 5, '#2b366e');
    px(ctx, 154 + sway, 33, 14, 2, '#ffe58f');
    // Warm light cone
    ctx.fillStyle = 'rgba(255, 220, 120, 0.08)';
    ctx.beginPath();
    ctx.moveTo(152 + sway, 35);
    ctx.lineTo(170 + sway, 35);
    ctx.lineTo(222, 128);
    ctx.lineTo(98, 128);
    ctx.closePath();
    ctx.fill();

    // Wall strategy board behind table
    px(ctx, 122, 42, 76, 48, '#232d5e');
    px(ctx, 125, 45, 70, 42, '#0f1633');
    // Mini Europe contour pixels
    px(ctx, 134, 52, 22, 14, '#243a6b');
    px(ctx, 152, 56, 26, 18, '#294278');
    px(ctx, 144, 68, 18, 11, '#1f335e');
    // Glowing animated front-line pins
    var pPulse = ((t * 4) | 0) % 2;
    px(ctx, 146, 58, 3, 3, pPulse ? '#ff4d6d' : '#ff9eb0');
    px(ctx, 162, 62, 3, 3, pPulse ? '#22e5ff' : '#8ef4ff');
    px(ctx, 154, 71, 3, 3, '#ffd447');
    // Dashed advance arrow
    px(ctx, 149, 59, 4, 1, '#ffd447');
    px(ctx, 155, 61, 4, 1, '#ffd447');

    // Main Map Table (Foreground center)
    px(ctx, 94, 118, 132, 14, '#2b3770');
    px(ctx, 98, 120, 124, 10, '#183a4d'); // glowing cyan-emerald map surface
    // Glowing tactical grid on table
    for (var gx = 104; gx < 218; gx += 12) px(ctx, gx, 120, 1, 10, '#226b82');
    px(ctx, 98, 125, 124, 1, '#226b82');
    // Moving pixel unit markers on map table
    var u1 = 114 + ((Math.sin(t * 0.7) * 10) | 0);
    var u2 = 176 - ((Math.sin(t * 0.6) * 8) | 0);
    px(ctx, u1, 122, 5, 3, '#22e5ff');
    px(ctx, u2, 123, 5, 3, '#ff5c7a');
    px(ctx, 155, 121, 4, 4, '#ffd447');
    // Table base & legs
    px(ctx, 96, 132, 128, 6, '#1a224a');
    px(ctx, 104, 138, 10, 32, '#141a3b');
    px(ctx, 206, 138, 10, 32, '#141a3b');

    // === RIGHT: Glowing CRT Radar & Radio Console (RollerCoin Arcade Feel) ===
    px(ctx, 212, 24, 96, 94, '#1e2754');
    px(ctx, 215, 27, 90, 88, '#131938');

    // Circular CRT Radar Screen
    var rcx = 248, rcy = 58, rr = 22;
    px(ctx, rcx - 24, rcy - 24, 48, 48, '#2b3770');
    ctx.fillStyle = '#07241c';
    ctx.beginPath();
    ctx.arc(rcx, rcy, rr, 0, Math.PI * 2);
    ctx.fill();
    // Radar rings
    ctx.strokeStyle = '#14694f';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(rcx, rcy, 15, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(rcx, rcy, 8, 0, Math.PI * 2); ctx.stroke();
    px(ctx, rcx - rr, rcy, rr * 2, 1, '#14694f');
    px(ctx, rcx, rcy - rr, 1, rr * 2, '#14694f');
    // Rotating radar sweep line + phosphor trail
    var radA = (t * 1.9) % (Math.PI * 2);
    ctx.fillStyle = 'rgba(34, 255, 178, 0.22)';
    ctx.beginPath();
    ctx.moveTo(rcx, rcy);
    ctx.arc(rcx, rcy, rr - 1, radA - 0.55, radA);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#3effc0';
    ctx.beginPath();
    ctx.moveTo(rcx, rcy);
    ctx.lineTo(rcx + Math.cos(radA) * (rr - 1), rcy + Math.sin(radA) * (rr - 1));
    ctx.stroke();
    // Radar blips
    var blips = [{ a: 0.9, d: 12 }, { a: 2.6, d: 16 }, { a: 4.5, d: 9 }, { a: 5.4, d: 18 }];
    for (var bl = 0; bl < blips.length; bl++) {
      var diff = ((radA - blips[bl].a) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      if (diff < 2.2) {
        ctx.globalAlpha = Math.max(0.15, 1 - diff / 2.2);
        px(ctx, rcx + Math.cos(blips[bl].a) * blips[bl].d - 1, rcy + Math.sin(blips[bl].a) * blips[bl].d - 1, 2, 2, '#7dffcf');
      }
    }
    ctx.globalAlpha = 1;

    // Oscilloscope / Radio frequency display (top-right of console)
    px(ctx, 276, 34, 24, 18, '#081b29');
    for (var ox = 0; ox < 22; ox += 2) {
      var oy = 43 + ((Math.sin(t * 7 + ox * 0.6) * 5) | 0);
      px(ctx, 277 + ox, oy, 2, 2, '#22e5ff');
    }

    // Blinking console LEDs & switches
    var ledCols = ['#22e5ff', '#ff4d6d', '#ffd447', '#3effc0', '#9b5cff'];
    for (var li = 0; li < 10; li++) {
      var lx = 220 + (li % 5) * 16;
      var ly = 90 + ((li / 5) | 0) * 10;
      var on = Math.sin(t * (2.5 + li * 0.7) + li) > -0.15;
      px(ctx, lx, ly, 4, 3, on ? ledCols[li % ledCols.length] : '#1c2447');
      px(ctx, lx + 6, ly, 5, 3, '#2d3970');
    }

    // Floating warm dust motes
    for (var dm = 0; dm < DUST.length; dm++) {
      var d = DUST[dm];
      var dx = (d.x + Math.sin(t * 0.6 + d.p) * 6 + W) % W;
      var dy = (d.y - t * d.sp + H * 10) % 135;
      ctx.fillStyle = dm % 3 === 0 ? 'rgba(34,229,255,0.45)' : 'rgba(255,228,150,0.4)';
      ctx.fillRect(dx | 0, dy | 0, 1, 1);
    }
  }

  // =========================================================================
  // SCENE 2: ATLANTIC NAVAL ARMADA AT DUSK (Battleship, Waves, Radar, Flare)
  // =========================================================================
  function drawArmada(ctx, t) {
    // Twilight space-indigo to sunset-violet-amber pixel sky
    var bands = [
      { y: 0,  h: 18, c: '#090c1f' },
      { y: 18, h: 18, c: '#111636' },
      { y: 36, h: 18, c: '#1d2252' },
      { y: 54, h: 16, c: '#2e2b6b' },
      { y: 70, h: 14, c: '#4c3473' },
      { y: 84, h: 12, c: '#7a4068' },
      { y: 96, h: 10, c: '#b85c54' },
      { y: 106,h: 8,  c: '#e8904a' }
    ];
    for (var i = 0; i < bands.length; i++) {
      px(ctx, 0, bands[i].y, W, bands[i].h, bands[i].c);
    }

    // Stars in upper sky
    for (var s = 0; s < 42; s++) {
      var st = STARS[s];
      if (st.y < 64 && Math.sin(t * st.s + st.p) > -0.2) {
        px(ctx, st.x, st.y, 1, 1, st.c);
      }
    }

    // Setting low pixel sun / horizon glow
    px(ctx, 146, 98, 28, 16, '#ffd275');
    px(ctx, 150, 94, 20, 20, '#ffe8a3');

    // Drifting purple dusk clouds
    for (var c = 0; c < 6; c++) {
      var cl = CLOUDS[c];
      var cx = ((cl.x + t * (cl.sp * 0.7)) % (W + 80)) - 45;
      var cy = 20 + (c * 11);
      px(ctx, cx, cy, cl.w + 8, 6, 'rgba(34, 30, 74, 0.72)');
      px(ctx, cx + 4, cy + 5, cl.w, 2, 'rgba(232, 138, 90, 0.45)');
    }

    // Distant horizon naval flare (every 6 seconds)
    var flPhase = t % 6.0;
    if (flPhase < 2.4) {
      var fy = 46 + flPhase * 18;
      px(ctx, 56, fy, 3, 3, '#fff9d6');
      px(ctx, 55, fy + 1, 5, 1, '#22e5ff');
      px(ctx, 57, fy - 4, 1, 4, 'rgba(255,255,255,0.45)'); // parachute cord
      px(ctx, 54, fy - 6, 7, 2, '#99a8d6');
    }

    // Patrol seaplane crossing dusk sky
    var px2 = (((t * 15) % (W + 40)) - 20) | 0;
    var py2 = 34 + ((Math.sin(t * 2) * 2) | 0);
    px(ctx, px2, py2, 10, 2, '#10142b');
    px(ctx, px2 + 3, py2 - 2, 3, 6, '#10142b');

    // Ocean base (y=114..180)
    px(ctx, 0, 114, W, 18, '#16204a');
    px(ctx, 0, 132, W, 22, '#10183b');
    px(ctx, 0, 154, W, 26, '#0a0f29');

    // Shimmering sunset reflection on water
    for (var wy = 115; wy < 176; wy += 3) {
      var spread = 16 + ((wy - 114) * 0.55);
      var shX = 160 - spread * 0.5 + Math.sin(t * 3.2 + wy * 0.4) * 5;
      var shW = spread * (0.55 + 0.35 * Math.sin(t * 2.5 + wy));
      px(ctx, shX, wy, shW, 1, wy < 136 ? '#f5b25b' : '#7b5fa3');
    }

    // Animated pixel ocean wave crests
    for (var r = 0; r < 18; r++) {
      var ry = 117 + r * 3.5;
      var offset = ((t * (8 + r * 1.4) * (r % 2 === 0 ? 1 : -0.7)) % W + W) % W;
      for (var wx = 0; wx < W; wx += 26) {
        var x = (wx + offset) % W;
        px(ctx, x, ry, 7 + (r % 4) * 2, 1, r < 6 ? '#3a4f8f' : '#25376e');
      }
    }

    // === ESCORT DESTROYER (Background left) ===
    var dBob = Math.round(Math.sin(t * 2.1 + 1.2));
    var dx = 34, dy = 114 + dBob;
    px(ctx, dx, dy, 46, 5, '#0c1024');
    px(ctx, dx + 14, dy - 6, 14, 6, '#111733');
    px(ctx, dx + 20, dy - 12, 2, 6, '#1b244a');
    px(ctx, dx + 12, dy - 3, 2, 1, '#ffd447'); // bridge light

    // === HERO BATTLESHIP (Center-right foreground) ===
    var bBob = Math.round(Math.sin(t * 1.6));
    var sx = 148, sy = 126 + bBob;
    // Hull
    px(ctx, sx, sy, 128, 11, '#090d1f');
    px(ctx, sx - 6, sy + 2, 8, 7, '#090d1f'); // bow
    px(ctx, sx + 126, sy + 2, 6, 7, '#090d1f'); // stern
    px(ctx, sx + 2, sy + 9, 124, 2, '#5e2336'); // waterline stripe
    // Deck & Main Gun Turrets
    px(ctx, sx + 14, sy - 4, 16, 4, '#151d3d');
    px(ctx, sx + 4, sy - 3, 12, 2, '#243063'); // forward barrels
    px(ctx, sx + 96, sy - 4, 16, 4, '#151d3d');
    px(ctx, sx + 110, sy - 3, 12, 2, '#243063'); // aft barrels
    // Armored Superstructure & Bridge
    px(ctx, sx + 38, sy - 14, 48, 14, '#121936');
    px(ctx, sx + 46, sy - 24, 30, 10, '#182147');
    px(ctx, sx + 52, sy - 31, 16, 7, '#202b59');
    // Glowing bridge windows
    px(ctx, sx + 54, sy - 28, 12, 2, '#22e5ff');
    // Smokestack + animated pixel smoke puffs
    px(ctx, sx + 74, sy - 22, 8, 12, '#0d1229');
    px(ctx, sx + 74, sy - 20, 8, 2, '#ffd447');
    for (var sm = 0; sm < 5; sm++) {
      var age = (t * 0.9 + sm * 0.4) % 2.0;
      var smx = sx + 78 + age * 18;
      var smy = sy - 24 - age * 8;
      ctx.globalAlpha = Math.max(0, 0.55 - age * 0.25);
      px(ctx, smx, smy, 5 + age * 4, 4 + age * 2, '#4a5582');
    }
    ctx.globalAlpha = 1;
    // Mast & rotating pixel radar bar + blinking red beacon
    px(ctx, sx + 59, sy - 44, 2, 14, '#2b3870');
    var radW = Math.max(2, Math.round(Math.abs(Math.cos(t * 2.8)) * 10));
    px(ctx, sx + 60 - (radW >> 1), sy - 39, radW, 2, '#7ceeff');
    if (((t * 2.5) | 0) % 2 === 0) {
      px(ctx, sx + 59, sy - 46, 2, 2, '#ff4d6d');
    }
    // Animated white pixel bow wake & foam
    for (var fk = 0; fk < 10; fk++) {
      var fx = sx - 8 + ((fk * 14 + t * 22) % 138);
      px(ctx, fx, sy + 11, 6, 1, 'rgba(180, 238, 255, 0.65)');
    }
  }

  // =========================================================================
  // SCENE 3: SNOWY EASTERN FRONT NIGHT (Aurora, Tank, Campfire, Pixel Snow)
  // =========================================================================
  function drawEastern(ctx, t) {
    // Arctic midnight-indigo sky
    var sky = ['#070a1a', '#0a1029', '#0e1738', '#14204a', '#1b2859'];
    for (var i = 0; i < sky.length; i++) {
      px(ctx, 0, i * 24, W, 24, sky[i]);
    }

    // Shimmering pixel Aurora Borealis ribbons
    for (var ax = 0; ax < W; ax += 4) {
      var wave = Math.sin(ax * 0.03 + t * 0.9) * 10 + Math.cos(ax * 0.06 - t * 0.6) * 5;
      var ay = (24 + wave) | 0;
      var ah = (16 + Math.sin(ax * 0.05 + t * 1.3) * 8) | 0;
      px(ctx, ax, ay, 4, ah, 'rgba(34, 229, 255, 0.13)');
      px(ctx, ax, ay + 4, 4, ah - 4, 'rgba(110, 92, 255, 0.11)');
      px(ctx, ax, ay + ah - 3, 4, 3, 'rgba(62, 255, 192, 0.22)');
    }

    // Stars
    for (var s = 0; s < 50; s++) {
      var st = STARS[s];
      if (st.y < 85 && Math.sin(t * st.s + st.p) > -0.1) {
        px(ctx, st.x, st.y, 1, 1, st.c);
      }
    }

    // Distant orange artillery horizon glow (left side)
    var artPulse = 0.55 + 0.45 * Math.sin(t * 3.4) * Math.sin(t * 1.1);
    ctx.fillStyle = 'rgba(255, 118, 46, ' + (0.22 * artPulse).toFixed(3) + ')';
    ctx.fillRect(0, 88, 145, 36);
    ctx.fillStyle = 'rgba(255, 200, 88, ' + (0.14 * artPulse).toFixed(3) + ')';
    ctx.fillRect(10, 102, 95, 22);

    // Distant snowy mountains
    ctx.fillStyle = '#18244f';
    ctx.beginPath();
    ctx.moveTo(0, 122);
    ctx.lineTo(48, 92); ctx.lineTo(96, 112); ctx.lineTo(156, 84);
    ctx.lineTo(222, 110); ctx.lineTo(278, 88); ctx.lineTo(W, 116);
    ctx.lineTo(W, 128); ctx.lineTo(0, 128); ctx.closePath();
    ctx.fill();

    // Pixel Pine Forest Silhouette
    for (var p = 0; p < PINES.length; p++) {
      var pn = PINES[p];
      var baseY = 126 + pn.layer * 4;
      var col = pn.layer ? '#0d1430' : '#141e42';
      for (var row = 0; row < pn.h; row += 3) {
        var pw = 2 + ((row * 0.55) | 0);
        px(ctx, pn.x - (pw >> 1), baseY - pn.h + row, pw, 3, col);
        if (row % 6 === 0 && pw > 4) {
          px(ctx, pn.x - (pw >> 1) + 1, baseY - pn.h + row, pw - 2, 1, '#5d7ab8'); // snow cap
        }
      }
    }

    // Snowy ground layers
    px(ctx, 0, 124, W, 14, '#243361');
    px(ctx, 0, 138, W, 18, '#1b264d');
    px(ctx, 0, 156, W, 24, '#121936');
    // Crisp snow highlight ridges
    px(ctx, 0, 124, W, 2, '#6c8cd1');
    px(ctx, 0, 138, W, 1, '#48629e');

    // === HEAVY WW2 TANK SILHOUETTE (Left-center) ===
    var tx = 66, ty = 132;
    // Tracks & hull
    px(ctx, tx, ty + 10, 48, 8, '#090d1f');
    for (var wh = 0; wh < 5; wh++) {
      px(ctx, tx + 4 + wh * 9, ty + 12, 5, 4, '#232e59');
    }
    px(ctx, tx + 4, ty + 4, 42, 7, '#182247');
    px(ctx, tx + 6, ty + 4, 38, 1, '#6c8cd1'); // snow on hull
    // Turret & long cannon barrel
    px(ctx, tx + 14, ty - 4, 22, 8, '#1e2a57');
    px(ctx, tx + 16, ty - 4, 18, 1, '#82a3e6');
    px(ctx, tx + 36, ty - 2, 24, 3, '#131b3b'); // barrel pointing right
    px(ctx, tx + 58, ty - 3, 4, 5, '#1e2a57');  // muzzle brake
    // Idling engine exhaust puffs
    var exAge = (t * 1.4) % 1.0;
    ctx.globalAlpha = 0.45 * (1 - exAge);
    px(ctx, tx - 3 - exAge * 10, ty + 4 - exAge * 8, 4, 3, '#8094c4');
    ctx.globalAlpha = 1;

    // === SANDBAGGED DUGOUT & WARM CAMPFIRE (Right) ===
    // Warm firelight pool on snow
    var fFlick = 0.8 + 0.2 * Math.sin(t * 11) * Math.cos(t * 5.3);
    ctx.fillStyle = 'rgba(255, 146, 48, ' + (0.24 * fFlick).toFixed(3) + ')';
    ctx.fillRect(202, 136, 66, 26);
    ctx.fillStyle = 'rgba(255, 214, 92, ' + (0.18 * fFlick).toFixed(3) + ')';
    ctx.fillRect(216, 142, 38, 14);
    // Sandbags
    px(ctx, 250, 138, 32, 12, '#1c2447');
    px(ctx, 252, 136, 12, 4, '#344278');
    px(ctx, 266, 136, 14, 4, '#344278');
    // Campfire logs + animated pixel flames
    px(ctx, 229, 148, 12, 3, '#3b2016');
    var fh1 = 7 + ((Math.sin(t * 12) * 3) | 0);
    var fh2 = 5 + ((Math.cos(t * 15) * 2) | 0);
    px(ctx, 232, 148 - fh1, 6, fh1, '#ff6b26');
    px(ctx, 233, 148 - fh2, 4, fh2, '#ffd447');
    px(ctx, 234, 146, 2, 2, '#fff8cc');
    // Rising orange fire sparks
    for (var sp = 0; sp < SPARKS.length; sp++) {
      var sk = SPARKS[sp];
      var sy = 146 - ((t * sk.vy + sp * 7) % 34);
      var sx = sk.x + Math.sin(t * 3 + sk.p) * 4;
      px(ctx, sx, sy, 1, 1, sp % 2 ? '#ffd447' : '#ff7b33');
    }

    // 3-layer falling pixel snow
    for (var sn = 0; sn < SNOW.length; sn++) {
      var fl = SNOW[sn];
      var sx2 = ((fl.x + t * fl.vx + Math.sin(t * 1.4 + fl.p) * 5) % W + W) % W;
      var sy2 = ((fl.y + t * fl.vy) % H + H) % H;
      var sz = fl.d === 2 ? 2 : 1;
      ctx.fillStyle = fl.d === 0 ? 'rgba(160,192,245,0.45)' : (fl.d === 1 ? 'rgba(210,232,255,0.72)' : '#ffffff');
      ctx.fillRect(sx2 | 0, sy2 | 0, sz, sz);
    }
  }

  var DRAWERS = [drawRaid, drawWarRoom, drawArmada, drawEastern];

  function init() {
    var auth = document.getElementById('auth');
    if (!auth) return;
    var bg = auth.querySelector('.au-bg');
    if (!bg || document.getElementById('ww2LoginCanvas')) return;

    // Create crisp pixel-art canvas inside .au-bg
    var cv = document.createElement('canvas');
    cv.id = 'ww2LoginCanvas';
    cv.className = 'ww2-login-cv';
    cv.width = W;
    cv.height = H;
    cv.setAttribute('aria-hidden', 'true');
    bg.insertBefore(cv, bg.firstChild);
    var ctx = cv.getContext('2d', { alpha: false });
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;

    // Scene selection state
    var STORE_KEY = 'setad_ww2_login_scene_v357';
    var cur = 0;
    try {
      var saved = parseInt(localStorage.getItem(STORE_KEY), 10);
      if (!isNaN(saved) && saved >= 0 && saved < SCENES.length) cur = saved;
      else cur = Math.floor(Math.random() * SCENES.length);
    } catch (_) {}

    var autoCycle = true;
    var lastSwitch = performance.now();

    // Build compact RollerCoin-style scene switcher bar in #auth
    var switcher = document.createElement('div');
    switcher.id = 'ww2SceneSwitcher';
    switcher.className = 'ww2-scene-bar';
    switcher.setAttribute('role', 'tablist');
    switcher.setAttribute('aria-label', 'پس‌زمینه متحرک پیکسلی');
    switcher.innerHTML = SCENES.map(function (sc, idx) {
      return '<button type="button" class="ww2-sc-btn' + (idx === cur ? ' on' : '') + '" data-sc="' + idx + '" title="' + sc.label + '"><span>' + sc.icon + '</span><b>' + sc.label + '</b></button>';
    }).join('');
    var foot = auth.querySelector('.au-foot');
    if (foot && foot.parentNode) {
      foot.parentNode.insertBefore(switcher, foot);
    } else {
      auth.appendChild(switcher);
    }

    function setScene(idx, manual) {
      cur = ((idx % SCENES.length) + SCENES.length) % SCENES.length;
      lastSwitch = performance.now();
      if (manual) autoCycle = false;
      try { localStorage.setItem(STORE_KEY, String(cur)); } catch (_) {}
      var btns = switcher.querySelectorAll('.ww2-sc-btn');
      for (var i = 0; i < btns.length; i++) {
        btns[i].classList.toggle('on', i === cur);
      }
    }

    switcher.addEventListener('click', function (e) {
      var b = e.target.closest('.ww2-sc-btn');
      if (!b) return;
      setScene(parseInt(b.dataset.sc, 10) || 0, true);
    });

    // Expose tiny helper for testing/screenshots
    window.__setWw2LoginScene = function (idx) { setScene(idx, true); };

    // Animation loop — capped ~24fps for authentic retro pixel feel + ultra-low CPU
    var lastFrame = 0;
    var FRAME_MS = 40;
    var startT = performance.now();

    function isAuthVisible() {
      if (!auth || !auth.isConnected) return false;
      if (auth.hidden || auth.classList.contains('out') || auth.style.display === 'none') return false;
      var st = window.getComputedStyle ? getComputedStyle(auth) : null;
      return !st || (st.display !== 'none' && st.visibility !== 'hidden' && parseFloat(st.opacity || '1') > 0.01);
    }

    function tick(now) {
      requestAnimationFrame(tick);
      if (document.hidden || !isAuthVisible()) return;
      if (now - lastFrame < FRAME_MS) return;
      lastFrame = now;

      if (autoCycle && now - lastSwitch > 20000) {
        setScene(cur + 1, false);
      }
      var t = (now - startT) * 0.001;
      try {
        DRAWERS[cur](ctx, t);
      } catch (_) {}
    }

    // Immediate first frame draw so there is zero blank flash
    try { DRAWERS[cur](ctx, 0.5); } catch (_) {}
    requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

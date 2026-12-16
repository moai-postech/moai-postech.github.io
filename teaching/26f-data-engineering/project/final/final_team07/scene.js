/* The terminal model behind the slides (three.js).
   One world, laid out left to right along the quay:
   question -> Supervisor crane -> Stage 1 handbook and chunk field -> Stage 2 yard -> Stage 3 gate -> answer.
   The question is a container. The Supervisor is the crane: it picks the question up and carries
   it to the stations that question needs, passing over the others, and sets it down as the answer.
   Two more exhibits stand apart from the quay: the 1,000 question-SQL pairs as cubes, and the
   20-foot and 40-foot containers of the TEU example.
   Each slide asks for a camera pose and a state; everything eases between them. */
(function () {
  'use strict';

  var api = window.PortScene = {
    ok: false,
    setSlide: function () {},
    resize: function () {}
  };
  var THREE = window.THREE;
  var canvas = document.getElementById('scene');
  if (!THREE || !canvas) return;

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  } catch (e) { return; }
  api.ok = true;

  var reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var DEG = Math.PI / 180;

  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // Neutral clay and ink, plus one hue per stage. Red marks an error only.
  var COL = {
    paper: 0xF2F2F2, clay: 0xFAFAFA, clay2: 0xDADADA, steel: 0xA8A8A8, ink: 0x111111,
    s1: 0xF5A200, s1l: 0xFBD98C, s2: 0x1E50F0, s3: 0x00A070, warn: 0xE0301E,
    water: 0xC4C4C4, off: 0xC2C2C2
  };
  // Station positions along the quay (x), in the order of the journey.
  var ST = { ask: 0, sup: 18, s1: 60, s2: 100, s3: 134, ans: 156 };

  var scene = new THREE.Scene();
  scene.fog = new THREE.Fog(COL.paper, 300, 600);
  var camera = new THREE.PerspectiveCamera(20, 16 / 9, 4, 3000);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xCFCFCF, 1.55));
  var sun = new THREE.DirectionalLight(0xffffff, 2.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.35;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 1200;
  scene.add(sun);
  scene.add(sun.target);

  // ---------- helpers ----------
  function mat(c, o) {
    var p = { color: c, roughness: 0.92, metalness: 0 };
    if (o) for (var k in o) p[k] = o[k];
    return new THREE.MeshStandardMaterial(p);
  }
  var M = {
    clay: mat(COL.clay), clay2: mat(COL.clay2), steel: mat(COL.steel),
    ink: mat(COL.ink, { roughness: 0.75 }), white: mat(0xffffff)
  };
  var BOX = new THREE.BoxGeometry(1, 1, 1);
  function box(w, h, d, m, x, y, z, parent) {
    var o = new THREE.Mesh(BOX, m);
    o.scale.set(w, h, d);
    o.position.set(x, y, z);
    o.castShadow = true;
    o.receiveShadow = true;
    (parent || scene).add(o);
    return o;
  }
  function rng(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function sstep(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  function damp(cur, tgt, lambda, dt) { return cur + (tgt - cur) * (1 - Math.exp(-lambda * dt)); }
  var dummy = new THREE.Object3D();
  var tmpC = new THREE.Color(), tmpC2 = new THREE.Color();
  function instanced(n, material) {
    var m = new THREE.InstancedMesh(BOX, material || M.white, n);
    m.castShadow = true;
    m.receiveShadow = true;
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    m.frustumCulled = false;
    return m;
  }
  function put(mesh, i, x, y, z, w, h, d, ry) {
    dummy.position.set(x, y, z);
    dummy.scale.set(w, h, d);
    dummy.rotation.set(0, ry || 0, 0);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  function group(name) {
    var g = new THREE.Group();
    g.name = name;
    g.userData.grow = 1;
    scene.add(g);
    return g;
  }

  // Container dimensions (metres): 20-foot box.
  var CL = 6.06, CH = 2.59, CW = 2.44;

  // ---------- ground, quay edge, water ----------
  var shadowMat = new THREE.ShadowMaterial({ color: COL.ink, opacity: 0.24 });
  var ground = new THREE.Mesh(new THREE.PlaneGeometry(3000, 1600), shadowMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(100, 0, -793);
  ground.receiveShadow = true;
  scene.add(ground);
  var seabed = new THREE.Mesh(new THREE.PlaneGeometry(3000, 300), shadowMat);
  seabed.rotation.x = -Math.PI / 2;
  seabed.position.set(100, -1.28, 157);
  seabed.receiveShadow = true;
  scene.add(seabed);

  var quay = group('quay'), water;
  box(1800, 1.3, 0.7, M.clay2, 100, -0.65, 7.0, quay);          // quay wall
  box(1800, 0.14, 0.5, M.steel, 100, 0.07, 6.4, quay);           // coping line
  (function () {
    var c = document.createElement('canvas');
    c.width = 4; c.height = 256;
    var g = c.getContext('2d');
    var grd = g.createLinearGradient(0, 0, 0, 256);
    grd.addColorStop(0, '#ffffff');
    grd.addColorStop(0.3, '#8a8a8a');
    grd.addColorStop(0.75, '#1c1c1c');
    grd.addColorStop(1, '#000000');
    g.fillStyle = grd;
    g.fillRect(0, 0, 4, 256);
    var tex = new THREE.CanvasTexture(c);
    water = new THREE.Mesh(
      new THREE.PlaneGeometry(2400, 84),
      new THREE.MeshBasicMaterial({ color: COL.water, alphaMap: tex, transparent: true, depthWrite: false })
    );
    water.rotation.x = -Math.PI / 2;
    water.position.set(100, -1.3, 7.3 + 42);
    water.renderOrder = -1;
    scene.add(water);
  })();

  // ---------- the route: rails and station marks ----------
  var route = group('route');
  box(ST.ans + 40, 0.16, 0.26, M.steel, ST.ans / 2 + 7, 0.08, 1.25, route);
  box(ST.ans + 40, 0.16, 0.26, M.steel, ST.ans / 2 + 7, 0.08, -1.25, route);
  var marks = group('marks');
  var markMats = {
    ask: mat(COL.ink), sup: mat(COL.ink), s1: mat(COL.s1), s2: mat(COL.s2), s3: mat(COL.s3), ans: mat(COL.ink)
  };
  Object.keys(ST).forEach(function (k) {
    box(12, 0.14, 0.9, markMats[k], ST[k], 0.07, 3.5, marks);
  });

  // ---------- the question: one container that carries a band from each stage ----------
  var QY = 0.18;                                                 // it rests on the rails
  var QS = 1.7;                                                  // drawn larger than a real box, to be seen from far
  var QTOP = QS * (QY + CH);
  var qc = new THREE.Group();
  scene.add(qc);
  box(CL, CH, CW, M.ink, 0, QY + CH / 2, 0, qc);                 // body
  var bandMats = [COL.s1, COL.s2, COL.s3].map(function (c) {
    return mat(c, { emissive: c, emissiveIntensity: 0.22, roughness: 0.6 });
  });
  var bands = [-1.75, 0, 1.75].map(function (x, i) {
    var b = box(0.92, CH + 0.2, CW + 0.2, bandMats[i], x, QY + CH / 2, 0, qc);
    b.userData.k = 0;
    return b;
  });

  // ---------- ship at the berth ----------
  var ship = group('ship');
  (function () {
    var s = new THREE.Shape();
    s.moveTo(-25, -4.6); s.lineTo(15, -4.6); s.lineTo(25, 0); s.lineTo(15, 4.6); s.lineTo(-25, 4.6); s.closePath();
    var g = new THREE.ExtrudeGeometry(s, { depth: 3.9, bevelEnabled: false });
    g.rotateX(-Math.PI / 2);
    var hull = new THREE.Mesh(g, M.ink);
    hull.position.set(0, -1.3, 0);
    hull.castShadow = true; hull.receiveShadow = true;
    ship.add(hull);
    box(5.2, 7.2, 7.4, M.clay, -20.5, 2.6 + 3.6, 0, ship);       // bridge
    box(6.4, 0.5, 8.6, M.clay2, -20.5, 2.6 + 7.4, 0, ship);
    box(1.6, 2.6, 1.6, M.ink, -21.5, 2.6 + 9, 0, ship);          // funnel
    var r = rng(7), n = 0, cells = [];
    for (var b = 0; b < 5; b++) for (var row = 0; row < 3; row++) {
      var tiers = 1 + Math.floor(r() * 2.4);
      for (var t = 0; t < tiers; t++) cells.push([b, row, t]);
    }
    var deck = instanced(cells.length);
    cells.forEach(function (c) {
      put(deck, n, -13.2 + c[0] * (CL + 0.35), 2.6 + CH / 2 + c[2] * (CH + 0.06), (c[1] - 1) * (CW + 0.22), CL, CH, CW);
      tmpC.set(r() < 0.2 ? COL.clay2 : COL.clay).offsetHSL(0, 0, (r() - 0.5) * 0.05);
      deck.setColorAt(n++, tmpC);
    });
    ship.add(deck);
    ship.position.set(34, 0, 15);
  })();

  // ---------- Supervisor: a gantry crane over the route ----------
  var crane = group('crane');
  var spreader, cable;
  var CRANE_H = 23, SPREAD_UP = 18.4, CARRY = 13.6;              // CARRY: how high it lifts the question
  (function () {
    var H = CRANE_H, X = 8.5, Z = 5.6;
    [[-X, -Z], [X, -Z], [-X, Z], [X, Z]].forEach(function (p) {
      box(1.1, H, 1.1, M.ink, p[0], H / 2, p[1], crane);
    });
    box(1.2, 1.5, Z * 2 + 1.4, M.ink, -X, H + 0.3, 0, crane);
    box(1.2, 1.5, Z * 2 + 1.4, M.ink, X, H + 0.3, 0, crane);
    box(X * 2 + 1.2, 1.0, 1.0, M.ink, 0, H + 0.3, -Z, crane);
    box(X * 2 + 1.2, 1.0, 1.0, M.ink, 0, H + 0.3, Z, crane);
    box(6.2, 1.9, 5.0, M.clay, 0, H + 0.7, 0, crane);            // trolley
    box(3.2, 2.4, 2.8, M.clay2, 5.4, H - 1.9, 3.0, crane);       // cab
    cable = box(0.2, 1, 0.2, M.steel, 0, 12, 0, crane);
    spreader = box(CL * QS + 0.5, 0.5, CW * QS + 0.3, M.clay, 0, SPREAD_UP, 0, crane);
    crane.position.x = ST.sup;
  })();

  // ---------- Stage 1: 46 pages, 307 chunks ----------
  var s1 = group('s1'), book = group('book'), bookCover;
  var TILE = { cols: 23, n: 307, dx: 1.5, dz: 1.95, w: 1.16, d: 1.62, h: 0.34 };
  var BOOK = { x: ST.s1 - 24.4, z: -13.5 };
  var tiles = instanced(TILE.n);
  var CAND_A = [27, 64, 133, 199, 243, 290];     // lifted by the word search
  var CAND_B = [58, 101, 176, 214, 262];         // lifted by the meaning search
  var WIN = 150;                                 // found by both, ranked first
  var tileBase = [];
  (function () {
    var r = rng(11);
    for (var i = 0; i < TILE.n; i++) {
      tmpC.set(COL.clay).offsetHSL(0, 0, (r() - 0.5) * 0.045);
      tileBase.push(tmpC.clone());
      tiles.setColorAt(i, tmpC);
    }
    s1.add(tiles);
    // the handbook, lying open: 46 leaves on its cover, with lines of text on the open pages
    var bk = new THREE.Group(), cover = bookCover = mat(COL.s1, { roughness: 0.8 });
    bk.position.set(BOOK.x, 0, BOOK.z);
    bk.rotation.y = 0.1;
    box(12.4, 0.34, 9.6, cover, 0, 0.17, 0, bk);
    var pages = instanced(46);
    for (var p = 0; p < 46; p++) {
      var side = p < 23 ? -1 : 1, q = p % 23;
      put(pages, p, side * (2.95 - q * 0.004), 0.37 + q * 0.05, 0, 5.62 - q * 0.008, 0.045, 8.9);
      tmpC.set(q === 22 ? 0xffffff : COL.clay).offsetHSL(0, 0, q === 22 ? 0 : (r() - 0.5) * 0.08);
      pages.setColorAt(p, tmpC);
    }
    bk.add(pages);
    [-1, 1].forEach(function (side) {
      for (var l = 0; l < 6; l++) {
        var w = l === 5 ? 2.6 : 4.3;
        box(w, 0.05, 0.38, M.steel, side * 2.95 - (4.3 - w) / 2, 1.52, -3.1 + l * 1.25, bk).castShadow = false;
      }
    });
    book.add(bk);
  })();
  function tilePos(i) {
    var c = i % TILE.cols, r = Math.floor(i / TILE.cols);
    return [ST.s1 + (c - 11) * TILE.dx, -7.4 - r * TILE.dz, c];
  }
  var cS1 = new THREE.Color(COL.s1), cS1l = new THREE.Color(COL.s1l);
  // wave: a search passing over the field. cA / cB: each search's candidates lift.
  // win: the reranker's choice. appear: seconds since the chunks started to be laid out.
  function drawTiles(wave, cA, cB, win, appear) {
    for (var i = 0; i < TILE.n; i++) {
      var p = tilePos(i), h = TILE.h, col = tileBase[i], k = 1;
      if (appear < 50) k = sstep(0.5 + i * 0.0052, 0.85 + i * 0.0052, appear);
      if (wave > -4 && wave < TILE.cols + 4) h += 0.7 * Math.exp(-Math.pow(p[2] - wave, 2) / 3.2);
      if (i === WIN) {
        var c = Math.max(cA, cB);
        h += c * 1.5 + win * 3.4;
        tmpC.copy(col).lerp(cS1l, c).lerp(cS1, win);
        col = tmpC;
      } else {
        var a = CAND_A.indexOf(i) >= 0, b = CAND_B.indexOf(i) >= 0;
        if (a || b) {
          var c2 = a ? cA : cB;
          h += c2 * (1.5 - 1.05 * win);
          tmpC.copy(col).lerp(cS1l, c2 * (1 - 0.5 * win));
          col = tmpC;
        }
      }
      var hh = Math.max(0.0001, h * k), ww = k > 0.001 ? 1 : 0.0001;
      put(tiles, i, p[0], hh / 2, p[1], TILE.w * ww, hh, TILE.d * ww);
      tiles.setColorAt(i, col);
    }
    tiles.instanceMatrix.needsUpdate = true;
    tiles.instanceColor.needsUpdate = true;
  }

  // ---------- Stage 2: the yard. 7 statistics tables and 5 code tables ----------
  var s2 = group('s2');
  var yard, yardHot = [], yardBase = [];
  (function () {
    var r = rng(3), list = [];
    var stacks = [];
    [-13.5, -4.5, 4.5, 13.5].forEach(function (dx) { stacks.push([dx, -27.5]); });
    [-9, 0, 9].forEach(function (dx) { stacks.push([dx, -16]); });
    stacks.forEach(function (s, si) {
      for (var row = 0; row < 3; row++) for (var t = 0; t < 4; t++) {
        list.push({ x: ST.s2 + s[0], y: CH / 2 + t * (CH + 0.07), z: s[1] + (row - 1) * (CW + 0.24), hot: si === 5, tier: t });
      }
    });
    [-13, -6.5, 0, 6.5, 13].forEach(function (dx) {
      list.push({ x: ST.s2 + dx, y: CH / 2, z: -8.4, hot: false, tier: 0 });
    });
    yard = instanced(list.length);
    list.forEach(function (c, i) {
      put(yard, i, c.x, c.y, c.z, CL, CH, CW);
      tmpC.set(COL.clay).offsetHSL(0, 0, (r() - 0.5) * 0.05);
      yardBase.push(tmpC.clone());
      yard.setColorAt(i, tmpC);
      if (c.hot) yardHot.push({ i: i, tier: c.tier });
    });
    s2.add(yard);
  })();
  var cS2 = new THREE.Color(COL.s2);
  function drawYard(fn) {
    yardHot.forEach(function (h) {
      tmpC.copy(yardBase[h.i]).lerp(cS2, fn(h.tier));
      yard.setColorAt(h.i, tmpC);
    });
    yard.instanceColor.needsUpdate = true;
  }

  // ---------- Stage 3: the inspection gate, one lamp per check ----------
  var s3 = group('s3');
  var gateMat = mat(COL.clay), lamps = [];
  var cClay = new THREE.Color(COL.clay), cS3 = new THREE.Color(COL.s3), cInk = new THREE.Color(COL.ink);
  var cWhite = new THREE.Color(0xffffff), cWarn = new THREE.Color(COL.warn), cOff = new THREE.Color(COL.off), cBase = new THREE.Color(0x4A4A4A);
  (function () {
    var x = ST.s3, H = 12, X = 6.2, Z = 3.4;
    [-X, X].forEach(function (dx) {
      box(1.0, H, 1.0, gateMat, x + dx, H / 2, -Z, s3);
      box(1.0, H, 1.0, gateMat, x + dx, H / 2, Z, s3);
      box(1.1, 1.1, Z * 2 + 1.0, gateMat, x + dx, H + 0.1, 0, s3);
    });
    box(X * 2, 0.7, 0.7, gateMat, x, H + 0.1, -Z, s3);
    box(X * 2, 3.0, 0.7, gateMat, x, H - 1.0, Z, s3);
    for (var i = 0; i < 3; i++) {
      var lm = mat(COL.ink, { emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.5 });
      lamps.push(box(2.5, 1.9, 0.4, lm, x - 3.4 + i * 3.4, H - 1.0, Z + 0.5, s3));
    }
  })();
  // ---------- Answer: one 12-row table ----------
  var ans = group('ans');
  var ANS = { z: -15.5, k: 1.3 };
  (function () {
    var g = new THREE.Group(), t = instanced(39), n = 0;
    g.position.set(ST.ans, 0, ANS.z);
    g.scale.setScalar(ANS.k);
    box(11.4, 0.3, 11.6, M.clay, 0, 0.15, 0, g);
    var cols = [[-3.9, 1.7], [-0.6, 4.1], [3.55, 3.5]];
    for (var row = 0; row < 13; row++) cols.forEach(function (c, ci) {
      put(t, n, c[0], 0.42, 5.0 - row * 0.82, c[1], 0.24, 0.6);
      tmpC.set(row === 0 ? COL.ink : ci === 0 ? COL.steel : COL.clay2);
      t.setColorAt(n++, tmpC);
    });
    g.add(t);
    ans.add(g);
  })();

  // ---------- the TEU example: a 20-foot and a 40-foot container, with 20-foot rulers ----------
  var teu = group('teu');
  var T0 = { x: -70, z: -44 };
  (function () {
    var m = mat(COL.s1, { roughness: 0.72 });
    box(CL, CH, CW, m, T0.x - 7.6, CH / 2, T0.z, teu);
    box(12.19, CH, CW, m, T0.x + 5.4, CH / 2, T0.z, teu);
    [T0.x - 7.6, T0.x + 5.4 - 3.065, T0.x + 5.4 + 3.065].forEach(function (x) {
      box(CL - 0.22, 0.12, 0.55, M.ink, x, 0.06, T0.z + 2.7, teu);
    });
  })();

  // ---------- the 1,000 question-SQL pairs, one cube each ----------
  var pairs = group('pairs');
  var PN = 1000, PP = 1.32, P0 = { x: 100, z: -260 };
  var cubes = instanced(PN, mat(0xffffff, { roughness: 0.8 }));
  pairs.add(cubes);
  var pcx = new Float32Array(PN), pcz = new Float32Array(PN), pch = new Float32Array(PN), pcs = new Float32Array(PN);
  var pr = new Float32Array(PN), pg = new Float32Array(PN), pb = new Float32Array(PN);
  var CT = { x: 0, z: 0, h: 1, s: 1, c: cS2 };
  var cubeLayout = 'sources', cubeSnap = true;
  // Where cube i belongs in each arrangement:
  //   sources  827 variations | 173 new
  //   split    600 training | 200 validation | 200 test (8 empty columns between sets)
  //   match    the 200 test questions twice: base model, then with the adapter. Raised = match.
  function cubeTarget(layout, i, st) {
    var o = CT, col, row;
    o.h = 1; o.s = 1; o.c = cS2;
    if (layout === 'match') {
      if (i >= 400) { o.s = 0; o.x = pcx[i]; o.z = pcz[i]; return o; }
      var second = i >= 200, j = second ? i - 200 : i, c0 = Math.floor(j / 10);
      col = c0 + (second ? 26 : 0);
      o.x = (col - 22.5) * PP;
      o.z = (j % 10 - 4.5) * PP;
      var hit = j < (second ? 178 : 126), t0 = second ? 2.3 : 0.8;
      var u = hit ? sstep(t0 + c0 * 0.035, t0 + 0.4 + c0 * 0.035, st) : 0;
      o.h = 0.3 + 1.5 * u;
      o.c = tmpC2.copy(cOff).lerp(second ? cS2 : cBase, u);
      return o;
    }
    if (layout === 'split') {
      col = i < 600 ? Math.floor(i / 20) : i < 800 ? 38 + Math.floor((i - 600) / 20) : 56 + Math.floor((i - 800) / 20);
      row = i % 20;
      o.x = (col - 32.5) * PP;
    } else {
      col = i < 827 ? Math.floor(i / 20) : 46 + Math.floor((i - 827) / 20);
      row = i < 827 ? i % 20 : (i - 827) % 20;
      o.x = (col - 27) * PP;
    }
    o.z = (row - 9.5) * PP;
    return o;
  }
  function drawCubes(st, dt) {
    var k = cubeSnap ? 1 : 1 - Math.exp(-4.6 * dt);
    for (var i = 0; i < PN; i++) {
      var o = cubeTarget(cubeLayout, i, cubeSnap ? 0 : st);
      pcx[i] += (o.x - pcx[i]) * k;
      pcz[i] += (o.z - pcz[i]) * k;
      pch[i] += (o.h - pch[i]) * k;
      pcs[i] += (o.s - pcs[i]) * k;
      pr[i] += (o.c.r - pr[i]) * k;
      pg[i] += (o.c.g - pg[i]) * k;
      pb[i] += (o.c.b - pb[i]) * k;
      var s = pcs[i] > 0.01 ? pcs[i] : 0.0001, h = Math.max(0.0001, pch[i] * s);
      put(cubes, i, P0.x + pcx[i], h / 2, P0.z + pcz[i], s, h, s);
      tmpC.setRGB(pr[i], pg[i], pb[i]);
      cubes.setColorAt(i, tmpC);
    }
    cubeSnap = false;
    cubes.instanceMatrix.needsUpdate = true;
    cubes.instanceColor.needsUpdate = true;
  }

  var groups = { ship: ship, crane: crane, book: book, s1: s1, s2: s2, s3: s3, ans: ans, teu: teu, pairs: pairs, marks: marks };

  // ---------- camera poses ----------
  // tx,ty,tz: the point looked at. ox,oy: where that point sits on the slide, in px from centre.
  var POSE = {
    title: { tx: 62, ty: 0, tz: -6, dist: 330, pitch: 19, yaw: -30, ox: 150, oy: 300, fogN: 360, fogF: 760, sh: 150 },
    ask:   { tx: 0, ty: 3, tz: 0, dist: 105, pitch: 20, yaw: -32, ox: 470, oy: 270, fogN: 200, fogF: 440, sh: 46 },
    yard:  { tx: 100, ty: 3, tz: -16, dist: 200, pitch: 38, yaw: -30, ox: 535, oy: 180, fogN: 320, fogF: 620, sh: 70 },
    wide:  { tx: 78, ty: 0, tz: -6, dist: 310, pitch: 28, yaw: -5, ox: 0, oy: 12, fogN: 470, fogF: 900, sh: 150 },
    v1a:   { tx: 56, ty: 0, tz: -17, dist: 160, pitch: 36, yaw: -24, ox: 120, oy: 318, fogN: 260, fogF: 480, sh: 60 },
    v1b:   { tx: 60, ty: 0, tz: -17, dist: 150, pitch: 38, yaw: -24, ox: 440, oy: 90, fogN: 260, fogF: 480, sh: 60 },
    teu:   { tx: -70.6, ty: 1.3, tz: -44, dist: 74, pitch: 18, yaw: -24, ox: 0, oy: 280, fogN: 140, fogF: 300, sh: 34 },
    v2:    { tx: 100, ty: 3, tz: -16, dist: 230, pitch: 34, yaw: -30, ox: 600, oy: 130, fogN: 360, fogF: 680, sh: 70 },
    cubes: { tx: 100, ty: 0, tz: -260, dist: 200, pitch: 36, yaw: -12, ox: 0, oy: 290, fogN: 340, fogF: 640, sh: 76 },
    cubes2: { tx: 100, ty: 0, tz: -260, dist: 228, pitch: 36, yaw: -12, ox: 0, oy: 270, fogN: 380, fogF: 700, sh: 84 },
    v3:    { tx: 134, ty: 5.2, tz: 0, dist: 118, pitch: 20, yaw: -32, ox: 570, oy: 120, fogN: 220, fogF: 460, sh: 54 },
    match: { tx: 100, ty: 0, tz: -260, dist: 150, pitch: 34, yaw: -12, ox: 0, oy: 280, fogN: 280, fogF: 520, sh: 60 },
    close: { tx: 160, ty: 1.5, tz: -3, dist: 96, pitch: 24, yaw: -34, ox: 420, oy: 250, fogN: 240, fogF: 480, sh: 46 }
  };
  var NONE = { ship: 0, crane: 0, book: 0, s1: 0, s2: 0, s3: 0, ans: 0, teu: 0, pairs: 0, marks: 0 };
  function only() { var o = {}; for (var n in NONE) o[n] = 0; for (var i = 0; i < arguments.length; i++) o[arguments[i]] = 1; return o; }
  // hole: [centre x, centre y, radius x, radius y] in stage px. The model shows only inside it,
  // so the 3D never runs behind the sentence. stage: the band this slide adds to the question.
  // intro: a stage's first slide opens on the whole map for that many seconds, with only that
  // stage in colour, and then moves in. It is how the audience sees where the stage sits.
  var MAP = { pose: 'wide', show: only('crane', 'book', 's1', 's2', 's3', 'ans', 'marks'), hole: [960, 470, 1600, 430] };
  var SLIDES = {
    'title':    { pose: 'title', qx: ST.ask, show: only('ship', 'crane', 'book', 's1', 's2', 's3', 'ans', 'marks'), glow: 1, drift: 1, water: 1 },
    'question': { pose: 'ask', qx: ST.ask, show: NONE, glow: 0, hole: [1420, 810, 600, 300] },
    'stages':   { pose: 'wide', qx: ST.ask, show: MAP.show, glow: 1, hole: MAP.hole },
    'route':    { pose: 'wide', qx: ST.ask, show: MAP.show, glow: 0, route: true, hole: MAP.hole },
    'handbook': { pose: 'v1a', qx: ST.s1, noq: 1, show: only('s1', 'book'), glow: 0, intro: 2.4, introGlow: [1, 0, 0], stage: 1, hole: [1000, 790, 960, 380] },
    'search':   { pose: 'v1b', qx: ST.s1, noq: 1, show: only('s1'), glow: 0, tiles: 'search', hole: [1400, 660, 580, 440] },
    'teu':      { pose: 'teu', qx: ST.s1, show: only('teu'), glow: 0, hole: [960, 810, 940, 330] },
    'data':     { pose: 'yard', qx: ST.s2, noq: 1, show: only('s2'), glow: 0, intro: 2.4, introGlow: [0, 1, 0], stage: 2, hole: [1440, 700, 540, 430] },
    'sql':      { pose: 'v2', qx: ST.s2, noq: 1, show: only('s2'), glow: [0, 1, 0], hole: [1560, 660, 420, 420] },
    'pairs':    { pose: 'cubes', qx: ST.s2, show: only('pairs'), glow: 0, cubes: 'sources' },
    'split':    { pose: 'cubes2', qx: ST.s2, show: only('pairs'), glow: 0, cubes: 'split' },
    'checks':   { pose: 'v3', qx: ST.s3, show: only('s3'), glow: 0, intro: 2.4, introGlow: [0, 0, 1], stage: 3, gate: 'checks', hole: [1520, 650, 420, 440] },
    'match':    { pose: 'match', qx: ST.ans, show: only('pairs'), glow: 0, cubes: 'match' }
  };
  var HIDDEN = { hidden: true };

  var cam = {}, camT = POSE.title;
  for (var k0 in POSE.title) cam[k0] = POSE.title[k0];
  var state = { id: 'title', cfg: SLIDES.title, t0: performance.now(), hiddenAt: 0, qx: ST.ask, g: [1, 1, 1], w: 1, intro: 0,
    cx: ST.sup, lift: 0, hold: 0, qk: 1, ph: '', lit: '' };
  var scrim = document.getElementById('scrim');
  var anchorsEl = document.getElementById('anchors');

  // ---------- labels pinned to the model ----------
  function blockX(col, cols) { return P0.x + (col - cols) * PP; }
  var ANCHOR = {
    askG: new THREE.Vector3(ST.ask, 0, 4.4),
    supG: new THREE.Vector3(ST.sup, 0, 4.4),
    s1G: new THREE.Vector3(ST.s1, 0, 4.4),
    s2G: new THREE.Vector3(ST.s2, 0, 4.4),
    s3G: new THREE.Vector3(ST.s3, 0, 4.4),
    yardStat: new THREE.Vector3(ST.s2 - 4.5, 11.2, -27.5),
    yardCode: new THREE.Vector3(ST.s2 + 13, 2.9, -8.4),
    qTop: new THREE.Vector3(ST.ask, QTOP + 0.6, 0),
    ansTop: new THREE.Vector3(ST.ans, 0.8, ANS.z - 5.8 * ANS.k - 0.8),
    craneTop: new THREE.Vector3(ST.sup, CRANE_H + 2.4, 0),
    pagesTop: new THREE.Vector3(BOOK.x, 2.2, BOOK.z),
    tilesTop: new THREE.Vector3(ST.s1, 0.8, -34.4),
    winTop: new THREE.Vector3(ST.s1 + 1.5, 5.6, -19.1),
    teu20: new THREE.Vector3(T0.x - 7.6, CH + 0.4, T0.z),
    teu40: new THREE.Vector3(T0.x + 5.4, CH + 0.4, T0.z),
    pairsA: new THREE.Vector3(blockX(20.5, 27), 1.2, P0.z - 10.4 * PP),
    pairsB: new THREE.Vector3(blockX(50, 27), 1.2, P0.z - 10.4 * PP),
    splitA: new THREE.Vector3(blockX(14.5, 32.5), 1.2, P0.z - 10.4 * PP),
    splitB: new THREE.Vector3(blockX(42.5, 32.5), 1.2, P0.z - 10.4 * PP),
    splitC: new THREE.Vector3(blockX(60.5, 32.5), 1.2, P0.z - 10.4 * PP),
    matchA: new THREE.Vector3(blockX(9.5, 22.5), 2, P0.z - 5.4 * PP),
    matchB: new THREE.Vector3(blockX(35.5, 22.5), 2, P0.z - 5.4 * PP)
  };
  var labels = Array.prototype.slice.call(document.querySelectorAll('.anchor'));
  var v3 = new THREE.Vector3();
  function placeLabels() {
    for (var i = 0; i < labels.length; i++) {
      var el = labels[i];
      if (el.dataset.for !== state.id) continue;
      var a = ANCHOR[el.dataset.anchor];
      if (!a) continue;
      v3.copy(a).project(camera);
      var x = (v3.x * 0.5 + 0.5) * 1920, y = (-v3.y * 0.5 + 0.5) * 1080;
      if (el.dataset.y) {
        var ly = +el.dataset.y;
        el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + ly + 'px)';
        el.style.setProperty('--lead', Math.max(0, ly - y).toFixed(1) + 'px');
      } else {
        el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
      }
    }
  }

  // ---------- slide changes ----------
  // What is in view right now: the whole map while a stage slide opens, then the slide itself.
  function view() { return state.intro ? MAP : state.cfg; }
  function glowOf(i) {
    var cfg = state.cfg, gl = state.intro ? cfg.introGlow : cfg.glow;
    if (cfg.route) return RO.on[i];
    if (gl && gl.length) return gl[i];
    return gl === 1 ? 1 : 0;
  }
  function applyView(soft) {
    var v = view(), hl = v.hole;
    camT = POSE[v.pose];
    if (!scrim) return;
    if (!hl) { scrim.style.opacity = 0; return; }
    if (soft) scrim.style.transition = 'opacity .6s ease';
    scrim.style.left = (hl[0] - hl[2]) + 'px';
    scrim.style.top = (hl[1] - hl[3]) + 'px';
    scrim.style.width = (hl[2] * 2) + 'px';
    scrim.style.height = (hl[3] * 2) + 'px';
    scrim.style.opacity = 1;
    if (soft) { void scrim.offsetWidth; scrim.style.transition = ''; }
  }
  api.setSlide = function (id) {
    var cfg = SLIDES[id] || HIDDEN;
    var wasHidden = !!state.cfg.hidden;
    state.id = id;
    state.t0 = performance.now();
    state.cfg = cfg;
    if (!cfg.route) { setPhase(''); setLit(null); }
    if (cfg.hidden) {
      state.intro = 0;
      state.hiddenAt = state.t0;
      canvas.style.opacity = 0;
      if (scrim) scrim.style.opacity = 0;
    } else {
      state.intro = cfg.intro && !reduce ? 1 : 0;
      canvas.style.opacity = 1;
      if (cfg.cubes) {
        if (wasHidden || pairs.userData.grow < 0.02) cubeSnap = true;
        cubeLayout = cfg.cubes;
      }
      applyView(wasHidden);
      if (wasHidden || reduce || api.first) snap();
      api.first = false;
    }
    for (var i = 0; i < labels.length; i++) labels[i].classList.toggle('on', labels[i].dataset.for === id);
  };
  api.first = true;
  function snap() {
    var cfg = state.cfg, v = view();
    for (var k in camT) cam[k] = camT[k];
    state.qx = cfg.qx;
    state.cx = cfg.qx > ST.sup + 1 ? cfg.qx : ST.sup; state.lift = 0; state.hold = 0; state.qk = cfg.noq && !state.intro ? 0 : 1;
    for (var n in groups) groups[n].userData.grow = v.show[n];
    state.w = cfg.water ? 1 : 0;
    for (var i = 0; i < 3; i++) state.g[i] = glowOf(i);
    for (var b = 0; b < 3; b++) bands[b].userData.k = bandTarget(b, 0) ? 1 : 0;
  }
  api.resize = function (w, h) {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(Math.max(2, w), Math.max(2, h), false);
  };

  // ---------- the Supervisor's routes, played on one slide ----------
  // One run: the question rolls in under the crane, the crane lifts it, carries it to each stop
  // in turn (lower, the stage works, lift) and sets it down as the answer. Returns when it ends.
  var STOPX = [ST.s1, ST.s2, ST.s3];
  var RO = { cx: ST.sup, qx: ST.ask, lift: 0, hold: 0, qk: 1, on: [0, 0, 0], lamp: [0, 0, 0], done: 0, home: 0, ph: 'a' };
  function runQuestion(t, stops, o) {
    var T = 0.3, cx = ST.sup, from = ST.sup, lift, d, dn, up;
    o.on[0] = o.on[1] = o.on[2] = 0;
    o.lamp[0] = o.lamp[1] = o.lamp[2] = 0;
    var roll = sstep(T, T + 0.7, t); T += 0.7;
    var grab = sstep(T, T + 0.25, t); T += 0.25;
    lift = sstep(T, T + 0.3, t); T += 0.3;
    for (var i = 0; i < stops.length; i++) {
      var k = stops[i], nx = STOPX[k];
      d = 0.45 + Math.abs(nx - from) / 140;
      cx += (nx - cx) * sstep(T, T + d, t); T += d;
      dn = sstep(T, T + 0.25, t); T += 0.25;
      o.on[k] = sstep(T, T + 0.3, t);
      if (k === 2) for (var l = 0; l < 3; l++) o.lamp[l] = sstep(T + 0.05 + l * 0.28, T + 0.3 + l * 0.28, t);
      T += k === 2 ? 1.0 : 0.55;
      up = sstep(T, T + 0.25, t); T += 0.25;
      lift += up - dn;
      from = nx;
    }
    d = 0.45 + Math.abs(ST.ans - from) / 140;
    cx += (ST.ans - cx) * sstep(T, T + d, t); T += d;
    dn = sstep(T, T + 0.25, t); T += 0.25;
    lift -= dn;
    var let_go = sstep(T, T + 0.25, t); T += 0.25;
    o.done = sstep(T - 0.15, T + 0.25, t);
    o.home = sstep(T, T + 1.0, t); T += 1.0;                     // the crane goes back to its post
    o.qx = roll < 1 ? ST.ask + (ST.sup - ST.ask) * roll : cx;
    o.cx = cx + (ST.sup - cx) * o.home;
    o.lift = Math.max(0, lift);
    o.hold = grab * (1 - let_go);
    o.qk = 1;
    return T;
  }
  // First a question about a term (handbook only), then the analyst's request (every station).
  var END_A = runQuestion(0, [0], RO), RB = END_A + 1.1;
  function routeAt(t) {
    var o = RO;
    if (t < RB) {
      runQuestion(t, [0], o);
      var out = sstep(END_A + 0.6, END_A + 1.0, t);
      o.ph = t < END_A + 0.6 ? 'a' : 'x';
      o.qk = 1 - out; o.done *= 1 - out; o.home *= 1 - out; o.on[0] *= 1 - out;
    } else {
      runQuestion(t - RB, [0, 1, 2], o);
      o.ph = 'b';
      o.qk = sstep(0, 0.3, t - RB);
    }
    return o;
  }
  function setPhase(ph) {
    if (state.ph === ph) return;
    state.ph = ph;
    if (!anchorsEl) return;
    if (ph) anchorsEl.setAttribute('data-ph', ph); else anchorsEl.removeAttribute('data-ph');
  }
  // which stations the question has reached, for the labels
  function setLit(o) {
    var s = o ? (o.on[0] > 0.5 ? '1 ' : '') + (o.on[1] > 0.5 ? '2 ' : '') + (o.on[2] > 0.5 ? '3 ' : '') + (o.done * o.home > 0.4 ? 'A' : '') : '';
    if (state.lit === s) return;
    state.lit = s;
    if (anchorsEl) anchorsEl.setAttribute('data-on', s);
  }

  var BAND_AT = [ST.s1, ST.s2, ST.s3], BAND_DELAY = [1.1, 1.1, 1.1];
  function bandTarget(b, st) {
    var cfg = state.cfg;
    if (cfg.route) return RO.on[b] > 0.5;
    if (cfg.stage === b + 1) return st > BAND_DELAY[b];
    return state.qx > BAND_AT[b] - 1.5;
  }

  // ---------- frame ----------
  var last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    var cfg = state.cfg;
    if (cfg.hidden) { if (now - state.hiddenAt > 900) return; cfg = null; }
    var st = reduce ? 99 : (now - state.t0) / 1000;
    var live = cfg || {};
    if (cfg && state.intro && st >= cfg.intro) { state.intro = 0; applyView(false); }
    var v = cfg ? view() : null;
    var R = cfg && cfg.route ? routeAt(st) : null;

    // camera
    for (var k in camT) cam[k] = damp(cam[k], camT[k], 3.1, dt);
    var yaw = cam.yaw, tx = cam.tx;
    if (live.drift && !reduce) yaw += Math.sin(now / 5200) * 1.1;
    var p = cam.pitch * DEG, y = yaw * DEG;
    camera.position.set(tx + cam.dist * Math.cos(p) * Math.sin(y), cam.ty + cam.dist * Math.sin(p), cam.tz + cam.dist * Math.cos(p) * Math.cos(y));
    camera.lookAt(tx, cam.ty, cam.tz);
    camera.setViewOffset(1920, 1080, -cam.ox, -cam.oy, 1920, 1080);
    camera.updateMatrixWorld();
    scene.fog.near = cam.fogN;
    scene.fog.far = cam.fogF;
    sun.target.position.set(tx, 0, cam.tz);
    sun.position.set(tx - 170, 300, cam.tz + 150);
    var sc = sun.shadow.camera, h = cam.sh;
    if (Math.abs(sc.right - h) > 0.01) { sc.left = -h; sc.right = h; sc.top = h; sc.bottom = -h; sc.updateProjectionMatrix(); }

    if (cfg) {
      // the question container, and the crane that carries it
      if (R) {
        state.qx = R.qk < 0.02 ? ST.ask : R.qx;
        state.cx = R.cx; state.lift = R.lift; state.hold = R.hold;
        state.qk = damp(state.qk, R.qk, 16, dt);
      } else {
        // elsewhere the crane waits at its post, or stands over the station the slide is about
        state.qx = damp(state.qx, cfg.qx, 2.6, dt);
        state.cx = cfg.qx > ST.sup + 1 ? state.qx : damp(state.cx, ST.sup, 4, dt);
        state.lift = damp(state.lift, 0, 6, dt);
        state.hold = damp(state.hold, Math.abs(state.qx - state.cx) < 5 ? 1 : 0, 5, dt);
        state.qk = damp(state.qk, cfg.noq && !state.intro ? 0 : 1, 7, dt);   // close-ups of a station leave the question out
      }
      setPhase(R ? R.ph : '');
      setLit(R);
      // stations rise from the quay when a slide needs them
      for (var n in groups) {
        var gr = groups[n];
        gr.userData.grow = damp(gr.userData.grow, R && n === 'ans' ? R.done : v.show[n], R ? 9 : 4.2, dt);
        gr.visible = gr.userData.grow > 0.004;
        gr.scale.y = Math.max(0.0001, gr.userData.grow);
      }
      state.w = damp(state.w, cfg.water ? 1 : 0, 4.2, dt);
      // stage colour
      for (var i = 0; i < 3; i++) state.g[i] = damp(state.g[i], glowOf(i), 4, dt);
    }
    water.material.opacity = state.w;
    water.visible = quay.visible = state.w > 0.01;
    quay.scale.y = Math.max(0.0001, state.w);
    qc.position.set(state.qx, state.lift * CARRY, 0);
    qc.scale.setScalar(Math.max(0.0001, QS * state.qk));
    for (var b = 0; b < 3; b++) {
      var bd = bands[b];
      if (cfg) bd.userData.k = damp(bd.userData.k, bandTarget(b, st) ? 1 : 0, 7, dt);
      var s = 0.9 + 0.1 * bd.userData.k;
      bd.scale.set(0.92, (CH + 0.2) * s, (CW + 0.2) * s);
      bd.visible = bd.userData.k > 0.02;
    }

    // crane: the spreader comes down onto the question, and stays on it while it is carried
    crane.position.x = state.cx;
    var grip = QTOP + 0.25 + state.lift * CARRY;
    spreader.position.y = SPREAD_UP + (grip - SPREAD_UP) * state.hold;
    cable.scale.y = Math.max(0.01, CRANE_H - 0.3 - spreader.position.y);
    cable.position.y = (CRANE_H - 0.3 + spreader.position.y) / 2;

    // stage 1: a plain field, or the two searches and the reranker's choice
    if (s1.visible) {
      if (live.tiles === 'search') {
        var ss = st - 0.6;
        var w1 = -4 + sstep(0.5, 1.6, ss) * (TILE.cols + 8), w2 = -4 + sstep(1.9, 3.0, ss) * (TILE.cols + 8);
        drawTiles(ss < 1.75 ? w1 : w2, sstep(1.1, 1.6, ss), sstep(2.5, 3.0, ss), sstep(3.6, 4.3, ss), 99);
      } else drawTiles(-9, 0, 0, state.g[0], 99);
    }
    // the handbook's cover is grey on the routing slide until the question reaches it
    bookCover.color.copy(cOff).lerp(cS1, live.route ? state.g[0] : 1);
    // stage 2: the table the query reads
    if (s2.visible) drawYard(function () { return state.g[1]; });
    // stage 3: three checks, one lamp each, lit as the rows on the slide arrive
    if (s3.visible) {
      var checks = live.gate === 'checks' && !state.intro, T0 = (live.intro || 0) + 0.4;
      gateMat.color.copy(cClay).lerp(cS3, live.gate ? 1 : state.g[2]);
      for (var l = 0; l < 3; l++) {
        var lit = R ? R.lamp[l] : checks ? sstep(T0 + l * 0.9, T0 + 0.3 + l * 0.9, st) : live.gate ? 0 : state.g[2];
        var lm = lamps[l].material;
        lm.color.copy(cInk).lerp(cWhite, lit);
        lm.emissiveIntensity = 0.55 * lit;
      }
    }
    // the pairs: cubes regroup between arrangements
    if (pairs.visible || cubeSnap) drawCubes(st, dt);

    ANCHOR.qTop.x = state.qx;
    ANCHOR.qTop.y = QTOP + 0.6 + state.lift * CARRY;
    ANCHOR.craneTop.x = state.cx;
    placeLabels();
    renderer.render(scene, camera);
  }

  drawTiles(-9, 0, 0, 1, 99);
  drawYard(function () { return 1; });
  drawCubes(0, 0);
  requestAnimationFrame(frame);

  // for tuning poses from the console
  api._ = { POSE: POSE, SLIDES: SLIDES, MAP: MAP, cam: cam, state: state, ANCHOR: ANCHOR, groups: groups, hole: function (h) { state.cfg.hole = h; applyView(false); }, set: function (o) { for (var k in o) { cam[k] = o[k]; camT[k] = o[k]; } } };
})();

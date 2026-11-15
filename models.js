/* ============================================================
   models.js — Three.js hero craft + holographic project pods
   Depends on three.min.js (r128). Exposes window.PortfolioModels.
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasWebGL = (function () {
    try {
      var c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) { return false; }
  })();

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ------------------------------------------------------------
     HERO — interactive satellite
     ------------------------------------------------------------ */
  function initHero() {
    var canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    var frame = canvas.parentElement;

    if (!window.THREE || !hasWebGL) { heroFallback(canvas); return; }

    var renderer, scene, camera, craft, stars, ringGroup, flameOuter, flameInner, dishGroup, orbiters = [];
    var raycaster = new THREE.Raycaster();
    var w = 320, h = 320;
    var visible = true, boostUntil = 0, boostTag = document.getElementById('boost-tag');

    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) { heroFallback(canvas); return; }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    if ('outputEncoding' in renderer) renderer.outputEncoding = THREE.sRGBEncoding;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(42, 1, 0.1, 120);
    camera.position.set(0, 0.25, 9.6);

    scene.add(new THREE.AmbientLight(0xffffff, 1.45));
    var key = new THREE.DirectionalLight(0xffffff, 2.1); key.position.set(5, 6, 7); scene.add(key);
    var rim = new THREE.DirectionalLight(0x9aa4ff, 0.9); rim.position.set(-6, -3, -4); scene.add(rim);
    var warm = new THREE.PointLight(0xffd2a1, 0.8, 18); warm.position.set(3, -3, 3); scene.add(warm);

    craft = new THREE.Group();
    craft.scale.setScalar(1.02);
    scene.add(craft);

    /* materials */
    var hullMat = new THREE.MeshStandardMaterial({ color: 0x23261f, metalness: 0.65, roughness: 0.38 });
    var panelMat = new THREE.MeshStandardMaterial({ color: 0xe9e4d6, metalness: 0.25, roughness: 0.55 });
    var goldMat = new THREE.MeshStandardMaterial({ color: 0xf05223, metalness: 0.4, roughness: 0.5 });
    var cyanLine = new THREE.LineBasicMaterial({ color: 0x2b2e27, transparent: true, opacity: 0.5 });
    var gridLine = new THREE.LineBasicMaterial({ color: 0x4b4e43, transparent: true, opacity: 0.35 });

    /* body */
    var bodyGeo = new THREE.CylinderGeometry(0.62, 0.62, 2.1, 8, 1);
    var body = new THREE.Mesh(bodyGeo, hullMat);
    body.rotation.z = Math.PI / 2;
    craft.add(body);

    var bodyEdges = new THREE.LineSegments(new THREE.EdgesGeometry(bodyGeo), cyanLine);
    bodyEdges.rotation.z = Math.PI / 2;
    craft.add(bodyEdges);

    /* nose section */
    var noseGeo = new THREE.ConeGeometry(0.62, 0.85, 8);
    var nose = new THREE.Mesh(noseGeo, goldMat);
    nose.rotation.z = -Math.PI / 2;
    nose.position.x = 1.46;
    craft.add(nose);

    var collarGeo = new THREE.CylinderGeometry(0.64, 0.64, 0.12, 8);
    var collar = new THREE.Mesh(collarGeo, goldMat);
    collar.rotation.z = Math.PI / 2;
    collar.position.x = 1.02;
    craft.add(collar);

    /* solar wings */
    function panelGrid(pw, ph, cols, rows) {
      var pts = [];
      for (var i = 0; i <= cols; i++) {
        var x = -pw / 2 + (pw * i) / cols;
        pts.push(x, -ph / 2, 0, x, ph / 2, 0);
      }
      for (var j = 0; j <= rows; j++) {
        var y = -ph / 2 + (ph * j) / rows;
        pts.push(-pw / 2, y, 0, pw / 2, y, 0);
      }
      var g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      return new THREE.LineSegments(g, gridLine);
    }

    function buildWing(side) {
      var wing = new THREE.Group();
      var pw = 1.95, ph = 1.3, pz = 0.035;

      var panel = new THREE.Mesh(new THREE.BoxGeometry(pw, ph, 0.05), panelMat);
      wing.add(panel);

      var grid = panelGrid(pw * 0.94, ph * 0.9, 5, 4);
      grid.position.z = pz * side;
      wing.add(grid);

      var border = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(pw, ph, 0.05)), cyanLine
      );
      wing.add(border);

      /* wing strut */
      var strut = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.15, 6), goldMat);
      strut.rotation.x = Math.PI / 2;
      strut.position.z = (-side * (1.15 / 2)) + (side * 0.6);
      wing.add(strut);

      wing.position.z = side * 2.0;
      if (side < 0) wing.rotation.y = Math.PI;
      return wing;
    }
    craft.add(buildWing(1));
    craft.add(buildWing(-1));

    /* communications dish */
    dishGroup = new THREE.Group();
    var dishGeo = new THREE.SphereGeometry(0.56, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2.5);
    var dish = new THREE.Mesh(dishGeo, new THREE.MeshStandardMaterial({ color: 0xf4f0e4, metalness: 0.3, roughness: 0.45, side: THREE.DoubleSide }));
    dish.rotation.x = -Math.PI / 2.15;
    dishGroup.add(dish);
    var feed = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.62, 5), goldMat);
    feed.position.y = 0.27;
    dishGroup.add(feed);
    var feedTip = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), new THREE.MeshBasicMaterial({ color: 0xf05223 }));
    feedTip.position.y = 0.58;
    dishGroup.add(feedTip);
    dishGroup.position.set(0.25, 0.72, 0);
    craft.add(dishGroup);

    /* antenna */
    var antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.75, 5), goldMat);
    antenna.position.set(-0.55, 0.62, 0.2);
    craft.add(antenna);
    var antennaTip = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), new THREE.MeshBasicMaterial({ color: 0xf05223 }));
    antennaTip.position.set(-0.55, 1.0, 0.2);
    craft.add(antennaTip);

    /* ion thruster */
    var nozzle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.19, 0.36, 12, 1, true),
      new THREE.MeshStandardMaterial({ color: 0x2b2e27, metalness: 0.8, roughness: 0.35, side: THREE.DoubleSide })
    );
    nozzle.rotation.z = Math.PI / 2;
    nozzle.position.x = -1.22;
    craft.add(nozzle);

    var flameMatOuter = new THREE.MeshBasicMaterial({ color: 0xff5a2b, transparent: true, opacity: 0.55, blending: THREE.NormalBlending, depthWrite: false });
    flameOuter = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.0, 12, 1, true), flameMatOuter);
    flameOuter.rotation.z = Math.PI / 2;
    flameOuter.position.x = -1.78;
    craft.add(flameOuter);

    var flameMatInner = new THREE.MeshBasicMaterial({ color: 0xffb089, transparent: true, opacity: 0.95, blending: THREE.NormalBlending, depthWrite: false });
    flameInner = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.55, 10, 1, true), flameMatInner);
    flameInner.rotation.z = Math.PI / 2;
    flameInner.position.x = -1.55;
    craft.add(flameInner);

    var thrustLight = new THREE.PointLight(0xff5a2b, 1.0, 7);
    thrustLight.position.set(-2.0, 0, 0);
    craft.add(thrustLight);

    /* navigational blinkers */
    var blinkMat = new THREE.MeshBasicMaterial({ color: 0xf05223 });
    [[1.32, 0, 0], [-1.1, 0, 0.66], [-1.1, 0, -0.66]].forEach(function (p) {
      var light = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), blinkMat);
      light.position.set(p[0], p[1], p[2]);
      craft.add(light);
    });

    /* orbital rings */
    ringGroup = new THREE.Group();
    function ring(rx, ry, tiltX, tiltZ, color, opacity, dash) {
      var pts = [];
      for (var i = 0; i <= 140; i++) {
        var a = (i / 140) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * rx, Math.sin(a) * ry, 0));
      }
      var geo = new THREE.BufferGeometry().setFromPoints(pts);
      var mat = dash
        ? new THREE.LineDashedMaterial({ color: color, transparent: true, opacity: opacity, dashSize: 0.12, gapSize: 0.14 })
        : new THREE.LineBasicMaterial({ color: color, transparent: true, opacity: opacity });
      var line = new THREE.Line(geo, mat);
      if (dash) line.computeLineDistances();
      line.rotation.x = tiltX;
      line.rotation.z = tiltZ;
      ringGroup.add(line);
      return line;
    }
    ring(3.3, 1.15, 1.28, 0.18, 0x2f4bff, 0.38, true);
    ring(2.65, 2.65, 1.48, -0.35, 0x2b2e27, 0.22, false);

    function addOrbiter(radius, speed, color, size) {
      var pivot = new THREE.Group();
      var dot = new THREE.Mesh(new THREE.SphereGeometry(size, 10, 10), new THREE.MeshBasicMaterial({ color: color }));
      dot.position.x = radius;
      pivot.add(dot);
      pivot.rotation.z = Math.random() * Math.PI;
      pivot.rotation.y = Math.random() * Math.PI;
      ringGroup.add(pivot);
      orbiters.push({ pivot: pivot, speed: speed });
    }
    addOrbiter(3.3, 0.42, 0x0d7a4f, 0.055);
    addOrbiter(2.65, -0.3, 0xf05223, 0.045);
    addOrbiter(2.9, 0.24, 0x2f4bff, 0.04);
    scene.add(ringGroup);

    /* starfield */
    function starfield(count, inner, outer, size, color, opacity) {
      var positions = new Float32Array(count * 3);
      for (var i = 0; i < count; i++) {
        var r = inner + Math.random() * (outer - inner);
        var theta = Math.random() * Math.PI * 2;
        var phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi);
      }
      var g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      var m = new THREE.PointsMaterial({ color: color, size: size, transparent: true, opacity: opacity, depthWrite: false });
      return new THREE.Points(g, m);
    }
    stars = starfield(760, 9, 34, 0.04, 0x3f4238, 0.3);
    scene.add(stars);
    var stars2 = starfield(200, 8, 26, 0.055, 0x2f4bff, 0.35);
    scene.add(stars2);

    /* nebula glow sprite */
    (function () {
      var c = document.createElement('canvas');
      c.width = c.height = 256;
      var ctx = c.getContext('2d');
      var grd = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
      grd.addColorStop(0, 'rgba(240,82,35,0.1)');
      grd.addColorStop(0.45, 'rgba(21,23,19,0.035)');
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, 256, 256);
      var tex = new THREE.CanvasTexture(c);
      var sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      sprite.scale.set(10, 10, 1);
      sprite.position.z = -5;
      scene.add(sprite);
    })();

    /* sizing */
    function resize() {
      var rect = frame.getBoundingClientRect();
      w = Math.max(240, rect.width);
      h = Math.max(240, rect.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    if (window.ResizeObserver) new ResizeObserver(resize).observe(frame);
    else window.addEventListener('resize', resize);

    /* pointer + drag */
    var pointer = { x: 0, y: 0 };
    var smooth = { x: 0, y: 0 };
    var dragRotY = 0, dragRotX = 0;
    var dragging = false, moved = 0, lastX = 0, lastY = 0, downX = 0, downY = 0;
    var autoSpin = 0.9;

    window.addEventListener('pointermove', function (e) {
      var nx = (e.clientX / window.innerWidth) * 2 - 1;
      var ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointer.x = clamp(nx, -1, 1);
      pointer.y = clamp(ny, -1, 1);
    }, { passive: true });

    canvas.addEventListener('pointerdown', function (e) {
      dragging = true;
      moved = 0;
      lastX = downX = e.clientX;
      lastY = downY = e.clientY;
      canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
      document.body.classList.add('cursor-drag');
    });

    canvas.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastX;
      var dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      moved += Math.abs(dx) + Math.abs(dy);
      dragRotY += dx * 0.0075;
      dragRotX = clamp(dragRotX + dy * 0.005, -0.55, 0.55);
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      document.body.classList.remove('cursor-drag');
      if (moved < 8) {
        var rect = canvas.getBoundingClientRect();
        var ndc = new THREE.Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
        raycaster.setFromCamera(ndc, camera);
        craft.updateMatrixWorld();
        var hits = raycaster.intersectObjects(craft.children, true);
        if (hits.length) toggleBoost();
      }
    }
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', function () { dragging = false; document.body.classList.remove('cursor-drag'); });

    function toggleBoost() {
      var on = Date.now() > boostUntil;
      boostUntil = on ? Date.now() + 4200 : 0;
      if (boostTag) {
        boostTag.textContent = on ? 'Ion drive engaged' : 'Ion drive nominal';
        boostTag.classList.toggle('show', on);
        if (on) setTimeout(function () { boostTag.classList.remove('show'); }, 2600);
      }
    }

    var fpsEl = document.getElementById('tel-fps');
    var rotEl = document.getElementById('tel-rot');
    var thrustEl = document.getElementById('tel-thrust');
    var frames = 0, fpsTime = performance.now(), fps = 60;

    var clock = new THREE.Clock();
    var running = true;

    if (window.IntersectionObserver) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }, { threshold: 0 }).observe(canvas);
    }

    function animate() {
      requestAnimationFrame(animate);
      if (!running) return;
      var t = clock.getElapsedTime();
      frames++;
      var now = performance.now();
      if (now - fpsTime > 600) {
        fps = Math.round((frames * 1000) / (now - fpsTime));
        frames = 0;
        fpsTime = now;
        if (fpsEl && visible) fpsEl.textContent = Math.min(99, fps);
      }
      if (!visible || document.hidden) return;

      smooth.x += (pointer.x - smooth.x) * 0.045;
      smooth.y += (pointer.y - smooth.y) * 0.045;
      if (!reduceMotion) autoSpin += 0.0024;

      var boostOn = Date.now() < boostUntil;
      var targetY = autoSpin + dragRotY + smooth.x * 0.34;
      var targetX = dragRotX + smooth.y * 0.2;

      craft.rotation.y += (targetY - craft.rotation.y) * 0.06;
      craft.rotation.x += (targetX - craft.rotation.x) * 0.06;
      craft.rotation.z += (0.04 - craft.rotation.z) * 0.04;
      craft.position.y = Math.sin(t * 0.65) * 0.09;

      dishGroup.rotation.y = Math.sin(t * 0.35) * 0.3;
      ringGroup.rotation.y = t * 0.045;
      ringGroup.rotation.x = Math.sin(t * 0.12) * 0.06;
      orbiters.forEach(function (o) { o.pivot.rotation.y += reduceMotion ? 0 : o.speed * 0.01; });

      var flick = 1 + Math.sin(t * 19) * 0.07 + Math.sin(t * 31) * 0.04;
      var boostScale = boostOn ? 2.0 : 1;
      flameOuter.scale.set(boostScale * (0.9 + Math.sin(t * 9) * 0.06), flick, boostScale);
      flameInner.scale.set(1.4 * boostScale, flick * 0.9, boostScale);
      flameOuter.material.opacity = boostOn ? 0.75 : 0.4;
      thrustLight.intensity = boostOn ? 3.2 : 1.5;

      stars.rotation.y = t * 0.006;
      stars2.rotation.y = -t * 0.004;

      if (rotEl) {
        var deg = ((craft.rotation.y * 180) / Math.PI) % 360;
        if (deg < 0) deg += 360;
        rotEl.textContent = deg.toFixed(1) + '\u00B0';
      }
      if (thrustEl) thrustEl.textContent = boostOn ? 'BOOST' : 'IDLE';

      renderer.render(scene, camera);
    }
    animate();

    document.addEventListener('visibilitychange', function () { running = !document.hidden; });
  }

  /* 2D fallback for browsers without WebGL */
  function heroFallback(canvas) {
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var frame = canvas.parentElement;
    var w, h, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var stars = [];
    function resize() {
      var r = frame.getBoundingClientRect();
      w = Math.max(240, r.width); h = Math.max(240, r.height);
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = [];
      for (var i = 0; i < 120; i++) stars.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.4 + 0.2, a: Math.random() });
    }
    resize();
    window.addEventListener('resize', resize);
    var t = 0;
    function draw() {
      t += reduceMotion ? 0 : 0.01;
      ctx.clearRect(0, 0, w, h);
      stars.forEach(function (s) {
        ctx.globalAlpha = 0.25 + Math.abs(Math.sin(t + s.a)) * 0.6;
        ctx.fillStyle = '#9ed8ff';
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;
      var cx = w / 2, cy = h / 2;
      for (var i = 0; i < 3; i++) {
        ctx.strokeStyle = 'rgba(56,189,248,' + (0.3 - i * 0.07) + ')';
        ctx.beginPath();
        ctx.ellipse(cx, cy, w * 0.34 - i * 22, h * 0.12 + i * 14, 0.4 + i * 0.5, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = '#0b1a2c';
      ctx.strokeStyle = 'rgba(56,189,248,0.7)';
      ctx.beginPath(); ctx.ellipse(cx, cy, w * 0.13, h * 0.1, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(cx + Math.cos(t) * w * 0.3, cy + Math.sin(t) * h * 0.09, 3, 0, Math.PI * 2); ctx.fill();
      requestAnimationFrame(draw);
    }
    draw();
  }

  /* ------------------------------------------------------------
     PROJECT POD — holographic viewer
     ------------------------------------------------------------ */
  function initPod() {
    var canvas = document.getElementById('pod-canvas');
    if (!canvas) return null;
    var stage = canvas.parentElement;
    if (!window.THREE || !hasWebGL) return null;

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    } catch (e) { return null; }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
    camera.position.set(0, 0, 7);
    var group = new THREE.Group();
    scene.add(group);

    scene.add(new THREE.AmbientLight(0xffffff, 1));

    /* faint starfield */
    (function () {
      var n = 280, pos = new Float32Array(n * 3);
      for (var i = 0; i < n; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 22;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 16 - 3;
      }
      var g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0x4b4e43, size: 0.025, transparent: true, opacity: 0.3, depthWrite: false })));
    })();

    function resize() {
      var r = stage.getBoundingClientRect();
      var w = Math.max(240, r.width), h = Math.max(240, r.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
    else window.addEventListener('resize', resize);

    var current = null;
    var targetScale = 1, scaleNow = 0.01;
    var pointer = { x: 0, y: 0 }, smooth = { x: 0, y: 0 };
    var dragRotY = 0, dragRotX = 0, dragging = false, lastX = 0, lastY = 0;
    var auto = 0;

    stage.addEventListener('pointermove', function (e) {
      var r = stage.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.y = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (dragging) {
        dragRotY += (e.clientX - lastX) * 0.008;
        dragRotX = clamp(dragRotX + (e.clientY - lastY) * 0.005, -0.7, 0.7);
        lastX = e.clientX;
        lastY = e.clientY;
      }
    });
    canvas.addEventListener('pointerdown', function (e) {
      dragging = true; lastX = e.clientX; lastY = e.clientY;
      canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
      document.body.classList.add('cursor-drag');
    });
    window.addEventListener('pointerup', function () {
      dragging = false;
      document.body.classList.remove('cursor-drag');
    });

    function clearGroup() {
      while (group.children.length) {
        var c = group.children.pop();
        c.traverse(function (o) {
          if (o.geometry) o.geometry.dispose();
          if (o.material) {
            if (Array.isArray(o.material)) o.material.forEach(function (m) { m.dispose(); });
            else o.material.dispose();
          }
        });
      }
    }

    function wire(geo, color, opacity) {
      return new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
        color: color, wireframe: true, transparent: true, opacity: opacity === undefined ? 0.7 : opacity,
        depthWrite: false
      }));
    }

    function solid(geo, color, opacity) {
      return new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
        color: color, transparent: true, opacity: opacity, depthWrite: false
      }));
    }

    function build(type, color) {
      clearGroup();
      var col = new THREE.Color(color);
      group.rotation.set(0, 0, 0);
      dragRotX = 0; dragRotY = 0;

      if (type === 'sun') {
        group.add(wire(new THREE.SphereGeometry(1.55, 22, 16), color, 0.34));
        group.add(solid(new THREE.SphereGeometry(0.52, 24, 18), color, 0.9));
        var r1 = wire(new THREE.TorusGeometry(2.15, 0.006, 6, 110), color, 0.6);
        r1.rotation.x = 1.25; group.add(r1);
        var r2 = wire(new THREE.TorusGeometry(2.6, 0.004, 6, 110), color, 0.35);
        r2.rotation.x = 1.15; r2.rotation.z = 0.5; group.add(r2);
        var p = solid(new THREE.SphereGeometry(0.08, 10, 10), 0x151713, 0.95);
        p.position.set(2.15, 0, 0); p.userData.orbit = 1; group.add(p);
      } else if (type === 'knot') {
        group.add(wire(new THREE.TorusKnotGeometry(1.12, 0.29, 110, 12), color, 0.45));
        var inner = wire(new THREE.TorusKnotGeometry(0.7, 0.14, 90, 8), 0x151713, 0.3);
        inner.rotation.x = 1.2; group.add(inner);
        group.add(solid(new THREE.SphereGeometry(0.16, 16, 16), color, 0.95));
      } else if (type === 'orbit') {
        group.add(solid(new THREE.SphereGeometry(0.42, 20, 16), 0x0d7a4f, 0.9));
        var rings = [
          [1.35, 0.005, 1.32], [1.85, 0.004, 1.15], [2.35, 0.003, 1.5]
        ];
        rings.forEach(function (rr, i) {
          var t = wire(new THREE.TorusGeometry(rr[0], rr[1], 4, 120), i === 1 ? 0x0d7a4f : color, 0.6 - i * 0.08);
          t.rotation.x = rr[2];
          t.rotation.y = i * 0.7;
          group.add(t);
          var s = solid(new THREE.SphereGeometry(0.055, 8, 8), i === 1 ? 0x0d7a4f : 0x151713, 0.95);
          s.position.set(rr[0], 0, 0);
          var pivot = new THREE.Group();
          pivot.rotation.x = rr[2]; pivot.rotation.y = i * 0.7;
          pivot.add(s);
          s.userData.spin = 0.006 + i * 0.002;
          group.add(pivot);
        });
      } else if (type === 'terrain') {
        var plane = wire(new THREE.PlaneGeometry(4.4, 4.4, 22, 22), color, 0.3);
        plane.rotation.x = -Math.PI / 2.3;
        plane.position.y = -0.5;
        group.add(plane);
        var bars = [[-1.2, -0.8, 0.5], [-0.2, 0.4, 1.15], [0.9, -0.4, 0.75], [1.5, 0.8, 0.4], [0.1, -1.2, 0.9]];
        bars.forEach(function (b) {
          var hgt = b[2];
          var bar = wire(new THREE.BoxGeometry(0.09, hgt, 0.09), color, 0.55);
          bar.position.set(b[0], -0.5 + hgt / 2, b[1]);
          group.add(bar);
          var cap = solid(new THREE.SphereGeometry(0.06, 8, 8), 0x151713, 0.95);
          cap.position.set(b[0], -0.5 + hgt, b[1]);
          group.add(cap);
        });
        var halo = wire(new THREE.TorusGeometry(1.8, 0.005, 4, 100), color, 0.5);
        halo.rotation.x = Math.PI / 2.3; halo.position.y = 0.7; group.add(halo);
      } else if (type === 'cubes') {
        var n = 2, step = 0.86;
        for (var x = -n; x <= n; x++) {
          for (var y = -n; y <= n; y++) {
            for (var z = -n; z <= n; z++) {
              if (x === 0 && y === 0 && z === 0) continue;
              if ((Math.abs(x) + Math.abs(y) + Math.abs(z)) % 2 !== 0) continue;
              var cube = wire(new THREE.BoxGeometry(0.58, 0.58, 0.58), color, 0.32 + Math.random() * 0.2);
              cube.position.set(x * step, y * step, z * step);
              cube.userData.float = Math.random() * Math.PI * 2;
              group.add(cube);
            }
          }
        }
        group.add(solid(new THREE.SphereGeometry(0.22, 16, 16), 0x151713, 0.95));
      } else {
        /* core */
        group.add(wire(new THREE.IcosahedronGeometry(1.45, 1), color, 0.42));
        var oct = wire(new THREE.OctahedronGeometry(0.78, 0), 0x2f4bff, 0.7);
        group.add(oct);
        group.add(solid(new THREE.SphereGeometry(0.24, 18, 14), 0x151713, 0.95));
        var ring = wire(new THREE.TorusGeometry(2.05, 0.005, 4, 120), color, 0.4);
        ring.rotation.x = 1.2; group.add(ring);
      }
    }

    var clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      if (document.hidden) return;
      var t = clock.getElapsedTime();
      var dt = Math.min(clock.getDelta(), 0.05);
      scaleNow += (targetScale - scaleNow) * 0.12;
      group.scale.setScalar(scaleNow);
      smooth.x += (pointer.x - smooth.x) * 0.05;
      smooth.y += (pointer.y - smooth.y) * 0.05;
      if (!reduceMotion) auto += dt * 0.32;
      var targetY = auto + dragRotY + smooth.x * 0.3;
      var targetX = dragRotX + smooth.y * 0.18;
      group.rotation.y += (targetY - group.rotation.y) * 0.08;
      group.rotation.x += (targetX - group.rotation.x) * 0.08;
      group.position.y = Math.sin(t * 0.8) * 0.07;

      group.traverse(function (o) {
        if (o.userData && o.userData.spin && o.parent) o.parent.rotation.y += o.userData.spin;
        if (o.userData && typeof o.userData.float === 'number') {
          o.position.y += Math.sin(t * 1.2 + o.userData.float) * 0.0008;
        }
      });

      renderer.render(scene, camera);
    }
    animate();

    return {
      setProject: function (project) {
        if (!project) return;
        if (current === project.id) return;
        current = project.id;
        targetScale = 0.01;
        scaleNow = 0.01;
        build(project.type, project.color);
        targetScale = 1;
      }
    };
  }

  window.PortfolioModels = { initHero: initHero, initPod: initPod, hasWebGL: hasWebGL, reduceMotion: reduceMotion };
})();

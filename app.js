/* ============================================================
   app.js — portfolio interactions
   Yash P Chavan · hand-written, no build step
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  /* ============================================================
     PROJECT DATA
     ============================================================ */
  var PROJECTS = [
    {
      id: 'geogen', code: 'FIG. 01', name: 'GeoGen AI', catLabel: 'GeoAI / Spatial', cats: ['ai', 'fullstack'],
      color: '#059669', type: 'orbit',
      desc: 'Real-time spatial trip intelligence turning natural-language prompts into live Mapbox road geometry across India.',
      pitch: 'Spatial itinerary platform with live Mapbox GL route geometry, turn-by-turn navigation handoff, and review sentiment analytics.',
      role: 'Full-stack & AI architecture — spatial routing, NLP aspect review pipeline, and vector PDF dossier export.',
      stack: ['React 19', 'FastAPI', 'Mapbox GL', 'Google Gemini AI', 'NLP', 'Tailwind'],
      metrics: [{ v: '100%', l: 'India road mesh' }, { v: 'Live', l: 'public app' }, { v: '3-tier', l: 'sentiment' }],
      bullets: [
        'Built a real-time spatial travel intelligence platform converting natural-language travel briefs into grounded itineraries with Mapbox GL JS route geometry across India.',
        'Engineered an NLP review analysis pipeline extracting aspect-based sentiment (Positive, Neutral, Negative) across real places from Google Places API.',
        'Implemented interactive stop reordering with dynamic transit leg recalculation and vector PDF trip dossier generation.'
      ],
      link: 'https://github.com/Yash-Chavan-29/geogen-ai'
    },
    {
      id: 'sentinel', code: 'FIG. 02', name: 'Sentinel-AI', catLabel: 'Vision / PyTorch', cats: ['ai'],
      color: '#dc2626', type: 'cubes',
      desc: 'Autonomous live CCTV surveillance and altercation intelligence detecting physical assaults at the edge.',
      pitch: 'Real-time video intelligence pairing YOLO11n ByteTrack with X3D-M 3D CNN for instantaneous physical threat detection.',
      role: 'Solo build — video pipeline, optical kinetic analysis, multi-subject tracking, and emergency alert vault.',
      stack: ['PyTorch', 'Ultralytics YOLO11n', 'X3D-M 3D CNN', 'ByteTrack', 'FastAPI', 'OpenCV'],
      metrics: [{ v: '<15ms', l: 'tracking latency' }, { v: 'RTSP/USB', l: 'live streams' }, { v: 'Auto', l: 'incident vault' }],
      bullets: [
        'Developed an autonomous live surveillance system for CCTV, USB, and RTSP streams detecting physical fights and altercations in real time.',
        'Integrated Ultralytics YOLO11n ByteTrack multi-subject tracking with an X3D-M 3D Convolutional Neural Network for optical kinetic motion analysis.',
        'Built an instant incident vaulting pipeline that captures pre-buffered alert footage and triggers emergency sirens without bloated cloud upload queues.'
      ],
      link: 'https://github.com/Yash-Chavan-29/Sentinal-AI'
    },
    {
      id: 'suryajal', code: 'FIG. 03', name: 'SuryaJal', catLabel: 'AI / Python', cats: ['ai'],
      color: '#c2410c', type: 'sun',
      desc: 'A solar-aware agronomic digital twin that syncs soil hydrology with the sun that pumps the water.',
      pitch: 'Solar-aware agronomic digital twin and multimodal AI copilot for irrigation decisions.',
      role: 'Solo build — hydrology model, five optimisation engines and the Streamlit dashboard.',
      stack: ['Python', 'Streamlit', 'Gemini 2.5 Flash', 'Plotly 3D', 'gTTS', 'PyTest'],
      metrics: [{ v: '10/10', l: 'tests passing' }, { v: '5', l: 'engines' }, { v: '3', l: 'voice languages' }],
      bullets: [
        'Architected an FAO-56 Penman-Monteith soil-moisture digital twin synchronising root-zone hydration with diurnal solar pumping curves using Open-Meteo and SoilGrids data.',
        'Built five interactive engines — Solar Energy Arbitrage, VRI micro-zone pulses, Mills fungal disease prediction, NRCS runoff recharge and a 24-hour Solar Dispatch 3D matrix — plus trilingual gTTS voice output in Kannada, Hindi and English.',
        'Validated simulation and UI workflows with 10/10 passing PyTest and Streamlit AppTest checks, with offline-resilient caching.'
      ],
      link: 'https://github.com/Yash-Chavan-29/SuryaJal'
    },
    {
      id: 'persona', code: 'FIG. 04', name: 'Persona Chat AI', catLabel: 'AI / Python', cats: ['ai'],
      color: '#4f46e5', type: 'knot',
      desc: 'A FastAPI vector-RAG backend that learns how you text, then replies in your cadence.',
      pitch: 'WhatsApp-style few-shot vector RAG backend with PII redaction and realistic typing bursts.',
      role: 'Solo build — API design, ingestion pipeline, vector retrieval and containerisation.',
      stack: ['FastAPI', 'Python', 'ChromaDB', 'Gemini 2.5 Flash', 'Docker', 'PyTest'],
      metrics: [{ v: '33/33', l: 'tests passing' }, { v: '400ms', l: 'burst timing' }, { v: 'Docker', l: 'packaged' }],
      bullets: [
        'Built a containerised FastAPI microservice that parses WhatsApp and Telegram exports and indexes style-matched conversation chunks into ChromaDB vector collections.',
        'Engineered a regex Hinglish Token Harmonizer, automatic PII redaction for phone numbers, UPI IDs and emails, an ImperfectionInjector and 100–400 ms multi-burst typing simulation.',
        'Verified normalisation, PII sanitisation and API contracts with 33/33 passing PyTest unit and integration tests.'
      ],
      link: 'https://github.com/Yash-Chavan-29/persona-chat-ai'
    },
    {
      id: 'convoy', code: 'FIG. 05', name: 'Convoy Coordinator', catLabel: 'Real-Time', cats: ['realtime', 'fullstack'],
      color: '#047857', type: 'orbit',
      desc: 'Live fleet telemetry, shared trip expenses and a map that keeps the whole convoy together.',
      pitch: 'Real-time group transit platform built on room-scoped WebSocket events and Mapbox GL.',
      role: 'Full-stack — real-time layer, authentication, map experience and expense ledger.',
      stack: ['React 18', 'Node.js', 'Express', 'Socket.io', 'Mapbox GL', 'MongoDB', 'Capacitor'],
      metrics: [{ v: '4', l: 'socket events' }, { v: 'JWT', l: 'auth layer' }, { v: 'Android', l: 'bundled' }],
      bullets: [
        'Built a real-time group transit platform broadcasting room-scoped WebSocket events (joinTrip, updateLocation, reportPOI, sosAlert) over interactive Mapbox GL routes.',
        'Implemented JWT authentication, trip-participant authorisation checks, a shared expense-splitting ledger and Capacitor Android mobile bundling.',
        'Designed the trip room data model so late joiners receive an immediate state snapshot instead of replaying events.'
      ],
      link: 'https://github.com/Yash-Chavan-29/Convoy-Coordinator'
    },
    {
      id: 'fitsync', code: 'FIG. 06', name: 'FITSync', catLabel: 'Full Stack', cats: ['fullstack'],
      color: '#0369a1', type: 'core',
      desc: 'Deterministic Mifflin-St Jeor nutrition math paired with adaptive Gemini meal swaps and PDF generator.',
      pitch: 'Deterministic metabolic engine and full-stack generative nutrition planner with validated APIs.',
      role: 'Full-stack — calculation engine, REST API, Gemini live assistant, and clinical PDF report pipeline.',
      stack: ['React', 'Express', 'MongoDB', 'Gemini 2.5', 'jsPDF', 'Zod', 'Jest'],
      metrics: [{ v: '14/14', l: 'Jest tests' }, { v: 'BMR/TDEE', l: 'Mifflin-St Jeor' }, { v: 'Real-Time', l: 'Gemini assistant' }],
      bullets: [
        'Engineered deterministic pure-function metabolic calculations — Mifflin-St Jeor BMR, TDEE, safety calorie floors and macro splits — decoupled from generative AI to prevent arithmetic errors.',
        'Integrated live Gemini 2.5 Flash assistant with real-world time context, interactive meal swaps, and 5-page clinical protocol PDF generation.',
        'Shipped with 14/14 passing Jest unit tests covering boundary conditions in the metabolic engine.'
      ],
      link: 'https://github.com/Yash-Chavan-29/FITSync'
    },
    {
      id: 'eventhub', code: 'FIG. 07', name: 'EventHub', catLabel: 'Full Stack', cats: ['fullstack'],
      color: '#0f766e', type: 'cubes',
      desc: 'A campus event ecosystem with role-based dashboards, QR passes and Excel rosters.',
      pitch: 'MERN campus event platform with organiser controls, QR ticketing and automated reporting.',
      role: 'Full-stack — RBAC dashboards, QR ticketing and roster export.',
      stack: ['React', 'Node.js', 'Express', 'MongoDB', 'qrcode.react', 'xlsx'],
      metrics: [{ v: '3', l: 'roles' }, { v: 'QR', l: 'passes' }, { v: 'Excel', l: 'export' }],
      bullets: [
        'Built a role-based campus event platform with organiser double-booking guards, QR passes and Excel roster export.',
        'Designed separate admin, organiser and attendee dashboards over a shared event and registration model.',
        'Added API tests around registration limits and booking conflicts.'
      ],
      link: 'https://github.com/Yash-Chavan-29/EventHub'
    },
    {
      id: 'aegis', code: 'FIG. 08', name: 'AegisCosmos', catLabel: 'WebGL / Systems', cats: ['webgl', 'ai'],
      color: '#6d28d9', type: 'orbit',
      desc: 'An orbital-conjunction shield: Keplerian maths, collision risk and a mission-control view.',
      pitch: 'Satellite orbit and collision-risk architecture with an interactive 3D mission-control concept.',
      role: 'Systems architect — architecture spec, orbit model design and visualiser concept.',
      stack: ['Python', 'NumPy', 'Plotly 3D', 'Architecture', 'HTML5'],
      metrics: [{ v: 'Kepler', l: 'orbit model' }, { v: '3D', l: 'radar view' }, { v: 'R1', l: 'StarForge' }],
      bullets: [
        'Authored the AegisCosmos architecture: vectorised Keplerian orbit propagation, conjunction screening and risk classification.',
        'Designed the mission-control visualiser concept and evaluator utilities for the StarForge Round 1 submission.',
        'Kept the spec implementation-ready with module boundaries for physics, classification and presentation.'
      ],
      link: 'https://github.com/Yash-Chavan-29/AegisCosmos'
    }
  ];
  var byId = {};
  PROJECTS.forEach(function (p) { byId[p.id] = p; });

  /* ============================================================
     CUSTOM CURSOR
     ============================================================ */
  (function cursor() {
    if (reduceMotion || !window.matchMedia('(pointer: fine)').matches) return;
    var dot = $('#cursor-dot'), ring = $('#cursor-ring');
    if (!dot || !ring) return;
    document.body.classList.add('has-cursor');
    var mx = window.innerWidth / 2, my = window.innerHeight / 2;
    var rx = mx, ry = my;
    document.addEventListener('pointermove', function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = 'translate(' + mx + 'px,' + my + 'px) translate(-50%,-50%)';
    }, { passive: true });
    (function loop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px) translate(-50%,-50%)';
      requestAnimationFrame(loop);
    })();
    document.addEventListener('pointerover', function (e) {
      if (e.target.closest && e.target.closest('a, button, .project-card, .tilt, .email-copy, .nav-links a')) {
        document.body.classList.add('cursor-hover');
      } else {
        document.body.classList.remove('cursor-hover');
      }
    });
    document.addEventListener('pointerdown', function () { document.body.classList.add('cursor-drag'); });
    document.addEventListener('pointerup', function () {
      if (!document.body.classList.contains('cursor-drag')) return;
      document.body.classList.remove('cursor-drag');
    });
  })();

  /* ============================================================
     NAV, SCROLL, REVEAL, COUNTERS
     ============================================================ */
  (function chrome() {
    var bar = $('#scroll-bar'), hud = $('#hud');
    function onScroll() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      if (bar) bar.style.width = pct + '%';
      if (hud) hud.classList.toggle('is-scrolled', window.scrollY > 30);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var toggle = $('#nav-toggle'), menu = $('#nav-menu');
    if (toggle && menu) {
      toggle.addEventListener('click', function () {
        var open = menu.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      $$('a', menu).forEach(function (a) {
        a.addEventListener('click', function () {
          menu.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    var links = $$('.nav-links a');
    var sections = links.map(function (a) { return $(a.getAttribute('href')); }).filter(Boolean);
    if ('IntersectionObserver' in window) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (a) {
            a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
          });
        });
      }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
      sections.forEach(function (s) { spy.observe(s); });
    }
  })();

  (function reveals() {
    var els = $$('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var groups = new Map();
      els.forEach(function (el) {
        var parent = el.parentElement;
        var i = groups.get(parent) || 0;
        groups.set(parent, i + 1);
        el.style.setProperty('--d', (Math.min(i, 5) * 0.06).toFixed(2) + 's');
      });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });
      els.forEach(function (el) { io.observe(el); });
    }

    var counters = $$('[data-count]');
    var counted = false;
    function runCounters() {
      if (counted) return;
      counted = true;
      counters.forEach(function (el) {
        var target = parseInt(el.getAttribute('data-count'), 10) || 0;
        if (reduceMotion) { el.textContent = target; return; }
        var start = performance.now(), dur = 1200;
        function step(now) {
          var p = clamp((now - start) / dur, 0, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased);
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }
    var row = $('.stat-row');
    if (row && 'IntersectionObserver' in window) {
      var sio = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { runCounters(); sio.disconnect(); }
      }, { threshold: 0.25 });
      sio.observe(row);
    } else {
      runCounters();
    }
  })();

  /* ============================================================
     CLOCK + ROLE ROTATOR
     ============================================================ */
  (function liveBits() {
    var clockEl = $('#local-clock'), footerClock = $('#footer-clock');
    function tick() {
      var now = new Date();
      var time = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
      }).format(now);
      if (clockEl) clockEl.textContent = time + ' IST';
      if (footerClock) footerClock.textContent = time.slice(0, 5) + ' IST';
    }
    tick();
    setInterval(tick, 1000);
    var year = $('#year');
    if (year) year.textContent = new Date().getFullYear();

    var rotator = $('#role-rotator');
    if (!rotator) return;
    var roles = ['Interface Designer', 'GenAI Systems Builder', 'Real-Time Engineer', 'Three.js Tinkerer'];
    if (reduceMotion) { rotator.textContent = roles[0]; return; }
    var ri = 0, ci = roles[0].length, deleting = false;
    function typeLoop() {
      var word = roles[ri];
      if (!deleting) {
        ci++;
        rotator.textContent = word.slice(0, ci);
        if (ci >= word.length) {
          deleting = true;
          setTimeout(typeLoop, 1700);
          return;
        }
        setTimeout(typeLoop, 62);
      } else {
        ci--;
        rotator.textContent = word.slice(0, ci);
        if (ci <= 0) {
          deleting = false;
          ri = (ri + 1) % roles.length;
          setTimeout(typeLoop, 320);
          return;
        }
        setTimeout(typeLoop, 28);
      }
    }
    rotator.textContent = roles[0];
    setTimeout(function () { deleting = true; typeLoop(); }, 2100);
  })();

  /* ============================================================
     TILT + MAGNETIC
     ============================================================ */
  function bindTilt(el) {
    if (reduceMotion || !window.matchMedia('(pointer: fine)').matches) return;
    var isCard = el.classList.contains('project-card');
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width;
      var py = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', (px * 100) + '%');
      el.style.setProperty('--my', (py * 100) + '%');
      if (!isCard) {
        el.style.transition = 'transform 0.09s linear';
        el.style.transform = 'perspective(900px) rotateX(' + ((0.5 - py) * 5).toFixed(2) + 'deg) rotateY(' + ((px - 0.5) * 5).toFixed(2) + 'deg)';
      }
    });
    el.addEventListener('pointerleave', function () {
      if (!isCard) {
        el.style.transition = '';
        el.style.transform = '';
      }
    });
  }
  function refreshTilt() {
    $$('.tilt, .project-card').forEach(function (el) {
      if (el.dataset.tiltBound) return;
      el.dataset.tiltBound = '1';
      bindTilt(el);
    });
  }

  (function magnetic() {
    if (reduceMotion || !window.matchMedia('(pointer: fine)').matches) return;
    $$('.magnetic').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) / r.width;
        var y = (e.clientY - r.top - r.height / 2) / r.height;
        el.style.transform = 'translate(' + (x * 6).toFixed(1) + 'px,' + (y * 5).toFixed(1) + 'px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  })();

  /* ============================================================
     PROJECT RENDERING, FILTERS, POD VIEWER, MODAL
     ============================================================ */
  var pod = null;
  var currentProject = PROJECTS[0];
  var lastFocus = null;

  function renderProjects() {
    var grid = $('#project-grid');
    if (!grid) return;
    grid.innerHTML = PROJECTS.map(function (p) {
      return '' +
        '<article class="project-card" data-project="' + p.id + '" role="group" aria-label="' + p.name + ' project">' +
          '<div class="pc-body">' +
            '<div class="pc-top">' +
              '<span class="pc-index">' + p.code + '</span>' +
              '<span class="pc-cat">' + p.catLabel + '</span>' +
            '</div>' +
            '<h3 class="pc-title">' + p.name + '<span class="arrow" aria-hidden="true">\u2197</span></h3>' +
            '<p class="pc-desc">' + p.desc + '</p>' +
            '<div class="pc-stack">' + p.stack.slice(0, 4).map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</div>' +
            '<div class="pc-foot">' +
              '<span class="pc-metric">' + p.metrics[0].v + ' ' + p.metrics[0].l + '</span>' +
              '<button type="button" class="pc-open" data-open="' + p.id + '">Open brief</button>' +
            '</div>' +
          '</div>' +
        '</article>';
    }).join('');

    grid.addEventListener('click', function (e) {
      var openBtn = e.target.closest('[data-open]');
      if (openBtn) {
        e.stopPropagation();
        openModal(openBtn.getAttribute('data-open'));
        return;
      }
      var card = e.target.closest('.project-card');
      if (card) selectProject(card.getAttribute('data-project'));
    });
    refreshTilt();
  }

  function selectProject(id) {
    var p = byId[id];
    if (!p) return;
    currentProject = p;
    $$('.project-card').forEach(function (c) {
      c.classList.toggle('is-selected', c.getAttribute('data-project') === id);
    });
    var cat = $('#pod-category'), title = $('#pod-title'), pitch = $('#pod-pitch');
    var metrics = $('#pod-metrics'), stack = $('#pod-stack'), link = $('#pod-link'), code = $('#pod-code');
    if (cat) cat.textContent = p.catLabel;
    if (title) title.textContent = p.name;
    if (pitch) pitch.textContent = p.pitch;
    if (code) code.textContent = p.code;
    if (metrics) {
      metrics.innerHTML = p.metrics.map(function (m) {
        return '<div class="pod-metric"><strong>' + m.v + '</strong><span>' + m.l + '</span></div>';
      }).join('');
    }
    if (stack) {
      stack.innerHTML = p.stack.map(function (s) { return '<li>' + s + '</li>'; }).join('');
    }
    if (link) link.href = p.link;
    if (pod) pod.setProject(p);
  }

  function openModal(id) {
    var p = byId[id] || currentProject;
    var modal = $('#project-modal'), content = $('#modal-content');
    if (!modal || !content) return;
    lastFocus = document.activeElement;
    content.innerHTML = '' +
      '<div class="m-doc">PROJECT BRIEF \u00B7 ' + p.code + '</div>' +
      '<h3 id="modal-title">' + p.name + '</h3>' +
      '<p class="m-sub">' + p.pitch + '</p>' +
      '<div class="m-metrics">' + p.metrics.map(function (m) {
        return '<div class="m-metric"><strong>' + m.v + '</strong><span>' + m.l + '</span></div>';
      }).join('') + '</div>' +
      '<div class="m-section"><h4>Role</h4><p>' + p.role + '</p></div>' +
      '<div class="m-section"><h4>Engineering notes</h4><ul>' + p.bullets.map(function (b) {
        return '<li>' + b + '</li>';
      }).join('') + '</ul></div>' +
      '<div class="m-section"><h4>Stack</h4><ul class="tag-list">' + p.stack.map(function (s) {
        return '<li>' + s + '</li>';
      }).join('') + '</ul></div>' +
      '<div class="m-actions">' +
        '<a class="btn btn-primary" href="' + p.link + '" target="_blank" rel="noopener">View repository <span aria-hidden="true">\u2197</span></a>' +
        '<button class="btn btn-outline" type="button" data-close-modal>Close brief</button>' +
      '</div>';
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var close = $('#modal-close');
    if (close) close.focus();
    selectProject(p.id);
  }

  function closeModal() {
    var modal = $('#project-modal');
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function initFilters() {
    var chips = $$('[data-filter]');
    var count = $('#filter-count');
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var f = chip.getAttribute('data-filter');
        chips.forEach(function (c) { c.classList.toggle('is-active', c === chip); });
        var visible = 0;
        PROJECTS.forEach(function (p) {
          var show = f === 'all' || p.cats.indexOf(f) !== -1;
          var card = $('.project-card[data-project="' + p.id + '"]');
          if (card) card.classList.toggle('is-hidden', !show);
          if (show) visible++;
        });
        if (count) count.textContent = visible + (visible === 1 ? ' PROJECT' : ' PROJECTS');
        var selected = currentProject;
        if (selected && f !== 'all' && selected.cats.indexOf(f) === -1) {
          var first = PROJECTS.filter(function (p) { return p.cats.indexOf(f) !== -1; })[0];
          if (first) selectProject(first.id);
        }
      });
    });
  }

  /* ============================================================
     INTERACTIVE SKILL MAP (2D canvas model)
     ============================================================ */
  var SKILL_CATS = {
    frontend: { label: 'Frontend craft', color: '#2f4bff' },
    backend: { label: 'Backend & APIs', color: '#0d7a4f' },
    data: { label: 'Data & applied AI', color: '#6d3bd4' },
    tools: { label: 'DevOps & tools', color: '#e2541a' }
  };
  var SKILLS = [
    { name: 'React.js', cat: 'frontend', level: 92, note: 'Primary UI library across FITSync, EventHub, Convoy Coordinator and the interactive layers of this portfolio.' },
    { name: 'JavaScript', cat: 'frontend', level: 90, note: 'ES6+ language work, DOM APIs, canvas rendering and the async flows behind live interfaces.' },
    { name: 'Tailwind CSS', cat: 'frontend', level: 88, note: 'Utility-first styling for responsive product UIs and fast design iteration.' },
    { name: 'HTML / CSS', cat: 'frontend', level: 94, note: 'Semantic structure, accessibility, layout systems and the hand-written design system on this page.' },
    { name: 'Node.js', cat: 'backend', level: 90, note: 'Express services, REST endpoints and Socket.io servers for real-time products.' },
    { name: 'Express', cat: 'backend', level: 89, note: 'Validated APIs for FITSync and role-based EventHub backends.' },
    { name: 'FastAPI', cat: 'backend', level: 91, note: 'The containerised Persona Chat AI retrieval microservice and its Pydantic contracts.' },
    { name: 'Socket.io', cat: 'backend', level: 85, note: 'Room-scoped fleet telemetry and location broadcasts in Convoy Coordinator.' },
    { name: 'MongoDB', cat: 'data', level: 88, note: 'Mongoose schemas for events, trips and nutrition logs.' },
    { name: 'PostgreSQL', cat: 'data', level: 82, note: 'Relational modelling, joins and query design from DBMS coursework and projects.' },
    { name: 'ChromaDB', cat: 'data', level: 86, note: 'Vector collections powering few-shot persona retrieval with metadata filtering.' },
    { name: 'Gemini API', cat: 'data', level: 90, note: 'Structured generation in SuryaJal, FITSync and Persona Chat, always behind app-side validation.' },
    { name: 'Git / GitHub', cat: 'tools', level: 92, note: 'Branching, reviews, releases and documentation-heavy repositories recruiters can scan.' },
    { name: 'Docker', cat: 'tools', level: 80, note: 'Reproducible containers for the Persona Chat AI backend.' },
    { name: 'Jest / PyTest', cat: 'tools', level: 86, note: '57+ unit and integration tests shipped across the last three major projects.' },
    { name: 'Mapbox GL', cat: 'tools', level: 78, note: 'Live route rendering, POI markers and convoy position updates.' }
  ];

  function initSkillMap() {
    var canvas = $('#skill-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var detail = $('#skill-detail');
    var list = $('#skill-accessible-list');
    if (list) {
      list.innerHTML = SKILLS.map(function (s) {
        return '<li>' + s.name + ' — ' + SKILL_CATS[s.cat].label + ', self-assessed ' + s.level + ' / 100</li>';
      }).join('');
    }

    var w = 600, h = 470, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var nodes = [], hovered = null, pinned = null, activeCat = 'all';
    var pointer = { x: -999, y: -999, inside: false };
    var cats = Object.keys(SKILL_CATS);

    function resize() {
      var rect = canvas.getBoundingClientRect();
      w = Math.max(260, rect.width);
      h = Math.max(260, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    if (window.ResizeObserver) new ResizeObserver(function () { resize(); draw(performance.now()); }).observe(canvas);

    function buildNodes(now) {
      nodes = [];
      var scale = clamp(Math.min(w / 620, h / 470), 0.62, 1.18);
      var cx = w / 2, cy = h / 2 + 2;
      var time = now / 1000;
      cats.forEach(function (cat, ci) {
        var catSkills = SKILLS.filter(function (s) { return s.cat === cat; });
        var rx = (108 + ci * 52) * scale;
        var ry = (50 + ci * 26) * scale;
        catSkills.forEach(function (skill, si) {
          var pace = 0.1 + ci * 0.018;
          var angle = reduceMotion ? (si / catSkills.length) * Math.PI * 2 + ci * 0.8 : time * pace + (si / catSkills.length) * Math.PI * 2 + ci * 0.8;
          var x = cx + Math.cos(angle) * rx;
          var y = cy + Math.sin(angle) * ry;
          var dim = activeCat !== 'all' && activeCat !== skill.cat;
          nodes.push({
            skill: skill, x: x, y: y, angle: angle, rx: rx, ry: ry,
            catIndex: ci, radius: 4.2 + skill.level / 26, dim: dim
          });
        });
      });
    }

    function draw(now) {
      buildNodes(now);
      ctx.clearRect(0, 0, w, h);
      var cx = w / 2, cy = h / 2 + 2;
      var scale = clamp(Math.min(w / 620, h / 470), 0.62, 1.18);

      /* core glow */
      var glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 120 * scale);
      glow.addColorStop(0, 'rgba(21,23,19,0.06)');
      glow.addColorStop(0.55, 'rgba(21,23,19,0.02)');
      glow.addColorStop(1, 'rgba(242,239,230,0)');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(cx, cy, 120 * scale, 0, Math.PI * 2); ctx.fill();

      /* orbit paths */
      cats.forEach(function (cat, ci) {
        var rx = (108 + ci * 52) * scale;
        var ry = (50 + ci * 26) * scale;
        var active = activeCat === 'all' || activeCat === cat;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.setLineDash([2, 7]);
        ctx.lineWidth = 1;
        ctx.strokeStyle = active ? 'rgba(21,23,19,' + (0.24 - ci * 0.025) + ')' : 'rgba(21,23,19,0.07)';
        ctx.stroke();
        ctx.setLineDash([]);

        /* data packet travelling the orbit */
        if (!reduceMotion && active) {
          var ppx = ((now / 1000) * (0.1 + ci * 0.03) + ci) % (Math.PI * 2);
          var packet = { x: cx + Math.cos(ppx) * rx, y: cy + Math.sin(ppx) * ry };
          ctx.fillStyle = active ? SKILL_CATS[cat].color : '#b9b5a7';
          ctx.globalAlpha = 0.55;
          ctx.beginPath(); ctx.arc(packet.x, packet.y, 1.8, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 1;
        }
      });

      /* links */
      nodes.forEach(function (n) {
        if (n.dim) return;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(n.x, n.y);
        ctx.strokeStyle = 'rgba(21,23,19,0.1)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      /* core */
      ctx.beginPath(); ctx.arc(cx, cy, 24 * scale, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(251,248,240,0.98)'; ctx.fill();
      ctx.strokeStyle = '#151713'; ctx.lineWidth = 1; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, 15 * scale, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(240,82,35,0.7)'; ctx.stroke();
      ctx.fillStyle = '#151713';
      ctx.beginPath(); ctx.arc(cx, cy, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.font = '600 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(21,23,19,0.7)';
      ctx.fillText('YC', cx, cy - 30 * scale);

      /* nodes */
      nodes.forEach(function (n) {
        var cat = SKILL_CATS[n.skill.cat];
        var isHover = hovered === n;
        var isPinned = pinned === n;
        var alpha = n.dim ? 0.2 : 1;
        ctx.globalAlpha = alpha;
        var r = n.radius + (isHover ? 2.6 : 0);

        if (isHover || isPinned) {
          ctx.beginPath(); ctx.arc(n.x, n.y, r + 7, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(216,255,87,0.9)'; ctx.fill();
        }
        ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(251,248,240,0.98)'; ctx.fill();
        ctx.lineWidth = isHover || isPinned ? 1.6 : 1;
        ctx.strokeStyle = cat.color; ctx.stroke();
        ctx.beginPath(); ctx.arc(n.x, n.y, Math.max(1.4, r * 0.3), 0, Math.PI * 2);
        ctx.fillStyle = cat.color; ctx.fill();

        var right = n.x > w - 74;
        ctx.textAlign = right ? 'right' : 'left';
        var labelX = n.x + (right ? -r - 7 : r + 7);
        ctx.font = (isHover ? '600 ' : '400 ') + '9px "JetBrains Mono", monospace';
        ctx.fillStyle = isHover || isPinned ? '#151713' : 'rgba(43,46,39,0.82)';
        ctx.fillText(n.skill.name, labelX, n.y + 3);
        ctx.globalAlpha = 1;
      });
    }

    function findNode(x, y) {
      var best = null, bestD = 22;
      nodes.forEach(function (n) {
        if (n.dim) return;
        var d = Math.hypot(n.x - x, n.y - y);
        if (d < bestD) { bestD = d; best = n; }
      });
      return best;
    }

    function showSkill(node) {
      if (!detail || !node) return;
      var skill = node.skill;
      var cat = SKILL_CATS[skill.cat];
      detail.innerHTML =
        '<p class="mono" style="font-size:9px;letter-spacing:.14em;color:' + cat.color + '">' + cat.label.toUpperCase() + '</p>' +
        '<h3 class="readout-title" style="margin-top:10px">' + skill.name + '</h3>' +
        '<p class="readout-body">' + skill.note + '</p>' +
        '<div class="depth-bar" aria-hidden="true"><i style="width:' + skill.level + '%"></i></div>' +
        '<div class="readout-stats">' +
          '<div><span class="mono dim">CATEGORY</span><strong>' + cat.label + '</strong></div>' +
          '<div><span class="mono dim">DEPTH</span><strong>' + skill.level + ' / 100</strong></div>' +
        '</div>';
    }

    function showDefault() {
      if (!detail) return;
      detail.innerHTML =
        '<h3 class="readout-title">Select a node</h3>' +
        '<p class="readout-body">The orbit map is a live 2D model — each node is a technology I use, sized by how deep I have gone with it. Point at a node to inspect it.</p>' +
        '<div class="readout-stats">' +
          '<div><span class="mono dim">GROUP</span><strong>&mdash;</strong></div>' +
          '<div><span class="mono dim">DEPTH</span><strong>&mdash;</strong></div>' +
        '</div>';
    }

    function pointerPos(e) {
      var r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    canvas.addEventListener('pointermove', function (e) {
      var p = pointerPos(e);
      pointer.x = p.x; pointer.y = p.y; pointer.inside = true;
      var hit = findNode(p.x, p.y);
      if (hit !== hovered) {
        hovered = hit;
        canvas.style.cursor = hit ? 'pointer' : 'default';
        if (hit) showSkill(hit);
        else if (pinned) showSkill(pinned);
        else showDefault();
      }
      if (reduceMotion) draw(performance.now());
    });
    canvas.addEventListener('pointerleave', function () {
      pointer.inside = false;
      hovered = null;
      canvas.style.cursor = 'default';
      if (pinned) showSkill(pinned); else showDefault();
      if (reduceMotion) draw(performance.now());
    });
    canvas.addEventListener('pointerdown', function (e) {
      var p = pointerPos(e);
      var hit = findNode(p.x, p.y);
      pinned = hit || null;
      if (hit) showSkill(hit); else showDefault();
      if (reduceMotion) draw(performance.now());
    });

    $$('[data-skill-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCat = btn.getAttribute('data-skill-cat');
        $$('[data-skill-cat]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        pinned = null;
        hovered = null;
        showDefault();
        draw(performance.now());
      });
    });

    if (reduceMotion) {
      draw(performance.now());
    } else {
      (function loop(now) { draw(now); requestAnimationFrame(loop); })(performance.now());
    }
  }

  /* ============================================================
     TERMINAL
     ============================================================ */
  function initTerminal() {
    var body = $('#term-body'), form = $('#term-form'), input = $('#term-input');
    if (!body || !form || !input) return;
    var history = [], hIndex = -1;

    function line(text, cls) {
      var div = document.createElement('div');
      div.className = 'term-line' + (cls ? ' ' + cls : '');
      div.textContent = text;
      body.appendChild(div);
      body.scrollTop = body.scrollHeight;
      return div;
    }
    function rich(html, cls) {
      var div = document.createElement('div');
      div.className = 'term-line' + (cls ? ' ' + cls : '');
      div.innerHTML = html;
      body.appendChild(div);
      body.scrollTop = body.scrollHeight;
      return div;
    }
    function link(text, href) {
      var a = document.createElement('a');
      a.textContent = text;
      a.href = href;
      a.target = href.indexOf('http') === 0 ? '_blank' : '_self';
      a.rel = 'noopener';
      return a;
    }

    var boot = [
      ['YashOS v2.6 \u2014 interactive portfolio shell', 'dim-line'],
      ['Type "help" for commands. Try "project persona".', 'dim-line']
    ];
    boot.forEach(function (b) { line(b[0], b[1]); });

    function run(raw) {
      var cmd = raw.trim();
      if (!cmd) return;
      line('yash@portfolio:~$ ' + cmd, 'dim-line');
      history.push(cmd);
      hIndex = history.length;
      var parts = cmd.split(/\s+/);
      var base = parts[0].toLowerCase();
      var arg = parts.slice(1).join(' ').toLowerCase();

      switch (base) {
        case 'help':
          line('Available commands:', 'ok');
          [['whoami', 'short profile'],
           ['projects', 'list selected projects'],
           ['project <id>', 'open a project — e.g. project surya'],
           ['skills', 'stack summary by category'],
           ['stack', 'core languages and frameworks'],
           ['contact', 'email, GitHub and LinkedIn'],
           ['resume', 'download the one-page PDF'],
           ['open <github|linkedin|email>', 'open a destination'],
           ['date', 'current time in Hubballi (IST)'],
           ['clear', 'clear the terminal'],
           ['sudo', 'nice try']
          ].forEach(function (c) { line('  ' + c[0].padEnd(26, ' ') + ' ' + c[1]); });
          break;
        case 'whoami':
          line('Yash P Chavan \u2014 Full Stack Developer & Interface Designer', 'ok');
          line('BCA \'27, KLE Technological University, Hubballi. USN 01FE24BCA030.');
          line('Focus: full-stack products, applied GenAI, real-time systems and 3D interfaces.');
          break;
        case 'projects':
          line('Selected work:', 'ok');
          PROJECTS.forEach(function (p, i) {
            line('  ' + String(i + 1).padStart(2, '0') + '  ' + p.id.padEnd(10, ' ') + ' ' + p.name + ' \u2014 ' + p.catLabel);
          });
          line('Run "project <id>" for the engineering notes.');
          break;
        case 'project': {
          if (!arg) {
            line('Pick a project: ' + Object.keys(byId).join(', '), 'ok');
            break;
          }
          var found = null;
          Object.keys(byId).forEach(function (k) {
            if (arg && (k === arg || byId[k].name.toLowerCase().indexOf(arg) !== -1)) found = byId[k];
          });
          if (!found) {
            line('No project matched "' + arg + '". Try: ' + Object.keys(byId).join(', '), 'err');
            break;
          }
          line(found.name + ' \u2014 ' + found.catLabel, 'ok');
          line(found.pitch);
          found.bullets.forEach(function (b) { line('  \u2022 ' + b); });
          line('Stack: ' + found.stack.join(' \u00B7 '));
          var d = rich('');
          d.appendChild(link('Open repository \u2197', found.link));
          selectProject(found.id);
          break;
        }
        case 'skills':
          line('Stack by orbit:', 'ok');
          Object.keys(SKILL_CATS).forEach(function (catKey) {
            var names = SKILLS.filter(function (s) { return s.cat === catKey; }).map(function (s) { return s.name; });
            line('  ' + SKILL_CATS[catKey].label + ': ' + names.join(', '));
          });
          break;
        case 'stack':
          line('Languages: Python, JavaScript (ES6+), SQL, Java, C/C++, HTML5, CSS3');
          line('Web: React, Vite, Node.js, Express, FastAPI, Tailwind, Socket.io, Mapbox GL');
          line('AI/Data: Gemini API, ChromaDB, NumPy, Pandas, Streamlit, Plotly');
          line('Tools: MongoDB, PostgreSQL, Docker, JWT, Git/GitHub, Jest, PyTest, Capacitor');
          break;
        case 'contact':
          line('Email: chavanyash1429@gmail.com', 'ok');
          var c1 = rich(''); c1.appendChild(link('github.com/Yash-Chavan-29 \u2197', 'https://github.com/Yash-Chavan-29'));
          var c2 = rich(''); c2.appendChild(link('linkedin.com/in/yash-chavan-29sep \u2197', 'https://linkedin.com/in/yash-chavan-29sep'));
          break;
        case 'resume':
          line('Opening the verified one-page résumé\u2026', 'ok');
          window.open('assets/Yash_Chavan_Resume.pdf', '_blank', 'noopener');
          break;
        case 'open':
          if (arg === 'github') window.open('https://github.com/Yash-Chavan-29', '_blank', 'noopener');
          else if (arg === 'linkedin') window.open('https://linkedin.com/in/yash-chavan-29sep', '_blank', 'noopener');
          else if (arg === 'email' || arg === 'mail') window.location.href = 'mailto:chavanyash1429@gmail.com';
          else line('Usage: open <github|linkedin|email>', 'err');
          break;
        case 'date': {
          var stamp = new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Asia/Kolkata', dateStyle: 'full', timeStyle: 'medium', hour12: false
          }).format(new Date());
          line(stamp + ' (IST)');
          break;
        }
        case 'clear':
          body.innerHTML = '';
          break;
        case 'sudo':
          line('Permission denied: you are not in the sudoers file.', 'err');
          line('This incident has been reported to no one. Try "help".');
          break;
        case 'orbit':
          line('Drifting\u2026 orbit stable. Try clicking the satellite in the hero.', 'ok');
          document.getElementById('hero-visual') && document.getElementById('hero-visual').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
          break;
        default:
          line('command not found: ' + base + ' \u2014 type "help"', 'err');
      }
      if (base !== 'clear' && base !== 'projects') body.scrollTop = body.scrollHeight;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var value = input.value;
      input.value = '';
      run(value);
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!history.length) return;
        hIndex = Math.max(0, hIndex - 1);
        input.value = history[hIndex] || '';
        setTimeout(function () { input.setSelectionRange(input.value.length, input.value.length); }, 0);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        hIndex = Math.min(history.length, hIndex + 1);
        input.value = history[hIndex] || '';
      }
    });
    $$('#term-chips [data-cmd]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        run(btn.getAttribute('data-cmd'));
        input.focus();
      });
    });
  }

  /* ============================================================
     CONTACT
     ============================================================ */
  var toastTimer = null;
  function toast(message) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 3200);
  }

  function initContact() {
    var copyBtn = $('#email-copy');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var email = copyBtn.getAttribute('data-email');
        var done = function () {
          copyBtn.classList.add('copied');
          var label = copyBtn.querySelector('i');
          if (label) label.textContent = 'copied';
          toast('Email copied — talk soon.');
          setTimeout(function () {
            copyBtn.classList.remove('copied');
            if (label) label.textContent = 'copy';
          }, 2400);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(done, function () { legacyCopy(email, done); });
        } else {
          legacyCopy(email, done);
        }
      });
    }

    var form = $('#contact-form');
    if (!form) return;
    var fields = {
      name: $('#cf-name'),
      email: $('#cf-email'),
      message: $('#cf-message')
    };
    function errorFor(id, msg) {
      var el = $('[data-error-for="' + id + '"]');
      var field = $('#' + id).closest('.field');
      if (el) el.textContent = msg || '';
      if (field) field.classList.toggle('has-error', !!msg);
    }
    Object.keys(fields).forEach(function (key) {
      var el = fields[key];
      if (!el) return;
      el.addEventListener('input', function () { errorFor(el.id, ''); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = fields.name.value.trim();
      var email = fields.email.value.trim();
      var message = fields.message.value.trim();
      var ok = true;
      errorFor('cf-name', '');
      errorFor('cf-email', '');
      errorFor('cf-message', '');
      if (name.length < 2) { errorFor('cf-name', 'Add your name so I know who I am replying to.'); ok = false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { errorFor('cf-email', 'That email does not look complete.'); ok = false; }
      if (message.length < 10) { errorFor('cf-message', 'A sentence or two is enough to get started.'); ok = false; }
      if (!ok) {
        var firstBad = form.querySelector('.field.has-error input, .field.has-error textarea');
        if (firstBad) firstBad.focus();
        return;
      }
      var subject = 'Portfolio enquiry — ' + name;
      var bodyText = message + '\n\n—\n' + name + '\n' + email;
      var href = 'mailto:chavanyash1429@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(bodyText);
      window.location.href = href;
      toast('Email draft opened — hit send and I will reply.');
      form.reset();
    });
  }

  function legacyCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done && done(); } catch (e) { /* noop */ }
    document.body.removeChild(ta);
  }

  /* ============================================================
     MODAL WIRING + INIT
     ============================================================ */
  (function modalWiring() {
    var modal = $('#project-modal');
    if (!modal) return;
    var close = $('#modal-close');
    if (close) close.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) {
      if (e.target.closest('[data-close-modal]')) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });
    var podOpen = $('#pod-open');
    if (podOpen) podOpen.addEventListener('click', function () { openModal(currentProject.id); });
  })();

  document.addEventListener('DOMContentLoaded', function () {});

  /* boot */
  renderProjects();
  initFilters();
  selectProject(PROJECTS[0].id);
  initSkillMap();
  initTerminal();
  initContact();
  refreshTilt();

  try {
    if (window.PortfolioModels) {
      if (window.PortfolioModels.initHero) window.PortfolioModels.initHero();
      if (window.PortfolioModels.initPod) pod = window.PortfolioModels.initPod();
      if (pod) pod.setProject(currentProject);
    }
  } catch (err) {
    if (window.console) console.warn('[portfolio] 3D init skipped:', err);
  }
})();

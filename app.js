/* ==========================================================================
   Comet Trail Cycles — Interactive Motion Graphics & Progressive Enhancements
   Libraries: GSAP 3.12.5 + ScrollTrigger 3.12.5
   Zero analytics, zero trackers, zero cookies, full prefers-reduced-motion.
   ========================================================================== */

(function () {
  'use strict';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let isReducedMotion = reducedMotionQuery.matches;

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer (Accessible Keyboard + Escape Handling)
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('nav-toggle');
  const navDrawer = document.getElementById('nav-drawer');

  function setDrawerOpen(open) {
    if (!navToggle || !navDrawer) return;
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    navDrawer.classList.toggle('is-open', open);
  }

  if (navToggle && navDrawer) {
    navToggle.addEventListener('click', function () {
      const currentlyOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!currentlyOpen);
    });

    navDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
        navToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Live Georgia (America/New_York) Shop Hours Indicator (Client-Side Only)
     Hours: Monday 10AM-5PM; Tuesday-Sunday 10AM-6PM
     ------------------------------------------------------------------------ */
  function updateLiveHours() {
    const statusText = document.getElementById('shop-status-text');
    const statusDot = document.getElementById('shop-status-dot');
    const hoursRows = document.querySelectorAll('.hours-table tr[data-days]');

    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York',
        weekday: 'short',
        hour: 'numeric',
        minute: 'numeric',
        hour12: false
      }).formatToParts(now);

      const map = {};
      parts.forEach(function (p) {
        map[p.type] = p.value;
      });

      const dayLookup = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      const dayNum = dayLookup[map.weekday];
      const hour = parseInt(map.hour, 10) % 24;
      const minute = parseInt(map.minute, 10);

      if (typeof dayNum === 'number' && !Number.isNaN(hour)) {
        const closeHour = dayNum === 1 ? 17 : 18;
        const closeLabel = dayNum === 1 ? '5PM' : '6PM';
        const timeFloat = hour + minute / 60;
        const isOpen = timeFloat >= 10 && timeFloat < closeHour;

        if (statusText && statusDot) {
          if (isOpen) {
            statusText.textContent = 'Open Today Until ' + closeLabel + ' ET';
            statusDot.classList.remove('status-pill__dot--closed');
          } else {
            const nextDay = timeFloat < 10 ? 'Today' : 'Tomorrow';
            statusText.textContent = 'Currently Closed \u00B7 Opens ' + nextDay + ' 10AM ET';
            statusDot.classList.add('status-pill__dot--closed');
          }
        }

        hoursRows.forEach(function (row) {
          const days = (row.getAttribute('data-days') || '').split(',').map(Number);
          if (days.indexOf(dayNum) !== -1) {
            row.classList.add('hours-row--today');
          }
        });
      }
    } catch (_err) {
      // Keep static fallback text if Intl timeZone is unavailable
    }
  }

  updateLiveHours();

  /* ------------------------------------------------------------------------
     3. Interactive Rental Rate Explorer (Strictly Published Rates, No <form>)
     ------------------------------------------------------------------------ */
  const RENTAL_DATA = {
    path: [
      {
        label: '1 Hour',
        amount: '$10',
        detail: 'Path Bike \u00B7 1 Hour ($10 hourly) \u00B7 Walk-in, no reservations.',
        multiDay: false
      },
      {
        label: '2 Hours',
        amount: '$20',
        detail: 'Path Bike \u00B7 2 Hours ($10 hourly) \u00B7 Walk-in, no reservations.',
        multiDay: false
      },
      {
        label: '3 Hours',
        amount: '$30',
        detail: 'Path Bike \u00B7 3 Hours ($10 hourly) \u00B7 Walk-in, no reservations.',
        multiDay: false
      },
      {
        label: 'Full Day',
        amount: '$40',
        detail: 'Path Bike \u00B7 Daily rate ($40 daily) \u00B7 Walk-in, no reservations.',
        multiDay: false
      },
      {
        label: 'Multi-Day',
        amount: 'Call Ahead',
        detail: 'Path Bike \u00B7 Multi-day rental \u00B7 Call 770-819-3279 to reserve (within 24 hrs).',
        multiDay: true
      }
    ],
    road: [
      {
        label: '4-Hour Block',
        amount: '$40',
        detail: 'Road Bike \u00B7 4-hour block ($40) \u00B7 Walk-in, no reservations.',
        multiDay: false
      },
      {
        label: '5 Hours',
        amount: '$50',
        detail: 'Road Bike \u00B7 4-hour block ($40) + 1 additional hour ($10) \u00B7 Walk-in.',
        multiDay: false
      },
      {
        label: '6 Hours',
        amount: '$60',
        detail: 'Road Bike \u00B7 4-hour block ($40) + 2 additional hours ($20) \u00B7 Walk-in.',
        multiDay: false
      },
      {
        label: 'Full Day',
        amount: '$80',
        detail: 'Road Bike \u00B7 Daily rate ($80 daily) \u00B7 Walk-in, no reservations.',
        multiDay: false
      },
      {
        label: 'Multi-Day',
        amount: 'Call Ahead',
        detail: 'Road Bike \u00B7 Multi-day rental \u00B7 Call 770-819-3279 to reserve (within 24 hrs).',
        multiDay: true
      }
    ]
  };

  let activeBike = 'path';
  let activeOptionIndex = 0;

  const bikeBtns = document.querySelectorAll('.segmented-btn[data-bike]');
  const pillsContainer = document.getElementById('duration-pills');
  const rateAmountEl = document.getElementById('rate-amount');
  const rateDetailEl = document.getElementById('rate-detail');
  const rateCtaEl = document.getElementById('rate-cta');

  function renderRateReadout() {
    const options = RENTAL_DATA[activeBike];
    const item = options[activeOptionIndex] || options[0];
    if (rateAmountEl) rateAmountEl.textContent = item.amount;
    if (rateDetailEl) rateDetailEl.textContent = item.detail;

    if (rateCtaEl) {
      if (item.multiDay) {
        rateCtaEl.textContent = 'Call 770-819-3279';
        rateCtaEl.setAttribute('href', 'tel:7708193279');
        rateCtaEl.removeAttribute('target');
        rateCtaEl.removeAttribute('rel');
      } else {
        rateCtaEl.textContent = 'Complete the Waiver';
        rateCtaEl.setAttribute('href', 'https://forms.gle/1KzLYycyBS8TGpGZ8');
        rateCtaEl.setAttribute('target', '_blank');
        rateCtaEl.setAttribute('rel', 'noopener noreferrer');
      }
    }
  }

  function renderDurationPills() {
    if (!pillsContainer) return;
    const options = RENTAL_DATA[activeBike];
    pillsContainer.innerHTML = '';

    options.forEach(function (opt, idx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'duration-pill';
      btn.textContent = opt.label;
      btn.setAttribute('aria-pressed', String(idx === activeOptionIndex));
      btn.addEventListener('click', function () {
        activeOptionIndex = idx;
        pillsContainer.querySelectorAll('.duration-pill').forEach(function (b, bIdx) {
          b.setAttribute('aria-pressed', String(bIdx === activeOptionIndex));
        });
        renderRateReadout();
      });
      pillsContainer.appendChild(btn);
    });
  }

  bikeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const chosen = btn.getAttribute('data-bike');
      if (!chosen || chosen === activeBike) return;
      activeBike = chosen;
      activeOptionIndex = 0;
      bikeBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-bike') === activeBike));
      });
      renderDurationPills();
      renderRateReadout();
    });
  });

  renderDurationPills();
  renderRateReadout();

  /* ------------------------------------------------------------------------
     4. Scroll-Linked Trail Progress Rail & Mini Cyclist Wheel Rotation
     ------------------------------------------------------------------------ */
  const progressTrack = document.getElementById('trail-progress');
  const progressBar = document.getElementById('trail-progress-bar');
  const progressWheels = document.querySelectorAll('.progress-wheel');
  let scrollTicking = false;

  function updateScrollProgress() {
    scrollTicking = false;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
    const pct = (progress * 100).toFixed(2) + '%';

    if (progressBar) {
      progressBar.style.width = pct;
    }
    if (progressTrack) {
      progressTrack.style.setProperty('--scroll-pct', pct);
    }

    if (!isReducedMotion && progressWheels.length) {
      const deg = (window.scrollY * 0.9) % 360;
      progressWheels.forEach(function (w) {
        w.style.transformOrigin = 'center';
        w.style.transformBox = 'fill-box';
        w.style.transform = 'rotate(' + deg.toFixed(1) + 'deg)';
      });
    }
  }

  window.addEventListener(
    'scroll',
    function () {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollProgress);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  updateScrollProgress();

  /* ------------------------------------------------------------------------
     5. Interactive Winding Silver Comet Trail Map (GSAP MotionPath + Fallback)
     ------------------------------------------------------------------------ */
  const trailPath = document.getElementById('trail-motion-path');
  const riderMarker = document.getElementById('trail-rider-marker');
  const waypointBtns = document.querySelectorAll('.waypoint-btn[data-waypoint]');
  const waypointCaption = document.getElementById('waypoint-caption');
  const replayTrailBtn = document.getElementById('ride-trail-btn');

  const WAYPOINTS = {
    smyrna: {
      targetX: 78,
      caption:
        '<strong>Smyrna Area (East):</strong> The Silver Comet Trail begins near Smyrna as a paved rail-trail winding out through suburban neighborhoods and wooded corridors.'
    },
    floyd: {
      targetX: 348,
      caption:
        '<strong>Floyd Road Trailhead (4342 Floyd Rd SW, Mableton, GA):</strong> Comet Trail Cycles sits right on the Silver Comet Trail \u2014 walk in for a Path Bike or Road Bike and roll straight out.'
    },
    alabama: {
      targetX: 918,
      caption:
        '<strong>Alabama State Line \u2192 Chief Ladiga Trail (West):</strong> Roughly 61 miles of paved rail-trail carry riders west to the Alabama state line, connecting directly to the Chief Ladiga Trail.'
    }
  };

  // Find normalized progress (0..1) along SVG path matching a target X coordinate
  function findProgressForX(pathEl, targetX) {
    if (!pathEl || typeof pathEl.getTotalLength !== 'function') return 0.35;
    const total = pathEl.getTotalLength();
    let bestT = 0;
    let bestDist = Infinity;
    const steps = 120;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const pt = pathEl.getPointAtLength(t * total);
      const dist = Math.abs(pt.x - targetX);
      if (dist < bestDist) {
        bestDist = dist;
        bestT = t;
      }
    }
    return bestT;
  }

  let currentTrailT = 0.35;
  let trailTween = null;

  function placeRiderAtProgress(t) {
    if (!trailPath || !riderMarker || typeof trailPath.getTotalLength !== 'function') return;
    const total = trailPath.getTotalLength();
    const clamped = Math.min(1, Math.max(0, t));
    const pt = trailPath.getPointAtLength(clamped * total);
    riderMarker.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ', ' + pt.y.toFixed(1) + ')');
    currentTrailT = clamped;
  }

  function moveRiderToWaypoint(key, animate) {
    const wp = WAYPOINTS[key];
    if (!wp) return;

    waypointBtns.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-waypoint') === key));
    });

    if (waypointCaption) {
      waypointCaption.innerHTML = wp.caption;
    }

    const targetT = findProgressForX(trailPath, wp.targetX);

    if (trailTween) {
      trailTween.kill();
      trailTween = null;
    }

    if (!animate || isReducedMotion || typeof window.gsap === 'undefined') {
      placeRiderAtProgress(targetT);
      return;
    }

    const proxy = { t: currentTrailT };
    trailTween = window.gsap.to(proxy, {
      t: targetT,
      duration: 1.15,
      ease: 'power2.inOut',
      onUpdate: function () {
        placeRiderAtProgress(proxy.t);
      }
    });
  }

  function playFullTrailRide() {
    if (!trailPath || !riderMarker) return;
    if (isReducedMotion || typeof window.gsap === 'undefined') {
      moveRiderToWaypoint('floyd', false);
      return;
    }

    if (trailTween) {
      trailTween.kill();
      trailTween = null;
    }

    const totalLen = trailPath.getTotalLength();
    const proxy = { t: 0 };

    // Animate comet trail line drawing + rider cruising from Smyrna -> Floyd Rd -> Alabama Line
    window.gsap.set(trailPath, { strokeDasharray: totalLen, strokeDashoffset: totalLen });
    trailTween = window.gsap.timeline();

    trailTween.to(trailPath, {
      strokeDashoffset: 0,
      duration: 2.6,
      ease: 'power2.inOut'
    }, 0);

    trailTween.to(proxy, {
      t: 1,
      duration: 2.6,
      ease: 'power2.inOut',
      onUpdate: function () {
        placeRiderAtProgress(proxy.t);
      },
      onComplete: function () {
        // Settle gently back on the Floyd Road Trailhead beacon
        moveRiderToWaypoint('floyd', true);
      }
    }, 0);

    if (waypointCaption) {
      waypointCaption.innerHTML =
        '<strong>Riding the Silver Comet Trail:</strong> Cruising from the Smyrna area past Comet Trail Cycles at Floyd Road all the way west toward the Alabama state line and Chief Ladiga Trail.';
    }
  }

  waypointBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const key = btn.getAttribute('data-waypoint');
      moveRiderToWaypoint(key, true);
    });
  });

  if (replayTrailBtn) {
    replayTrailBtn.addEventListener('click', function () {
      playFullTrailRide();
    });
  }

  // Initialize marker cleanly at Floyd Road Trailhead
  if (trailPath && riderMarker) {
    placeRiderAtProgress(findProgressForX(trailPath, WAYPOINTS.floyd.targetX));
  }

  /* ------------------------------------------------------------------------
     6. GSAP 3.12.5 ScrollTrigger + Path Motion + Counters (Reduced-Motion Safe)
     ------------------------------------------------------------------------ */
  function initGsapAnimations() {
    if (typeof window.gsap === 'undefined') return;
    const gsap = window.gsap;

    if (typeof window.ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', function () {
      // Hero hand-drawn comet smile underline sweep
      const smileArc = document.getElementById('hero-smile-arc');
      if (smileArc && typeof smileArc.getTotalLength === 'function') {
        const arcLen = smileArc.getTotalLength();
        gsap.fromTo(
          smileArc,
          { strokeDasharray: arcLen, strokeDashoffset: arcLen },
          { strokeDashoffset: 0, duration: 1.1, delay: 0.25, ease: 'power3.out' }
        );
      }

      // Multi-layer Hero Parallax Panorama (Sky -> Hills/Suburbs -> Canopy -> Trail)
      if (typeof window.ScrollTrigger !== 'undefined') {
        document.querySelectorAll('.parallax-layer').forEach(function (layer) {
          const depth = parseFloat(layer.getAttribute('data-depth') || '0.2');
          gsap.to(layer, {
            y: depth * 70,
            ease: 'none',
            scrollTrigger: {
              trigger: '.hero',
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6
            }
          });
        });

        // Hero cyclist glides forward along the Silver Comet Trail on scroll
        const heroCyclist = document.getElementById('hero-cyclist');
        if (heroCyclist) {
          gsap.to(heroCyclist, {
            x: 150,
            ease: 'none',
            scrollTrigger: {
              trigger: '.hero',
              start: 'top top',
              end: 'bottom top',
              scrub: 0.8
            }
          });
        }

        // Progressive staggered card entrances (subtle lift, never blocks visibility if JS fails)
        document.querySelectorAll('.reveal-up').forEach(function (el) {
          gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true
            }
          });
        });

        // Factual Stat Counters (~61, ~20, 5, 7)
        document.querySelectorAll('.count-num').forEach(function (el) {
          const target = parseInt(el.getAttribute('data-target') || '0', 10);
          if (!target) return;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.35,
            ease: 'power2.out',
            onUpdate: function () {
              el.textContent = String(Math.round(obj.val));
            },
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true
            }
          });
        });

        // Trigger initial Trail Map cruise when section scrolls into view
        const trailSection = document.getElementById('the-trail');
        if (trailSection && trailPath) {
          const totalLen = trailPath.getTotalLength();
          const floydT = findProgressForX(trailPath, WAYPOINTS.floyd.targetX);

          window.ScrollTrigger.create({
            trigger: '.trail-map-card',
            start: 'top 78%',
            once: true,
            onEnter: function () {
              const proxy = { t: 0 };
              gsap.fromTo(
                trailPath,
                { strokeDasharray: totalLen, strokeDashoffset: totalLen },
                { strokeDashoffset: 0, duration: 1.7, ease: 'power2.out' }
              );
              gsap.to(proxy, {
                t: floydT,
                duration: 1.5,
                ease: 'power2.out',
                onUpdate: function () {
                  placeRiderAtProgress(proxy.t);
                }
              });
            }
          });
        }
      }
    });
  }

  initGsapAnimations();

  /* ------------------------------------------------------------------------
     7. Interactive Comet Cursor & CTA Spark Streak Canvas (Desktop Fine Pointer)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('comet-canvas');
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  if (canvas && isFinePointer && !isReducedMotion) {
    const ctx = canvas.getContext('2d');
    const particles = [];
    let rafId = null;
    let lastEmit = 0;

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const COLORS = ['#f5bd41', '#ef743a', '#fff2cc', '#7be0ad'];

    function spawnSparks(x, y, count, spread) {
      if (isReducedMotion) return;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (Math.random() * 1.4 + 0.35) * spread;
        particles.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.25,
          size: Math.random() * 3 + 1.6,
          alpha: 0.9,
          decay: Math.random() * 0.028 + 0.022,
          color: COLORS[Math.floor(Math.random() * COLORS.length)]
        });
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(drawParticles);
      }
    }

    function drawParticles() {
      if (!ctx) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        p.size *= 0.97;

        if (p.alpha <= 0.02 || p.size <= 0.3) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (particles.length > 0 && !isReducedMotion) {
        rafId = window.requestAnimationFrame(drawParticles);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        rafId = null;
      }
    }

    // Subtle stardust trail when gliding over the Hero or Trail Map
    document.addEventListener(
      'pointermove',
      function (event) {
        if (isReducedMotion) return;
        const now = performance.now();
        if (now - lastEmit < 36) return;

        const target = event.target;
        if (
          target &&
          typeof target.closest === 'function' &&
          (target.closest('.hero') || target.closest('.trail-map-card') || target.closest('.comet-cta'))
        ) {
          lastEmit = now;
          spawnSparks(event.clientX, event.clientY, 2, 0.85);
        }
      },
      { passive: true }
    );

    // Comet burst on primary CTA hover
    document.querySelectorAll('.comet-cta').forEach(function (cta) {
      cta.addEventListener('pointerenter', function () {
        if (isReducedMotion) return;
        const rect = cta.getBoundingClientRect();
        spawnSparks(rect.left + rect.width * 0.5, rect.top + rect.height * 0.5, 10, 2.2);
      });
    });
  }

  // Listen for live prefers-reduced-motion toggle
  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', function (e) {
      isReducedMotion = e.matches;
    });
  }
})();

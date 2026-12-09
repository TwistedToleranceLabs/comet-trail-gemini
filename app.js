/* ==========================================================================
   Comet Trail Cycles — Round 2 Interactive & Motion Controller
   Zero cookies, zero tracking, zero data collection.
   Progressive enhancement: all content & links work without JS or GSAP.
   ========================================================================== */

(function () {
  'use strict';

  const WAIVER_URL = 'https://forms.gle/1KzLYycyBS8TGpGZ8';
  const PHONE_URL = 'tel:7708193279';
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------------
     1. Accessible Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('nav-drawer');
    if (!toggle || !drawer) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      drawer.hidden = !open;
    }

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860 && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Compact Quick Rate Check (Exact Published Rates Only)
     ------------------------------------------------------------------------ */
  function initRateBar() {
    const bikeBtns = document.querySelectorAll('.bike-switch__btn');
    const durationGroup = document.getElementById('duration-group');
    const amountEl = document.getElementById('rate-amount');
    const summaryEl = document.getElementById('rate-summary');
    const actionEl = document.getElementById('rate-action');

    if (!bikeBtns.length || !durationGroup || !amountEl || !summaryEl || !actionEl) return;

    const RATES = {
      path: {
        name: 'Path Bike',
        options: [
          { label: '1 hr', price: '$10', summary: 'Path Bike \u00B7 1 hour ($10 hourly) \u00B7 Walk-in', isMulti: false },
          { label: '2 hrs', price: '$20', summary: 'Path Bike \u00B7 2 hours ($10 hourly) \u00B7 Walk-in', isMulti: false },
          { label: '3 hrs', price: '$30', summary: 'Path Bike \u00B7 3 hours ($10 hourly) \u00B7 Walk-in', isMulti: false },
          { label: 'Full Day', price: '$40', summary: 'Path Bike \u00B7 Daily rate \u00B7 Walk-in', isMulti: false },
          { label: 'Multi-Day', price: 'Call ahead', summary: 'Path Bike \u00B7 Multi-day \u00B7 Call 770-819-3279 (within 24 hrs)', isMulti: true }
        ]
      },
      road: {
        name: 'Road Bike',
        options: [
          { label: '4 hrs', price: '$40', summary: 'Road Bike \u00B7 4-hour block \u00B7 Walk-in', isMulti: false },
          { label: '5 hrs', price: '$50', summary: 'Road Bike \u00B7 4-hr block ($40) + 1 hr ($10) \u00B7 Walk-in', isMulti: false },
          { label: '6 hrs', price: '$60', summary: 'Road Bike \u00B7 4-hr block ($40) + 2 hrs ($20) \u00B7 Walk-in', isMulti: false },
          { label: 'Full Day', price: '$80', summary: 'Road Bike \u00B7 Daily rate \u00B7 Walk-in', isMulti: false },
          { label: 'Multi-Day', price: 'Call ahead', summary: 'Road Bike \u00B7 Multi-day \u00B7 Call 770-819-3279 (within 24 hrs)', isMulti: true }
        ]
      }
    };

    let currentBike = 'path';
    let currentIndex = 0;

    function renderDurations() {
      const opts = RATES[currentBike].options;
      durationGroup.innerHTML = '';
      opts.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'duration-btn';
        btn.dataset.index = String(idx);
        btn.setAttribute('aria-pressed', String(idx === currentIndex));
        btn.textContent = opt.label;
        btn.addEventListener('click', () => {
          currentIndex = idx;
          durationGroup.querySelectorAll('.duration-btn').forEach((b, i) => {
            b.setAttribute('aria-pressed', String(i === currentIndex));
          });
          renderReadout();
        });
        durationGroup.appendChild(btn);
      });
    }

    function renderReadout() {
      const opt = RATES[currentBike].options[currentIndex] || RATES[currentBike].options[0];
      amountEl.textContent = opt.price;
      summaryEl.textContent = opt.summary;

      if (opt.isMulti) {
        actionEl.textContent = 'Call 770-819-3279';
        actionEl.href = PHONE_URL;
        actionEl.removeAttribute('target');
        actionEl.removeAttribute('rel');
      } else {
        actionEl.textContent = 'Complete the Waiver';
        actionEl.href = WAIVER_URL;
        actionEl.setAttribute('target', '_blank');
        actionEl.setAttribute('rel', 'noopener noreferrer');
      }
    }

    bikeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextBike = btn.dataset.bike;
        if (!RATES[nextBike] || nextBike === currentBike) return;
        currentBike = nextBike;
        currentIndex = 0;
        bikeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.bike === currentBike)));
        renderDurations();
        renderReadout();
      });
    });

    renderDurations();
    renderReadout();
  }

  /* ------------------------------------------------------------------------
     3. Interactive Winding Silver Comet Trail Map
     ------------------------------------------------------------------------ */
  function initTrailMap() {
    const glowPath = document.getElementById('trail-glow-path');
    const rider = document.getElementById('trail-rider');
    const caption = document.getElementById('trail-map-caption');
    const stopBtns = document.querySelectorAll('.waypoint-btn');
    const replayBtn = document.getElementById('replay-trail-btn');

    if (!glowPath || !rider || !caption) return;

    const STOPS = {
      smyrna: {
        progress: 0.02,
        html: '<strong>Smyrna Area:</strong> The eastern end of the Silver Comet Trail, where the smooth paved rail-trail begins heading west.'
      },
      floyd: {
        progress: 0.365,
        html: '<strong>Floyd Road Trailhead (4342 Floyd Rd SW):</strong> Comet Trail Cycles sits directly on the Silver Comet Trail &mdash; walk in for hourly or daily rentals and ride straight out the door.'
      },
      alabama: {
        progress: 0.985,
        html: '<strong>Alabama State Line &rarr; Chief Ladiga Trail:</strong> Roughly 61 paved miles west from the Smyrna area, the Silver Comet connects directly into Alabama&rsquo;s Chief Ladiga Trail.'
      }
    };

    const totalLen = typeof glowPath.getTotalLength === 'function' ? glowPath.getTotalLength() : 960;
    const state = { progress: STOPS.floyd.progress };
    let activeTween = null;

    function placeRider(p) {
      const clamped = Math.max(0.01, Math.min(0.99, p));
      if (typeof glowPath.getPointAtLength === 'function') {
        const pt = glowPath.getPointAtLength(clamped * totalLen);
        rider.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
      }
      glowPath.style.strokeDasharray = String(totalLen);
      glowPath.style.strokeDashoffset = String(Math.max(0, totalLen * (1 - clamped)));
    }

    function setActiveButton(stopKey) {
      stopBtns.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.stop === stopKey));
      });
    }

    function moveToStop(stopKey, animate) {
      const stop = STOPS[stopKey];
      if (!stop) return;
      setActiveButton(stopKey);
      caption.innerHTML = stop.html;

      if (activeTween) {
        activeTween.kill();
        activeTween = null;
      }

      if (!animate || reducedMotionQuery.matches || !window.gsap) {
        state.progress = stop.progress;
        placeRider(state.progress);
        return;
      }

      const dist = Math.abs(stop.progress - state.progress);
      const duration = Math.max(0.65, Math.min(1.6, dist * 2.2));
      activeTween = window.gsap.to(state, {
        progress: stop.progress,
        duration,
        ease: 'power2.inOut',
        onUpdate: () => placeRider(state.progress)
      });
    }

    function playFullRide() {
      setActiveButton('alabama');
      caption.innerHTML = STOPS.alabama.html;

      if (activeTween) {
        activeTween.kill();
        activeTween = null;
      }

      if (reducedMotionQuery.matches || !window.gsap) {
        state.progress = STOPS.alabama.progress;
        placeRider(state.progress);
        return;
      }

      state.progress = 0.02;
      placeRider(state.progress);
      activeTween = window.gsap.to(state, {
        progress: STOPS.alabama.progress,
        duration: 2.3,
        ease: 'power2.inOut',
        onUpdate: () => placeRider(state.progress)
      });
    }

    stopBtns.forEach((btn) => {
      btn.addEventListener('click', () => moveToStop(btn.dataset.stop, true));
    });

    if (replayBtn) {
      replayBtn.addEventListener('click', playFullRide);
    }

    // Initial crisp static placement at Floyd Road Trailhead
    placeRider(STOPS.floyd.progress);

    return {
      animateOnScroll: () => {
        if (reducedMotionQuery.matches || !window.gsap) return;
        state.progress = 0.02;
        placeRider(state.progress);
        activeTween = window.gsap.to(state, {
          progress: STOPS.floyd.progress,
          duration: 1.5,
          ease: 'power2.out',
          onUpdate: () => placeRider(state.progress)
        });
      }
    };
  }

  /* ------------------------------------------------------------------------
     4. Purposeful GSAP Motion (Signature Hero + Trail Scroll + Subtle Reveals)
     ------------------------------------------------------------------------ */
  function initMotion(trailController) {
    if (!window.gsap || !window.ScrollTrigger) return;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // A. Signature Hero Moment: clean editorial stagger + cyclist glide + subtle photo parallax
      gsap.from('.hero-stagger', {
        y: 18,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });

      const heroCyclist = document.getElementById('hero-cyclist');
      const heroCometArc = document.getElementById('hero-comet-arc');
      const heroSpokes = document.querySelectorAll('.hero-wheel-spokes');

      if (heroCyclist) {
        gsap.fromTo(
          heroCyclist,
          { x: -110, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.35, ease: 'power3.out' }
        );
      }

      if (heroCometArc && typeof heroCometArc.getTotalLength === 'function') {
        const len = heroCometArc.getTotalLength();
        gsap.fromTo(
          heroCometArc,
          { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: 0, duration: 1.2, delay: 0.18, ease: 'power2.out' }
        );
      }

      if (heroSpokes.length) {
        gsap.to(heroSpokes, {
          rotation: 360,
          transformOrigin: '50% 50%',
          duration: 4.5,
          repeat: -1,
          ease: 'none'
        });
      }

      const heroPhoto = document.getElementById('hero-photo');
      if (heroPhoto) {
        gsap.to(heroPhoto, {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }

      // B. Scroll Moment #1: Trail Map glide on arrival
      if (trailController && typeof trailController.animateOnScroll === 'function') {
        ScrollTrigger.create({
          trigger: '.trail-map',
          start: 'top 80%',
          once: true,
          onEnter: () => trailController.animateOnScroll()
        });
      }

      // C. Scroll Moment #2: Restrained editorial band reveals
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, {
          y: 18,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true
          }
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initRateBar();
    const trailController = initTrailMap();
    initMotion(trailController);
  });
})();

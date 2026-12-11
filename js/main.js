/* ==========================================================================
   Sarrah Bastawala — Portfolio Interactions & Vertical Marquee Engine
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Marquee Data (Phrase -> Dynamic Monospace Subtitle -> Target Section) */
  const MARQUEE_ITEMS = [
    {
      phrase: 'simulating open-source communities',
      subtitle: 'LLAMOSC · NeurIPS 2026 SocialAgent Workshop',
      target: 'research',
      tab: 'research'
    },
    {
      phrase: 'governance as a safety net',
      subtitle: 'LLM Agent-Based Study of Contributor Burnout',
      target: 'research',
      tab: 'research'
    },
    {
      phrase: 'human-AI coordination layers',
      subtitle: 'Orthogonal Lab & JOPRO · Foresight Institute Grant',
      target: 'research',
      tab: 'research'
    },
    {
      phrase: 'agents that design game levels',
      subtitle: 'LevelGPT · LLM Agents in Games',
      target: 'research',
      tab: 'research'
    },
    {
      phrase: 'turning bank policies into pricing rules',
      subtitle: 'Agentic Rule Framework · Oracle Financial Services',
      target: 'experience',
      tab: 'experience'
    },
    {
      phrase: 'generating MCP servers from OpenAPI',
      subtitle: '1st Place · Oracle AI Productivity Hackathon',
      target: 'experience',
      tab: 'experience'
    },
    {
      phrase: 'running ML inference in WebAssembly',
      subtitle: 'Rust OCR & ML Pipeline · WasmEdge (CNCF)',
      target: 'open-source',
      tab: 'open-source'
    },
    {
      phrase: 'optimizing differential equation solvers',
      subtitle: 'SUNDIALS / ODE Wrappers · GNU Octave (GSoC)',
      target: 'open-source',
      tab: 'open-source'
    },
    {
      phrase: 'mentoring the next open-source cohort',
      subtitle: 'GSoC Mentor · INCF & Orthogonal Lab',
      target: 'open-source',
      tab: 'open-source'
    }
  ];

  /* 2. Announcement Bar Dismiss */
  const announcementBar = document.getElementById('announcementBar');
  const announcementClose = document.getElementById('announcementClose');
  if (announcementBar && announcementClose) {
    announcementClose.addEventListener('click', () => {
      announcementBar.classList.add('is-hidden');
    });
  }

  /* 3. Mobile Nav Drawer */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  /* 4. Section Tab Navigation & Breadcrumb Sync */
  const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
  const sections = Array.from(document.querySelectorAll('.content-section'));
  const breadcrumbCurrent = document.getElementById('breadcrumbCurrent');
  const topNavLinks = Array.from(document.querySelectorAll('.nav-links a[data-section]'));

  const TAB_LABELS = {
    overview: 'Overview',
    research: 'Research',
    'open-source': 'Open Source',
    'research-experience': 'Research Experience',
    experience: 'Industry Experience',
    talks: 'Talks & Writing',
    about: 'About'
  };

  function setActiveTab(tabKey, { scrollToSection = false, targetId = null } = {}) {
    tabButtons.forEach((btn) => {
      const active = btn.dataset.tab === tabKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    topNavLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.section === tabKey);
    });

    if (breadcrumbCurrent) {
      breadcrumbCurrent.textContent = TAB_LABELS[tabKey] || 'Overview';
    }

    sections.forEach((section) => {
      const show = tabKey === 'overview' || section.dataset.tabGroup === tabKey;
      section.classList.toggle('is-hidden', !show);
    });

    if (scrollToSection) {
      const destId = targetId || (tabKey === 'overview' ? 'sectionNav' : tabKey);
      const el = document.getElementById(destId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (el.classList.contains('content-section')) {
          el.classList.remove('is-pulsed');
          void el.offsetWidth; // trigger reflow
          el.classList.add('is-pulsed');
        }
      }
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveTab(btn.dataset.tab);
    });
  });

  topNavLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const sectionKey = link.dataset.section;
      if (!sectionKey) return;
      e.preventDefault();
      if (navLinks && navLinks.classList.contains('is-open')) {
        navLinks.classList.remove('is-open');
        if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
      }
      setActiveTab(sectionKey, { scrollToSection: true, targetId: sectionKey });
    });
  });

  // Wire "Explore all work" and any in-page tab trigger links
  document.querySelectorAll('[data-jump-tab]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const tabKey = trigger.dataset.jumpTab;
      const targetId = trigger.dataset.jumpTarget || tabKey;
      setActiveTab(tabKey, { scrollToSection: true, targetId });
    });
  });

  /* 5. Smooth Continuous Vertical Marquee */
  const viewport = document.getElementById('marqueeViewport');
  const track = document.getElementById('marqueeTrack');
  const captionEl = document.getElementById('marqueeCaption');

  if (viewport && track && captionEl) {
    // Render 3 identical copies for seamless infinite vertical looping
    const COPIES = 3;
    const itemButtons = [];

    for (let copy = 0; copy < COPIES; copy++) {
      MARQUEE_ITEMS.forEach((item, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'marquee-item';
        btn.textContent = item.phrase;
        btn.dataset.index = String(idx);
        if (copy !== 1) {
          btn.setAttribute('tabindex', '-1');
          btn.setAttribute('aria-hidden', 'true');
        }

        btn.addEventListener('mouseenter', () => {
          hoveredButton = btn;
          highlightButton(btn, item.subtitle);
        });

        btn.addEventListener('mouseleave', () => {
          hoveredButton = null;
        });

        btn.addEventListener('click', () => {
          setActiveTab('overview', { scrollToSection: true, targetId: item.target });
        });

        track.appendChild(btn);
        itemButtons.push(btn);
      });
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isPaused = false;
    let hoveredButton = null;
    let activeButton = null;
    let lastSubtitle = '';

    // Measure item height dynamically so responsive CSS stays in sync
    function getItemHeight() {
      const first = itemButtons[0];
      return first ? first.getBoundingClientRect().height || 40 : 40;
    }

    let itemHeight = getItemHeight();
    let singleSetHeight = itemHeight * MARQUEE_ITEMS.length;
    // Start scrolled near middle copy so both above & below items fill the mask immediately
    let offset = singleSetHeight - itemHeight * 3;
    const SPEED_PX_PER_SEC = 22; // Calm, editorial drift
    let lastTimestamp = null;

    function highlightButton(btn, subtitle) {
      if (activeButton && activeButton !== btn) {
        activeButton.classList.remove('is-active');
      }
      if (btn) {
        btn.classList.add('is-active');
        activeButton = btn;
      }
      if (subtitle && subtitle !== lastSubtitle) {
        lastSubtitle = subtitle;
        captionEl.textContent = subtitle;
      }
    }

    function updateCenteredItem() {
      if (hoveredButton) return;
      const vpRect = viewport.getBoundingClientRect();
      const centerY = vpRect.top + vpRect.height / 2;

      let closestBtn = null;
      let closestDist = Infinity;

      for (let i = 0; i < itemButtons.length; i++) {
        const rect = itemButtons[i].getBoundingClientRect();
        const itemCenterY = rect.top + rect.height / 2;
        const dist = Math.abs(itemCenterY - centerY);
        if (dist < closestDist) {
          closestDist = dist;
          closestBtn = itemButtons[i];
        }
      }

      if (closestBtn) {
        const idx = Number(closestBtn.dataset.index);
        highlightButton(closestBtn, MARQUEE_ITEMS[idx].subtitle);
      }
    }

    function tick(timestamp) {
      if (lastTimestamp === null) lastTimestamp = timestamp;
      const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.1);
      lastTimestamp = timestamp;

      if (!isPaused && !prefersReducedMotion) {
        offset += SPEED_PX_PER_SEC * dt;
        if (offset >= singleSetHeight * 2) {
          offset -= singleSetHeight;
        }
        track.style.transform = `translate3d(0, ${-offset}px, 0)`;
        updateCenteredItem();
      }

      window.requestAnimationFrame(tick);
    }

    viewport.addEventListener('mouseenter', () => {
      isPaused = true;
    });

    viewport.addEventListener('mouseleave', () => {
      isPaused = false;
      hoveredButton = null;
      updateCenteredItem();
    });

    viewport.addEventListener('focusin', () => {
      isPaused = true;
    });

    viewport.addEventListener('focusout', () => {
      isPaused = false;
    });

    window.addEventListener('resize', () => {
      itemHeight = getItemHeight();
      singleSetHeight = itemHeight * MARQUEE_ITEMS.length;
    });

    // Initial position & highlight
    track.style.transform = `translate3d(0, ${-offset}px, 0)`;
    updateCenteredItem();
    window.requestAnimationFrame(tick);
  }

  /* 6. Interactive Editorial Detail Drawer */
  const backdrop = document.getElementById('detailModal');
  const drawer = document.getElementById('detailDrawer');
  const closeBtn = document.getElementById('detailClose');
  const badgeEl = document.getElementById('detailBadge');
  const titleEl = document.getElementById('detailTitle');
  const datesEl = document.getElementById('detailDates');
  const metaEl = document.getElementById('detailMeta');
  const metricsEl = document.getElementById('detailMetrics');
  const bodyEl = document.getElementById('detailBody');
  const highlightsWrap = document.getElementById('detailHighlightsWrap');
  const highlightsEl = document.getElementById('detailHighlights');
  const tagsEl = document.getElementById('detailTags');
  const linksEl = document.getElementById('detailLinks');

  let lastFocusedEl = null;

  function openDetail(key) {
    const data = window.PORTFOLIO_DETAILS && window.PORTFOLIO_DETAILS[key];
    if (!data || !backdrop) return;

    lastFocusedEl = document.activeElement;
    badgeEl.textContent = data.badge || '';
    titleEl.textContent = data.title || '';
    datesEl.textContent = data.dates || '';

    metaEl.innerHTML = (data.meta || [])
      .map(
        (m) =>
          `<div class="detail-meta-row"><span class="detail-meta-label">${m.label}</span><span class="detail-meta-value">${m.value}</span></div>`
      )
      .join('');

    metricsEl.innerHTML = (data.metrics || [])
      .map(
        (m) =>
          `<div class="detail-metric-box"><div class="detail-metric-val">${m.value}</div><div class="detail-metric-lbl">${m.label}</div></div>`
      )
      .join('');
    metricsEl.style.display = data.metrics && data.metrics.length ? 'grid' : 'none';

    bodyEl.innerHTML = (data.paragraphs || []).map((p) => `<p>${p}</p>`).join('');

    if (data.highlights && data.highlights.length) {
      highlightsWrap.style.display = 'block';
      highlightsEl.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join('');
    } else {
      highlightsWrap.style.display = 'none';
    }

    tagsEl.innerHTML = (data.tags || []).map((t) => `<span class="detail-tag">${t}</span>`).join('');

    linksEl.innerHTML = (data.links || [])
      .map(
        (l, idx) =>
          `<a class="pill-link${idx === 0 ? ' pill-link-primary' : ''}" href="${l.href}" target="_blank" rel="noopener noreferrer">${l.label} &rarr;</a>`
      )
      .join('');

    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (drawer) drawer.scrollTop = 0;
    if (closeBtn) closeBtn.focus();
  }

  function closeDetail() {
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  if (backdrop) {
    document.querySelectorAll('[data-detail]').forEach((el) => {
      el.addEventListener('click', (e) => {
        // Don't hijack direct external link clicks inside cards
        if (e.target.closest('a[href]')) return;
        openDetail(el.dataset.detail);
      });
      el.addEventListener('keydown', (e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('a[href]')) {
          e.preventDefault();
          openDetail(el.dataset.detail);
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeDetail);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeDetail();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
        closeDetail();
      }
    });
  }
})();


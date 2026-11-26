/* ============================================================
   LinguaWorld – main.js
   Shared JS: Navbar, Theme, Scroll, Animations, FAQ, etc.
============================================================ */

(function () {
  'use strict';

  /* ── Navbar scroll effect ── */
  const navbar = document.querySelector('.navbar-custom');
  if (navbar) {
    const handleScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  /* ── Dark / Light Theme Toggle ── */
  const initTheme = () => {
    const saved = localStorage.getItem('lw-theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
  };
  initTheme();

  const themeBtns = document.querySelectorAll('.theme-toggle');
  themeBtns.forEach((themeBtn) => {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('lw-theme', next);
    });
  });

  /* ── RTL Toggle ── */
  const applyDirection = (dir) => {
    document.documentElement.setAttribute('dir', dir);
    const toRtl = dir !== 'rtl';
    document.querySelectorAll('.rtl-toggle').forEach(btn => {
      btn.innerHTML = '<span class="rtl-label">' + (toRtl ? 'RTL' : 'LTR') + '</span>';
      const label = toRtl ? 'Switch to RTL' : 'Switch to LTR';
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
      btn.setAttribute('aria-pressed', String(dir === 'rtl'));
      btn.classList.toggle('is-active', dir === 'rtl');
    });
  };
  applyDirection(localStorage.getItem('lw-dir') === 'rtl' ? 'rtl' : 'ltr');
  document.querySelectorAll('.rtl-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('dir') === 'rtl' ? 'ltr' : 'rtl';
      localStorage.setItem('lw-dir', next);
      applyDirection(next);
    });
  });

  /* ── Scroll Reveal Animations ── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));
  }

  /* ── Progress Bars Animate ── */
  const progressBars = document.querySelectorAll('[data-width]');
  if (progressBars.length) {
    const pbObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.getAttribute('data-width') + '%';
          pbObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    progressBars.forEach(bar => { bar.style.width = '0%'; pbObserver.observe(bar); });
  }

  /* ── FAQ Accordion ── */
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(openItem => openItem.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ── Filter Buttons ── */
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      const group = this.closest('.filter-bar');
      if (group) group.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const filter = this.getAttribute('data-filter');
      const container = document.querySelector(this.getAttribute('data-target') || '.filter-container');
      if (container && filter) {
        container.querySelectorAll('[data-category]').forEach(item => {
          if (filter === 'all' || item.getAttribute('data-category') === filter) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      }
    });
  });

  /* ── Back to Top ── */
  const btt = document.querySelector('.back-to-top');
  if (btt) {
    window.addEventListener('scroll', () => {
      btt.classList.toggle('show', window.scrollY > 300);
    }, { passive: true });
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ── Smooth scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 90;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── Language Search (Languages page) ── */
  const langSearch = document.getElementById('langSearch');
  if (langSearch) {
    langSearch.addEventListener('input', function () {
      const q = this.value.toLowerCase();
      document.querySelectorAll('.lang-card').forEach(card => {
        const name = card.querySelector('.lang-name')?.textContent.toLowerCase() || '';
        card.closest('.lang-col').style.display = name.includes(q) ? '' : 'none';
      });
    });
  }

  /* ── Countdown Timer (Coming Soon page) ── */
  const countdownTarget = document.getElementById('countdown-target');
  if (countdownTarget) {
    const target = new Date(countdownTarget.getAttribute('data-date')).getTime();
    const pad = n => String(n).padStart(2, '0');
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) { clearInterval(timer); return; }
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      ['days','hours','mins','secs'].forEach((k, i) => {
        const el = document.getElementById('cd-' + k);
        if (el) el.textContent = pad([days,hours,mins,secs][i]);
      });
    };
    tick();
    const timer = setInterval(tick, 1000);
  }

  /* ── File Upload UI ── */
  const fileUpload = document.querySelector('.file-upload-area');
  if (fileUpload) {
    const input = fileUpload.querySelector('input[type="file"]');
    fileUpload.addEventListener('click', () => input && input.click());
    fileUpload.addEventListener('dragover', e => { e.preventDefault(); fileUpload.classList.add('dragover'); });
    fileUpload.addEventListener('dragleave', () => fileUpload.classList.remove('dragover'));
    fileUpload.addEventListener('drop', e => {
      e.preventDefault(); fileUpload.classList.remove('dragover');
      if (input) { input.files = e.dataTransfer.files; updateFileLabel(e.dataTransfer.files); }
    });
    if (input) input.addEventListener('change', e => updateFileLabel(e.target.files));
    function updateFileLabel(files) {
      const label = fileUpload.querySelector('.file-label');
      if (label && files.length) label.textContent = Array.from(files).map(f => f.name).join(', ');
    }
  }

  /* ── Form Validation ── */
  document.querySelectorAll('form[data-validate]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('[required]').forEach(field => {
        const wrap = field.closest('.form-group');
        if (!field.value.trim()) {
          valid = false;
          field.classList.add('is-invalid');
          if (wrap) wrap.querySelector('.invalid-feedback')?.style.setProperty('display', 'block');
        } else {
          field.classList.remove('is-invalid');
          if (wrap) wrap.querySelector('.invalid-feedback')?.style.setProperty('display', 'none');
        }
      });
      if (valid) {
        const btn = form.querySelector('[type="submit"]');
        if (btn) {
          const orig = btn.innerHTML;
          btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
          btn.disabled = true;
          setTimeout(() => {
            btn.innerHTML = orig;
            btn.disabled = false;
            showToast('Message sent successfully! We\'ll respond within 24 hours.');
          }, 1800);
        }
      }
    });
    form.querySelectorAll('[required]').forEach(field => {
      field.addEventListener('input', () => {
        if (field.value.trim()) field.classList.remove('is-invalid');
      });
    });
  });

  /* ── Toast Notification ── */
  window.showToast = function (msg, type = 'success') {
    let container = document.querySelector('.toast-container-custom');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container-custom';
      container.style.cssText = 'position:fixed;bottom:32px;left:50%;transform:translateX(-50%);z-index:9999;';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.style.cssText = `background:${type === 'success' ? '#0D9488' : '#EF4444'};color:white;padding:14px 24px;border-radius:12px;font-weight:600;font-size:15px;box-shadow:0 8px 30px rgba(0,0,0,0.2);margin-top:8px;animation:slideUp 0.3s ease;`;
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
  };

  /* ── Tab Switching ── */
  document.querySelectorAll('[data-tab-target]').forEach(btn => {
    btn.addEventListener('click', function () {
      const target = this.getAttribute('data-tab-target');
      const group = this.getAttribute('data-tab-group');
      document.querySelectorAll(`[data-tab-group="${group}"]`).forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      document.querySelectorAll(`[data-tab-panel]`).forEach(panel => {
        panel.style.display = panel.getAttribute('data-tab-panel') === target ? '' : 'none';
      });
    });
  });

  /* ── Stats counter animation ── */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const cObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-count'), 10);
          const suffix = el.getAttribute('data-suffix') || '';
          let start = 0;
          const duration = 2000;
          const step = target / (duration / 16);
          const timer = setInterval(() => {
            start = Math.min(start + step, target);
            el.textContent = Math.floor(start) + suffix;
            if (start >= target) clearInterval(timer);
          }, 16);
          cObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => cObserver.observe(el));
  }

  /* ── Password Toggle ── */
  document.querySelectorAll('.password-toggle').forEach(btn => {
    btn.addEventListener('click', function () {
      const input = this.previousElementSibling;
      if (input && input.type === 'password') {
        input.type = 'text'; this.innerHTML = '<i class="fas fa-eye-slash"></i>';
      } else if (input) {
        input.type = 'password'; this.innerHTML = '<i class="fas fa-eye"></i>';
      }
    });
  });

  /* ── Blog cards send their image to the details page ── */
  document.querySelectorAll('.blog-card, .featured-post-card').forEach(card => {
    const img = card.querySelector('.blog-card-img img, .featured-post-img img');
    if (!img) return;
    const src = img.getAttribute('src');
    const alt = img.getAttribute('alt') || '';
    card.querySelectorAll('a[href="blog-details.html"]').forEach(link => {
      link.href = 'blog-details.html?img=' + encodeURIComponent(src) + '&alt=' + encodeURIComponent(alt);
    });
  });

  /* ── Blog details hero uses the clicked card image ── */
  const blogParams = new URLSearchParams(window.location.search);
  const articleHero = document.querySelector('.article-hero-img');
  if (articleHero && blogParams.has('img')) {
    const heroSrc = blogParams.get('img');
    if (/^https:\/\/images\.unsplash\.com\//.test(heroSrc)) articleHero.src = heroSrc;
    const heroAlt = blogParams.get('alt');
    if (heroAlt) articleHero.alt = heroAlt;
  }

  /* ── Active nav link (current page, both desktop + mobile) ── */
  const setActiveNavLink = () => {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    const pageMap = {
      'service-details.html': 'services.html',
      'blog-details.html': 'blog.html'
    };
    const target = pageMap[page] || page;
    const links = document.querySelectorAll('.nav-link-custom');
    links.forEach(link => {
      const isActive = link.getAttribute('href') === target;
      link.classList.toggle('active', isActive);
      if (isActive) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  };
  setActiveNavLink();

  /* ── Scroll spy for in-page anchor links only ── */
  const sections = document.querySelectorAll('section[id]');
  const anchorLinks = document.querySelectorAll('.nav-link-custom[href^="#"]');
  if (sections.length && anchorLinks.length) {
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
      });
      anchorLinks.forEach(link => {
        const isActive = link.getAttribute('href') === '#' + current;
        link.classList.toggle('active', isActive);
        if (isActive) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }, { passive: true });
  }

})();

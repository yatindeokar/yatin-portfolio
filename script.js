/* ============================================================
   YATIN I. DEOKAR — PORTFOLIO SCRIPTS
   Theme toggle, animations, counters, navigation
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavigation();
  initScrollAnimations();
  initMetricCounters();
  initSmoothScroll();
  initActiveNavHighlight();
  initHeroCanvas();
  initCustomCursor();
  initDownloadResume();
  initTimelineToggles();
});

/* ==================== THEME TOGGLE ==================== */
function initThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  const html = document.documentElement;

  // Load saved theme or default to dark
  const savedTheme = localStorage.getItem('yd-theme');
  if (savedTheme) {
    html.setAttribute('data-theme', savedTheme);
  } else {
    html.setAttribute('data-theme', 'dark');
  }

  toggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('yd-theme', next);
  });

  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('yd-theme')) {
      html.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    }
  });
}

/* ==================== NAVIGATION ==================== */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Scroll effect
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = scrollY;
  }, { passive: true });

  // Mobile toggle
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !expanded);
    navMenu.classList.toggle('open');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
  });

  // Close on link click (mobile)
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('open') &&
      !navMenu.contains(e.target) &&
      !navToggle.contains(e.target)) {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

/* ==================== SCROLL ANIMATIONS ==================== */
function initScrollAnimations() {
  // Select elements to animate
  const revealElements = document.querySelectorAll(
    '.section-header, .strength-item, .innovation-card, .timeline-item, ' +
    '.metric-card, .project-card, .app-card, .stack-category, .pillar, .contact-card, ' +
    '.about-lead, .philosophy-quote, .projects-sub-heading, .blog-card, .beyond-item'
  );

  // Add reveal class
  revealElements.forEach(el => {
    el.classList.add('reveal');
  });

  // Intersection Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Stagger animation
        const parent = entry.target.parentElement;
        const siblings = parent ? Array.from(parent.children).filter(c => c.classList.contains('reveal')) : [];
        const idx = siblings.indexOf(entry.target);
        const delay = Math.min(idx * 80, 400);

        setTimeout(() => {
          entry.target.classList.add('active');
        }, delay);

        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* ==================== METRIC COUNTERS ==================== */
function initMetricCounters() {
  const counters = document.querySelectorAll('.counter');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(el) {
  const card = el.closest('.metric-card');
  const target = parseInt(card.dataset.count, 10);
  const suffix = card.dataset.suffix || '';
  const duration = 1500;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);

    el.textContent = current;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

/* ==================== SMOOTH SCROLL ==================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offsetTop = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* ==================== ACTIVE NAV HIGHLIGHT ==================== */
function initActiveNavHighlight() {
  const sections = document.querySelectorAll('.section, .hero');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: '-80px 0px -50% 0px'
  });

  sections.forEach(section => observer.observe(section));
}

/* ==================== HERO CANVAS ANIMATION ==================== */
function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const hero = canvas.parentElement;
  let animationId;
  let particles = [];
  let codeSymbols = [];
  let mouse = { x: -999, y: -999 };

  // Code symbols related to programming
  const symbols = [
    '{', '}', '<', '/>', '=>', '()', ';', '//', '#',
    '[ ]', '&&', '||', '!=', '==', '++', '--', '**',
    'fn', 'if', '0x', '01', '<>', '::',  '$', '%',
    'import', 'class', 'async', 'await', 'return', 'const',
    'void', 'null', 'true', 'int', 'def', 'pub'
  ];

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    const rect = hero.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
  }

  function getThemeColors() {
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    return {
      particleColor: isDark ? 'rgba(120, 140, 255, 0.18)' : 'rgba(60, 80, 200, 0.12)',
      lineColor: isDark ? 'rgba(120, 140, 255, 0.2)' : 'rgba(60, 80, 200, 0.15)',
      symbolColor: isDark ? 'rgba(160, 180, 255, 0.3)' : 'rgba(50, 70, 180, 0.22)',
      glowColor: isDark ? 'rgba(0, 212, 170, 0.25)' : 'rgba(0, 170, 140, 0.15)',
      accentGlow: isDark ? 'rgba(120, 140, 255, 0.8)' : 'rgba(60, 80, 200, 0.6)',
    };
  }

  // Particle class for the network
  class Particle {
    constructor(w, h) {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 3 + 2;
      this.baseRadius = this.radius;
      this.pulseOffset = Math.random() * Math.PI * 2;
      this.isAccent = Math.random() < 0.15; // 15% accent colored
    }

    update(w, h, time) {
      this.x += this.vx;
      this.y += this.vy;

      // Soft pulse
      this.radius = this.baseRadius + Math.sin(time * 0.002 + this.pulseOffset) * 0.4;

      // Mouse interaction - gentle repulsion
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        const force = (120 - dist) / 120 * 0.3;
        this.x += (dx / dist) * force;
        this.y += (dy / dist) * force;
      }

      // Wrap around edges
      if (this.x < -10) this.x = w + 10;
      if (this.x > w + 10) this.x = -10;
      if (this.y < -10) this.y = h + 10;
      if (this.y > h + 10) this.y = -10;
    }

    draw(ctx, colors) {
      const color = this.isAccent ? colors.glowColor : colors.particleColor;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      // Glow effect for accent particles
      if (this.isAccent) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius * 4, 0, Math.PI * 2);
        ctx.fillStyle = this.isAccent ? 'rgba(0, 212, 170, 0.15)' : 'rgba(100, 120, 255, 0.1)';
        ctx.fill();
      }
    }
  }

  // Floating code symbol class
  class CodeSymbol {
    constructor(w, h) {
      this.text = symbols[Math.floor(Math.random() * symbols.length)];
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.vx = (Math.random() - 0.5) * 0.15;
      this.vy = -Math.random() * 0.25 - 0.05; // Drift upward slowly
      this.opacity = 0;
      this.maxOpacity = Math.random() * 0.2 + 0.1;
      this.fontSize = Math.random() * 12 + 10;
      this.rotation = (Math.random() - 0.5) * 0.3;
      this.rotationSpeed = (Math.random() - 0.5) * 0.0005;
      this.life = 0;
      this.maxLife = Math.random() * 600 + 400;
      this.isKeyword = this.text.length > 2;
    }

    update(w, h) {
      this.x += this.vx;
      this.y += this.vy;
      this.rotation += this.rotationSpeed;
      this.life++;

      // Fade in/out lifecycle
      const fadeIn = 80;
      const fadeOut = 120;
      if (this.life < fadeIn) {
        this.opacity = (this.life / fadeIn) * this.maxOpacity;
      } else if (this.life > this.maxLife - fadeOut) {
        this.opacity = ((this.maxLife - this.life) / fadeOut) * this.maxOpacity;
      } else {
        this.opacity = this.maxOpacity;
      }

      return this.life < this.maxLife;
    }

    draw(ctx, colors) {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.font = `${this.isKeyword ? '500' : '400'} ${this.fontSize}px 'JetBrains Mono', monospace`;
      ctx.fillStyle = colors.symbolColor.replace(/[\d.]+\)$/, this.opacity + ')');
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(this.text, 0, 0);
      ctx.restore();
    }
  }

  function init() {
    resize();
    const rect = hero.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;

    // Calculate particle count based on area (responsive)
    const area = w * h;
    const particleCount = Math.min(Math.floor(area / 8000), 80);
    const symbolCount = Math.min(Math.floor(area / 25000), 20);

    particles = [];
    codeSymbols = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle(w, h));
    }
    for (let i = 0; i < symbolCount; i++) {
      const sym = new CodeSymbol(w, h);
      sym.life = Math.floor(Math.random() * sym.maxLife * 0.8); // Stagger start
      codeSymbols.push(sym);
    }
  }

  function drawConnections(colors) {
    const maxDist = 130;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDist) {
          const opacity = (1 - dist / maxDist) * 0.25;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = colors.lineColor.replace(/[\d.]+\)$/, opacity + ')');
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
  }

  function animate(time) {
    const rect = hero.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const colors = getThemeColors();

    ctx.clearRect(0, 0, w, h);

    // Update & draw particles
    particles.forEach(p => {
      p.update(w, h, time);
      p.draw(ctx, colors);
    });

    // Draw connecting lines
    drawConnections(colors);

    // Update & draw code symbols
    codeSymbols = codeSymbols.filter(s => s.update(w, h));
    codeSymbols.forEach(s => s.draw(ctx, colors));

    // Replenish code symbols
    const maxSymbols = Math.min(Math.floor((w * h) / 25000), 20);
    while (codeSymbols.length < maxSymbols) {
      codeSymbols.push(new CodeSymbol(w, h));
    }

    animationId = requestAnimationFrame(animate);
  }

  // Mouse tracking (subtle interaction)
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  hero.addEventListener('mouseleave', () => {
    mouse.x = -999;
    mouse.y = -999;
  });

  // Resize handler
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      init();
    }, 200);
  });

  // Pause when not visible (performance)
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (!animationId) animationId = requestAnimationFrame(animate);
      } else {
        if (animationId) {
          cancelAnimationFrame(animationId);
          animationId = null;
        }
      }
    });
  }, { threshold: 0.05 });

  heroObserver.observe(hero);

  // Respect reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  init();
  animationId = requestAnimationFrame(animate);
}

/* ==================== CUSTOM CURSOR ==================== */
function initCustomCursor() {
  // Skip on touch devices
  if (window.matchMedia('(hover: none)').matches || window.matchMedia('(max-width: 768px)').matches) {
    return;
  }

  // Respect reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  const glow = document.getElementById('cursorGlow');
  if (!dot || !ring || !glow) return;

  // Cursor position state
  let mouseX = -100, mouseY = -100;
  let prevMouseX = -100, prevMouseY = -100;
  let dotX = -100, dotY = -100;
  let ringX = -100, ringY = -100;
  let glowX = -100, glowY = -100;
  let isVisible = false;
  let isHovering = false;
  let isClicking = false;

  // Glitter particles
  const glitters = [];
  const maxGlitters = 35;
  const glitterCanvas = document.createElement('canvas');
  glitterCanvas.className = 'cursor-glitter-canvas';
  glitterCanvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:99998;';
  document.body.appendChild(glitterCanvas);
  const gCtx = glitterCanvas.getContext('2d');

  function resizeGlitterCanvas() {
    const dpr = window.devicePixelRatio || 1;
    glitterCanvas.width = window.innerWidth * dpr;
    glitterCanvas.height = window.innerHeight * dpr;
    gCtx.scale(dpr, dpr);
    glitterCanvas.style.width = window.innerWidth + 'px';
    glitterCanvas.style.height = window.innerHeight + 'px';
  }
  resizeGlitterCanvas();
  window.addEventListener('resize', resizeGlitterCanvas);

  class Glitter {
    constructor(x, y) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 1.2 + 0.3;
      this.x = x + (Math.random() - 0.5) * 16;
      this.y = y + (Math.random() - 0.5) * 16;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed + 0.2; // slight gravity
      this.size = Math.random() * 2.5 + 0.8;
      this.life = 1;
      this.decay = Math.random() * 0.025 + 0.015;
      this.rotation = Math.random() * Math.PI * 2;
      this.rotSpeed = (Math.random() - 0.5) * 0.15;
      // Sparkle color palette
      const colors = [
        { r: 120, g: 140, b: 255 },  // blue
        { r: 0, g: 212, b: 170 },    // teal
        { r: 180, g: 160, b: 255 },  // lavender
        { r: 255, g: 200, b: 120 },  // gold
        { r: 200, g: 220, b: 255 },  // ice
      ];
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.twinkleSpeed = Math.random() * 0.15 + 0.05;
      this.twinkleOffset = Math.random() * Math.PI * 2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vx *= 0.98;
      this.vy *= 0.98;
      this.life -= this.decay;
      this.rotation += this.rotSpeed;
      return this.life > 0;
    }

    draw(ctx, time) {
      const twinkle = 0.5 + 0.5 * Math.sin(time * this.twinkleSpeed + this.twinkleOffset);
      const alpha = this.life * twinkle * 0.9;
      if (alpha <= 0) return;

      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.globalAlpha = alpha;

      // Draw a 4-point star shape
      const s = this.size;
      const { r, g, b } = this.color;
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;

      ctx.beginPath();
      ctx.moveTo(0, -s * 1.5);
      ctx.lineTo(s * 0.4, -s * 0.4);
      ctx.lineTo(s * 1.5, 0);
      ctx.lineTo(s * 0.4, s * 0.4);
      ctx.lineTo(0, s * 1.5);
      ctx.lineTo(-s * 0.4, s * 0.4);
      ctx.lineTo(-s * 1.5, 0);
      ctx.lineTo(-s * 0.4, -s * 0.4);
      ctx.closePath();
      ctx.fill();

      // Soft glow
      ctx.globalAlpha = alpha * 0.3;
      ctx.shadowColor = `rgb(${r}, ${g}, ${b})`;
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  function spawnGlitters(x, y, count) {
    for (let i = 0; i < count; i++) {
      if (glitters.length < maxGlitters) {
        glitters.push(new Glitter(x, y));
      }
    }
  }

  // Smooth follow speeds (0-1, lower = more lag)
  const dotSpeed = 0.85;
  const ringSpeed = 0.15;
  const glowSpeed = 0.08;

  // Interactive elements selector
  const hoverTargets = 'a, button, .btn, .nav-link, .social-link, .contact-card, .app-store-link, .nav-toggle, .theme-toggle, input, textarea, [role="button"]';

  // Track mouse position & spawn glitters based on movement
  let glitterTimer = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!isVisible) {
      isVisible = true;
      document.body.classList.add('cursor-visible');
      dotX = ringX = glowX = mouseX;
      dotY = ringY = glowY = mouseY;
      prevMouseX = mouseX;
      prevMouseY = mouseY;
    }

    // Spawn glitters based on cursor speed
    const dx = mouseX - prevMouseX;
    const dy = mouseY - prevMouseY;
    const speed = Math.sqrt(dx * dx + dy * dy);

    if (speed > 4) {
      const count = Math.min(Math.floor(speed / 12), 3);
      spawnGlitters(mouseX, mouseY, count);
    }

    prevMouseX = mouseX;
    prevMouseY = mouseY;
  });

  // Hide when mouse leaves window
  document.addEventListener('mouseleave', () => {
    isVisible = false;
    document.body.classList.remove('cursor-visible');
  });

  document.addEventListener('mouseenter', () => {
    isVisible = true;
    document.body.classList.add('cursor-visible');
  });

  // Click effects
  document.addEventListener('mousedown', () => {
    isClicking = true;
    ring.classList.add('clicking');
  });

  document.addEventListener('mouseup', () => {
    isClicking = false;
    ring.classList.remove('clicking');
  });

  // Hover detection using event delegation
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverTargets)) {
      isHovering = true;
      ring.classList.add('hover');
      glow.classList.add('hover');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverTargets)) {
      isHovering = false;
      ring.classList.remove('hover');
      glow.classList.remove('hover');
    }
  });

  // Animation loop with lerp (linear interpolation)
  function lerp(start, end, factor) {
    return start + (end - start) * factor;
  }

  function animateCursor(time) {
    // Smooth follow with different speeds for each element
    dotX = lerp(dotX, mouseX, dotSpeed);
    dotY = lerp(dotY, mouseY, dotSpeed);

    ringX = lerp(ringX, mouseX, ringSpeed);
    ringY = lerp(ringY, mouseY, ringSpeed);

    glowX = lerp(glowX, mouseX, glowSpeed);
    glowY = lerp(glowY, mouseY, glowSpeed);

    // Apply transforms (GPU-accelerated)
    dot.style.transform = `translate3d(${dotX - 3}px, ${dotY - 3}px, 0)`;
    ring.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0)`;
    glow.style.transform = `translate3d(${glowX - 60}px, ${glowY - 60}px, 0)`;

    // Render glitter particles
    gCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (let i = glitters.length - 1; i >= 0; i--) {
      if (!glitters[i].update()) {
        glitters.splice(i, 1);
      } else {
        glitters[i].draw(gCtx, time);
      }
    }

    requestAnimationFrame(animateCursor);
  }

  requestAnimationFrame(animateCursor);

  // Hide default cursor globally
  document.documentElement.style.cursor = 'none';

  // Also hide cursor on all interactive elements
  const style = document.createElement('style');
  style.textContent = `
    @media (hover: hover) and (min-width: 769px) {
      *, *::before, *::after { cursor: none !important; }
    }
  `;
  document.head.appendChild(style);
}

/* ==================== DOWNLOAD RESUME ==================== */
function initDownloadResume() {
  const btn = document.getElementById('downloadResume');
  const toast = document.getElementById('downloadToast');
  if (!btn || !toast) return;

  btn.addEventListener('click', (e) => {
    e.preventDefault();

    // Use XMLHttpRequest to force download (works on file:// protocol too)
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'yatin_resume.pdf', true);
    xhr.responseType = 'blob';

    xhr.onload = function () {
      if (xhr.status === 200 || xhr.status === 0) { // status 0 for file:// protocol
        const blob = new Blob([xhr.response], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Yatin_Deokar_Resume.pdf';
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 100);
        showDownloadToast();
      }
    };

    xhr.onerror = function () {
      // Last resort fallback
      const a = document.createElement('a');
      a.href = 'yatin_resume.pdf';
      a.download = 'Yatin_Deokar_Resume.pdf';
      a.target = '_blank';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showDownloadToast();
    };

    xhr.send();
  });

  function showDownloadToast() {
    // Reset classes
    toast.classList.remove('show', 'hide');

    // Trigger reflow to reset animations
    void toast.offsetWidth;

    // Show toast
    toast.classList.add('show');

    // Spawn confetti
    spawnConfetti();

    // Auto-hide after 5 seconds
    setTimeout(() => {
      toast.classList.remove('show');
      toast.classList.add('hide');

      // Clean up after hide animation
      setTimeout(() => {
        toast.classList.remove('hide');
      }, 500);
    }, 5000);
  }

  function spawnConfetti() {
    // Remove existing confetti container if any
    const existing = document.querySelector('.toast-confetti');
    if (existing) existing.remove();

    const container = document.createElement('div');
    container.className = 'toast-confetti';
    document.body.appendChild(container);

    const colors = [
      '#6478ff', // blue
      '#00d4aa', // teal
      '#b4a0ff', // lavender
      '#ffc878', // gold
      '#ff6b9d', // pink
      '#c8dcff', // ice
    ];

    // Create 25 confetti pieces
    for (let i = 0; i < 25; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.width = `${Math.random() * 6 + 4}px`;
      piece.style.height = `${Math.random() * 6 + 4}px`;
      piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      piece.style.animationDelay = `${Math.random() * 0.4}s`;
      piece.style.animationDuration = `${Math.random() * 1 + 1}s`;

      // Random horizontal drift
      const drift = (Math.random() - 0.5) * 150;
      piece.style.setProperty('--drift', `${drift}px`);
      piece.style.animation = `confetti-piece-${i} ${1 + Math.random()}s ease-out forwards`;

      // Create unique keyframes for each piece
      const keyframes = `
        @keyframes confetti-piece-${i} {
          0% { opacity: 1; transform: translateY(0) translateX(0) rotate(0deg) scale(1); }
          100% { opacity: 0; transform: translateY(${80 + Math.random() * 100}px) translateX(${drift}px) rotate(${360 + Math.random() * 360}deg) scale(0.2); }
        }
      `;
      const styleEl = document.createElement('style');
      styleEl.textContent = keyframes;
      document.head.appendChild(styleEl);
      piece.styleEl = styleEl;

      container.appendChild(piece);
    }

    // Clean up confetti after animation
    setTimeout(() => {
      container.querySelectorAll('.confetti-piece').forEach(p => {
        if (p.styleEl) p.styleEl.remove();
      });
      container.remove();
    }, 2500);
  }
}

function initTimelineToggles() {
  document.querySelectorAll('.timeline-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const highlights = btn.nextElementSibling;
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', !isExpanded);
      highlights.classList.toggle('expanded');
    });
  });
}

/* =====================================================================
   SCORECAST AI — Interactions & Animations
   ===================================================================== */
document.addEventListener('DOMContentLoaded', () => {

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Navbar scroll state ---------------- */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 24) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- Scroll reveal ---------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------------- Count-up numbers ---------------- */
  const countEls = document.querySelectorAll('[data-count]');
  const animateCount = (el) => {
    const target = parseFloat(el.getAttribute('data-count'));
    const decimals = parseInt(el.getAttribute('data-decimal') || '0', 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1400;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      const value = target * eased;
      el.textContent = (decimals > 0 ? value.toFixed(decimals) : Math.round(value)) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const countIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          countIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    countEls.forEach(el => countIo.observe(el));
  } else {
    countEls.forEach(el => {
      const target = parseFloat(el.getAttribute('data-count'));
      const decimals = parseInt(el.getAttribute('data-decimal') || '0', 10);
      const suffix = el.getAttribute('data-suffix') || '';
      el.textContent = (decimals > 0 ? target.toFixed(decimals) : target) + suffix;
    });
  }

  /* ---------------- Predicted score: ring fill + count-up + confetti ---------------- */
  const scoreNumberEl = document.getElementById('score-number');
  if (scoreNumberEl) {
    const target = parseFloat(scoreNumberEl.getAttribute('data-target')) || 0;
    const ringProgress = document.getElementById('ring-progress');
    const circumference = 553; // 2 * PI * 88, matches stroke-dasharray in CSS

    // Map score to a ring fill ratio (typical IPL scores ~ 0-260)
    const ratio = Math.max(0, Math.min(1, target / 260));
    const offset = circumference - circumference * ratio;

    requestAnimationFrame(() => {
      if (ringProgress) ringProgress.style.strokeDashoffset = prefersReducedMotion ? offset : offset;
    });

    const duration = prefersReducedMotion ? 1 : 1500;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      scoreNumberEl.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
      else fireConfetti();
    };
    requestAnimationFrame(tick);
  }

  function fireConfetti() {
    if (prefersReducedMotion) return;
    const burst = document.getElementById('confetti-burst');
    if (!burst) return;
    const colors = ['#34D399', '#10B981', '#FACC15', '#F59E0B'];
    const pieceCount = 22;

    for (let i = 0; i < pieceCount; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece fire';
      const angle = (Math.PI * 2 * i) / pieceCount + Math.random() * 0.3;
      const distance = 70 + Math.random() * 60;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance;
      piece.style.setProperty('--tx', `${tx}px`);
      piece.style.setProperty('--ty', `${ty}px`);
      piece.style.setProperty('--rot', `${Math.random() * 360}deg`);
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.15}s`;
      burst.appendChild(piece);
      piece.addEventListener('animationend', () => piece.remove());
    }
  }

  /* ---------------- Button ripple effect ---------------- */
  const submitBtn = document.getElementById('predict-submit-btn');
  if (submitBtn) {
    submitBtn.addEventListener('click', function (e) {
      const rect = submitBtn.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'btn-ripple active';
      const size = Math.max(rect.width, rect.height) * 1.6;
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      submitBtn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  }

  /* ---------------- Floating label state (adds 'has-value' for styling hooks) ---------------- */
  document.querySelectorAll('.form-input-custom, .form-select-custom').forEach(input => {
    const sync = () => {
      input.closest('.field')?.classList.toggle('has-value', !!input.value);
    };
    input.addEventListener('change', sync);
    input.addEventListener('input', sync);
    sync();
  });

  /* ---------------- Ambient particle canvas ---------------- */
  const canvas = document.getElementById('particle-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let width, height;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = Math.max(window.innerHeight, document.body.scrollHeight * 0.6);
    };

    const colors = ['rgba(52,211,153,0.5)', 'rgba(16,185,129,0.5)', 'rgba(250,204,21,0.4)', 'rgba(245,158,11,0.3)'];

    const initParticles = () => {
      const count = Math.min(60, Math.floor((width * height) / 28000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.8 + Math.random() * 1.8,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        color: colors[Math.floor(Math.random() * colors.length)]
      }));
    };

    const step = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });
      requestAnimationFrame(step);
    };

    resize();
    initParticles();
    requestAnimationFrame(step);
    window.addEventListener('resize', () => {
      resize();
      initParticles();
    });
  }

});
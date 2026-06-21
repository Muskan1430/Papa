/* =========================================================
   FATHER'S DAY LANDING PAGE — SCRIPT
   Vanilla JS only — confetti, floating hearts, scroll reveal,
   surprise message, navbar state, and background music toggle.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     1. NAVBAR — add background once page is scrolled
  --------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------
     2. SCROLL REVEAL — fade/slide elements into view
  --------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach((el) => revealObserver.observe(el));

  /* ---------------------------------------------------------
     3. FLOATING HEARTS — gentle ambient hearts rising up
  --------------------------------------------------------- */
  const heartsLayer = document.getElementById('heartsLayer');
  const heartSymbols = ['💙', '💛', '🤍'];
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function spawnHeart() {
    if (prefersReducedMotion) return;
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

    const left = Math.random() * 100; // vw
    const size = 14 + Math.random() * 16; // px
    const duration = 7 + Math.random() * 6; // seconds
    const drift = (Math.random() - 0.5) * 160; // px sideways drift

    heart.style.left = `${left}vw`;
    heart.style.setProperty('--size', `${size}px`);
    heart.style.setProperty('--drift', `${drift}px`);
    heart.style.animationDuration = `${duration}s`;

    heartsLayer.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000 + 200);
  }

  // Spawn a steady, gentle trickle of hearts
  if (!prefersReducedMotion) {
    for (let i = 0; i < 3; i++) setTimeout(spawnHeart, i * 800);
    setInterval(spawnHeart, 2200);
  }

  /* ---------------------------------------------------------
     4. CONFETTI ON LOAD — celebratory burst, vanilla canvas
  --------------------------------------------------------- */
  function runConfetti() {
    if (prefersReducedMotion) return;
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const colors = ['#D4AF37', '#F2C879', '#1B4F72', '#FBF7EE', '#2C6E9E'];
    const pieceCount = Math.min(140, Math.floor(width / 8));
    const pieces = [];

    for (let i = 0; i < pieceCount; i++) {
      pieces.push({
        x: Math.random() * width,
        y: -20 - Math.random() * height * 0.5,
        size: 6 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedY: 2 + Math.random() * 3,
        speedX: (Math.random() - 0.5) * 2,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 8,
        shape: Math.random() > 0.5 ? 'rect' : 'circle',
      });
    }

    let frame = 0;
    const maxFrames = 260; // ~4-5 seconds at 60fps

    function draw() {
      ctx.clearRect(0, 0, width, height);
      pieces.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      frame++;
      if (frame < maxFrames) {
        requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    }
    draw();

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }, { passive: true });
  }
  runConfetti();

  /* ---------------------------------------------------------
     5. SURPRISE BUTTON — reveal a special hidden message
  --------------------------------------------------------- */
  const surpriseMessages = [
    "Out of every gift I could give you, none compares to simply having you as my dad.",
    "There isn't a chart big enough to map how much you mean to this family.",
    "If I could relive one memory with you on repeat, I'd never tell you which one — I'd just keep smiling.",
    "Thank you for being the calm in every storm I've ever walked through.",
    "You're not just my father, you're my favorite person to call with good news."
  ];

  const surpriseBtn = document.getElementById('surpriseBtn');
  const surpriseOverlay = document.getElementById('surpriseOverlay');
  const surpriseText = document.getElementById('surpriseText');
  const surpriseClose = document.getElementById('surpriseClose');
  let lastFocused = null;

  function openSurprise() {
    const msg = surpriseMessages[Math.floor(Math.random() * surpriseMessages.length)];
    surpriseText.textContent = msg;
    lastFocused = document.activeElement;
    surpriseOverlay.hidden = false;
    surpriseClose.focus();
    document.body.style.overflow = 'hidden';

    // a little burst of hearts to celebrate
    for (let i = 0; i < 10; i++) setTimeout(spawnHeart, i * 60);
  }

  function closeSurprise() {
    surpriseOverlay.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  surpriseBtn.addEventListener('click', openSurprise);
  surpriseClose.addEventListener('click', closeSurprise);
  surpriseOverlay.addEventListener('click', (e) => {
    if (e.target === surpriseOverlay) closeSurprise();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !surpriseOverlay.hidden) closeSurprise();
  });

  /* ---------------------------------------------------------
     6. BACKGROUND MUSIC TOGGLE
  --------------------------------------------------------- */
  const musicToggle = document.getElementById('musicToggle');
  const bgMusic = document.getElementById('bgMusic');
  bgMusic.volume = 0.35;

  musicToggle.addEventListener('click', () => {
    const isPlaying = musicToggle.getAttribute('aria-pressed') === 'true';
    if (isPlaying) {
      bgMusic.pause();
      musicToggle.setAttribute('aria-pressed', 'false');
      musicToggle.setAttribute('aria-label', 'Play background music');
    } else {
      bgMusic.play().catch(() => {
        // Autoplay restrictions or missing source — fail silently and quietly.
        console.warn('Background music could not be played. Add your own track source in index.html.');
      });
      musicToggle.setAttribute('aria-pressed', 'true');
      musicToggle.setAttribute('aria-label', 'Pause background music');
    }
  });

  /* ---------------------------------------------------------
     7. SMOOTH SCROLL for in-page nav links (progressive
        enhancement on top of CSS scroll-behavior)
  --------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

});

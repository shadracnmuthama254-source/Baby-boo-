/* =========================================================
   PAMELA'S BIRTHDAY — script.js
   All vanilla JS. Organized by feature. No dependencies.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initStars();
  initAmbientParticles();
  initConfettiBurst();
  initRevealOnScroll();
  initOpenHeart();
  initCounter();
  initFireworks();
  initMusicPlayer();
});

/* ---------------------------------------------------------
   1. TWINKLING STARS (canvas, full-page ambient background)
--------------------------------------------------------- */
function initStars(){
  const canvas = document.getElementById('stars-canvas');
  const ctx = canvas.getContext('2d');
  let stars = [];
  let w, h;

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = document.documentElement.scrollHeight;
    const count = Math.floor((w * h) / 22000);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.4 + 0.3,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.02
    }));
  }

  function draw(t){
    ctx.clearRect(0, 0, w, h);
    for (const s of stars){
      const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(t * s.speed + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 248, 245, ${twinkle})`;
      ctx.shadowColor = 'rgba(227,190,92,0.8)';
      ctx.shadowBlur = 4;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(draw);
}

/* ---------------------------------------------------------
   2. FLOATING HEARTS / FALLING PETALS / SPARKLES
--------------------------------------------------------- */
function initAmbientParticles(){
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const petalLayer = document.getElementById('petal-layer');
  const heartLayer = document.getElementById('heart-layer');
  const sparkleLayer = document.getElementById('sparkle-layer');

  spawnLoop(petalLayer, '🌹', 'petal', 6500, 'drift-down', () => ({
    left: Math.random() * 100 + 'vw',
    duration: 10 + Math.random() * 8,
    drift: (Math.random() * 120 - 60) + 'px'
  }));

  spawnLoop(heartLayer, '❤️', 'floating-heart', 4200, 'float-up', () => ({
    left: Math.random() * 100 + 'vw',
    duration: 9 + Math.random() * 7,
    drift: (Math.random() * 100 - 50) + 'px'
  }));

  spawnLoop(sparkleLayer, '✨', 'sparkle', 2600, 'float-up', () => ({
    left: Math.random() * 100 + 'vw',
    duration: 6 + Math.random() * 5,
    drift: (Math.random() * 60 - 30) + 'px'
  }));
}

function spawnLoop(container, glyph, className, intervalMs, animName, paramsFn){
  function spawn(){
    const el = document.createElement('span');
    el.className = className;
    el.textContent = glyph;
    const { left, duration, drift } = paramsFn();
    el.style.left = left;
    el.style.setProperty('--drift', drift);
    el.style.animation = `${animName} ${duration}s linear forwards`;
    container.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000 + 200);
  }
  // stagger initial population
  for (let i = 0; i < 5; i++) setTimeout(spawn, i * (intervalMs / 5));
  setInterval(spawn, intervalMs);
}

/* ---------------------------------------------------------
   3. CONFETTI BURST ON PAGE LOAD
--------------------------------------------------------- */
function initConfettiBurst(){
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;
  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const colors = ['#E63968', '#E3BE5C', '#9B6FD9', '#FFD9E8', '#FFF8F5'];
  const pieces = Array.from({ length: 140 }, () => ({
    x: Math.random() * w,
    y: -20 - Math.random() * h * 0.4,
    size: 5 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    speedY: 2 + Math.random() * 3,
    speedX: (Math.random() - 0.5) * 2,
    rotation: Math.random() * 360,
    rotSpeed: (Math.random() - 0.5) * 8,
    life: 0
  }));

  let running = true;
  function draw(){
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    let alive = false;
    for (const p of pieces){
      p.life++;
      if (p.y > h + 30) continue;
      alive = true;
      p.x += p.speedX;
      p.y += p.speedY;
      p.rotation += p.rotSpeed;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    }
    if (alive) requestAnimationFrame(draw);
    else { running = false; ctx.clearRect(0, 0, w, h); }
  }
  requestAnimationFrame(draw);
}

/* ---------------------------------------------------------
   4. SCROLL REVEAL (Intersection Observer)
--------------------------------------------------------- */
function initRevealOnScroll(){
  const targets = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  targets.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------
   5. "OPEN MY HEART" — reveal love letter with typewriter
--------------------------------------------------------- */
const LOVE_LETTER = `My Dearest Pamela,

I don't know how to put everything I feel for you into words, but today, of all days, I want to try.

Thank you for choosing me. Thank you for loving me the way you do — patiently, honestly, and completely. Since you came into my life, everything has felt a little brighter, a little softer, a little more like it was supposed to be.

You changed my life in ways I don't think you even realize. You taught me what it means to feel truly safe with another person. You taught me that love isn't just a feeling — it's a choice, made again and again, on the easy days and the hard ones. And I choose you. I will always choose you.

I think about your smile more than I probably should admit. It's the kind of smile that makes bad days disappear and good days feel even better. I've watched you laugh until you cried, and I've watched you stay strong through things that would have broken most people. Both sides of you amaze me.

I am so proud of you — of who you are, of who you're becoming, of the way you carry yourself through this world with so much grace and heart. You inspire me more than you know.

I dream about our future constantly. I dream of quiet mornings and loud laughter, of building a life that's ours, of growing old somewhere beside you, still choosing you, still falling for you all over again. Whatever that future holds, I just want you in it.

You mean everything to me, Pamela. My best friend. My favorite person. My home.

I loved you yesterday.
I love you today.
I will love you tomorrow.
And I will keep loving you for the rest of my life.

Happy Birthday, My Queen.

Forever Yours ❤️`;

function initOpenHeart(){
  const btn = document.getElementById('open-heart-btn');
  const letterSection = document.getElementById('letter');
  const letterTextEl = document.getElementById('letter-text');
  let opened = false;

  btn.addEventListener('click', () => {
    if (opened) {
      letterSection.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    opened = true;
    letterSection.classList.remove('hidden-section');
    letterSection.scrollIntoView({ behavior: 'smooth' });
    typewrite(letterTextEl, LOVE_LETTER);
  });
}

function typewrite(el, text, speed = 22){
  el.textContent = '';
  const cursor = document.createElement('span');
  cursor.className = 'cursor';
  cursor.textContent = '\u00A0';
  el.appendChild(cursor);

  let i = 0;
  function step(){
    if (i < text.length){
      cursor.insertAdjacentText('beforebegin', text[i]);
      i++;
      setTimeout(step, speed);
    } else {
      cursor.remove();
    }
  }
  step();
}

/* ---------------------------------------------------------
   6. RELATIONSHIP COUNTER (live)
--------------------------------------------------------- */
function initCounter(){
  const dataEl = document.getElementById('anniversary-data');
  const start = new Date(dataEl.dataset.start);
  if (isNaN(start.getTime())) return;

  const els = {
    years: document.getElementById('count-years'),
    months: document.getElementById('count-months'),
    days: document.getElementById('count-days'),
    hours: document.getElementById('count-hours'),
    minutes: document.getElementById('count-minutes'),
    seconds: document.getElementById('count-seconds')
  };

  function update(){
    const now = new Date();
    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();
    let days = now.getDate() - start.getDate();
    let hours = now.getHours() - start.getHours();
    let minutes = now.getMinutes() - start.getMinutes();
    let seconds = now.getSeconds() - start.getSeconds();

    if (seconds < 0){ seconds += 60; minutes--; }
    if (minutes < 0){ minutes += 60; hours--; }
    if (hours < 0){ hours += 24; days--; }
    if (days < 0){
      const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      days += prevMonth.getDate();
      months--;
    }
    if (months < 0){ months += 12; years--; }

    els.years.textContent = Math.max(years, 0);
    els.months.textContent = Math.max(months, 0);
    els.days.textContent = Math.max(days, 0);
    els.hours.textContent = Math.max(hours, 0);
    els.minutes.textContent = Math.max(minutes, 0);
    els.seconds.textContent = Math.max(seconds, 0);
  }

  update();
  setInterval(update, 1000);
}

/* ---------------------------------------------------------
   7. FIREWORKS (finale section, triggered by button)
--------------------------------------------------------- */
function initFireworks(){
  const canvas = document.getElementById('fireworks-canvas');
  const ctx = canvas.getContext('2d');
  const btn = document.getElementById('celebrate-btn');
  let w, h, particles = [], running = false;

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const colors = ['#E63968', '#E3BE5C', '#9B6FD9', '#FFD9E8', '#FFFFFF'];

  function burst(x, y){
    const count = 60;
    for (let i = 0; i < count; i++){
      const angle = (Math.PI * 2 * i) / count;
      const speed = 2 + Math.random() * 3.5;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 60 + Math.random() * 30,
        age: 0
      });
    }
  }

  function loop(){
    if (!running) return;
    ctx.fillStyle = 'rgba(34,8,31,0.18)';
    ctx.fillRect(0, 0, w, h);

    particles.forEach((p) => {
      p.age++;
      p.vy += 0.045;
      p.x += p.vx;
      p.y += p.vy;
      const alpha = Math.max(1 - p.age / p.life, 0);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = alpha;
      ctx.fill();
      ctx.globalAlpha = 1;
    });
    particles = particles.filter((p) => p.age < p.life);

    requestAnimationFrame(loop);
  }

  function startShow(){
    if (running) { // already running, just add more bursts
      spawnBurstRound();
      return;
    }
    running = true;
    ctx.clearRect(0, 0, w, h);
    spawnBurstRound();
    requestAnimationFrame(loop);
    // stop clearing/painting after the show settles, but keep canvas responsive
    setTimeout(() => { running = particles.length > 0; }, 6000);
  }

  function spawnBurstRound(){
    let i = 0;
    const rounds = 6;
    const interval = setInterval(() => {
      burst(w * (0.2 + Math.random() * 0.6), h * (0.2 + Math.random() * 0.35));
      i++;
      if (i >= rounds) clearInterval(interval);
    }, 400);
    if (!running){ running = true; requestAnimationFrame(loop); }
  }

  // auto-trigger a gentle show when finale section scrolls into view
  const finale = document.getElementById('finale');
  const finaleObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting){
        startShow();
        finaleObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  finaleObserver.observe(finale);

  btn.addEventListener('click', startShow);
}

/* ---------------------------------------------------------
   8. MUSIC PLAYER
--------------------------------------------------------- */
function initMusicPlayer(){
  const audio = document.getElementById('bg-audio');
  const toggleBtn = document.getElementById('play-toggle');
  const iconPlay = document.getElementById('icon-play');
  const iconPause = document.getElementById('icon-pause');
  const volumeSlider = document.getElementById('volume-slider');
  const progressTrack = document.getElementById('progress-track');
  const progressFill = document.getElementById('progress-fill');

  audio.volume = parseFloat(volumeSlider.value);

  function setPlayingUI(isPlaying){
    iconPlay.style.display = isPlaying ? 'none' : 'block';
    iconPause.style.display = isPlaying ? 'block' : 'none';
    toggleBtn.setAttribute('aria-label', isPlaying ? 'Pause music' : 'Play music');
  }

  function tryPlay(){
    audio.play().then(() => setPlayingUI(true)).catch(() => setPlayingUI(false));
  }

  toggleBtn.addEventListener('click', () => {
    if (audio.paused) tryPlay();
    else { audio.pause(); setPlayingUI(false); }
  });

  volumeSlider.addEventListener('input', () => {
    audio.volume = parseFloat(volumeSlider.value);
  });

  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    progressFill.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
  });

  progressTrack.addEventListener('click', (e) => {
    if (!audio.duration) return;
    const rect = progressTrack.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    audio.currentTime = ratio * audio.duration;
  });

  // Auto-start music on the visitor's first interaction with the page
  // (browsers block autoplay with sound until a user gesture occurs).
  let started = false;
  function startOnFirstInteraction(){
    if (started) return;
    started = true;
    tryPlay();
    window.removeEventListener('click', startOnFirstInteraction);
    window.removeEventListener('touchstart', startOnFirstInteraction);
    window.removeEventListener('keydown', startOnFirstInteraction);
  }
  window.addEventListener('click', startOnFirstInteraction);
  window.addEventListener('touchstart', startOnFirstInteraction);
  window.addEventListener('keydown', startOnFirstInteraction);
}

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initLoadAnimations();
  initScrollReveal();
  initCountdown();
  initPetals();
  initPhotoFallback();
  initDresscodeCircles();
  initDresscodeParallax();
  initRsvpForm();
});

/* ========================================
   Preloader
   ======================================== */

function initPreloader() {
  const preloader = document.getElementById('preloader');

  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 800);
  });

  setTimeout(() => {
    preloader.classList.add('hidden');
  }, 3000);
}

/* ========================================
   Photo fallback (placeholder if no photo)
   ======================================== */

function initPhotoFallback() {
  const img = document.querySelector('.photo-frame img');
  if (!img) return;

  img.addEventListener('error', () => {
    img.style.display = 'none';
    const frame = img.closest('.photo-frame');
    frame.style.display = 'flex';
    frame.style.alignItems = 'center';
    frame.style.justifyContent = 'center';
    frame.style.flexDirection = 'column';
    frame.style.gap = '0.5rem';

    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('fill', 'none');
    icon.setAttribute('stroke', '#b8a88a');
    icon.setAttribute('stroke-width', '1');
    icon.style.width = '48px';
    icon.style.height = '48px';
    icon.style.opacity = '0.5';
    icon.innerHTML = '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>';

    const label = document.createElement('span');
    label.textContent = 'Ваше фото';
    label.style.fontFamily = "'Cormorant Garamond', serif";
    label.style.fontSize = '0.85rem';
    label.style.color = '#b8a88a';
    label.style.opacity = '0.6';

    frame.appendChild(icon);
    frame.appendChild(label);
  });
}

/* ========================================
   Load animations (hero elements)
   ======================================== */

function initLoadAnimations() {
  const elements = document.querySelectorAll('.animate-on-load');

  window.addEventListener('load', () => {
    elements.forEach(el => {
      const delay = parseFloat(el.dataset.delay || 0) * 1000;
      setTimeout(() => {
        el.classList.add('visible');
      }, delay + 600);
    });
  });
}

/* ========================================
   Scroll Reveal (Intersection Observer)
   ======================================== */

function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* ========================================
   Countdown Timer
   ======================================== */

function initCountdown() {
  const weddingDate = new Date('2026-09-03T15:00:00');
  const titleEl = document.querySelector('#countdown .section-title');
  const timerEl = document.getElementById('countdown-timer');
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  function plural(n, one, few, many) {
    const abs = Math.abs(n) % 100;
    const last = abs % 10;
    if (abs > 10 && abs < 20) return many;
    if (last > 1 && last < 5) return few;
    if (last === 1) return one;
    return many;
  }

  function updateCountdown() {
    const now = new Date();
    const diff = weddingDate - now;

    if (diff <= 0) {
      const elapsed = now - weddingDate;
      const marriedDays = Math.floor(elapsed / (1000 * 60 * 60 * 24));
      if (titleEl) {
        if (marriedDays < 1) {
          titleEl.textContent = 'Сегодня наш день!';
        } else {
          titleEl.textContent = 'Мы женаты уже';
        }
      }
      if (marriedDays < 1) {
        timerEl.innerHTML = '<p class="countdown-celebration">Наша история начинается ♥</p>';
      } else {
        timerEl.innerHTML = '<p class="countdown-celebration">' + marriedDays + ' ' + plural(marriedDays, 'день', 'дня', 'дней') + ' ♥</p>';
      }
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    animateNumber(daysEl, days);
    animateNumber(hoursEl, hours, true);
    animateNumber(minutesEl, minutes, true);
    animateNumber(secondsEl, seconds, true);

    daysEl.nextElementSibling.textContent = plural(days, 'день', 'дня', 'дней');
    hoursEl.nextElementSibling.textContent = plural(hours, 'час', 'часа', 'часов');
    minutesEl.nextElementSibling.textContent = plural(minutes, 'минута', 'минуты', 'минут');
    secondsEl.nextElementSibling.textContent = plural(seconds, 'секунда', 'секунды', 'секунд');
  }

  function animateNumber(el, value, pad = false) {
    const text = pad ? String(value).padStart(2, '0') : String(value);
    if (el.textContent !== text) {
      el.style.transform = 'translateY(-4px)';
      el.style.opacity = '0.5';
      setTimeout(() => {
        el.textContent = text;
        el.style.transform = 'translateY(0)';
        el.style.opacity = '1';
      }, 150);
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

/* ========================================
   Floating petals
   ======================================== */

function initPetals() {
  const container = document.getElementById('petals');
  const petalCount = window.innerWidth < 768 ? 8 : 15;

  for (let i = 0; i < petalCount; i++) {
    createPetal(container);
  }
}

function createPetal(container) {
  const petal = document.createElement('div');
  petal.classList.add('petal');

  const size = 8 + Math.random() * 12;
  const left = Math.random() * 100;
  const duration = 8 + Math.random() * 12;
  const delay = Math.random() * 15;
  const hue = 25 + Math.random() * 20;
  const rotation = Math.random() * 360;

  petal.style.cssText = `
    width: ${size}px;
    height: ${size}px;
    left: ${left}%;
    animation-duration: ${duration}s;
    animation-delay: ${delay}s;
    transform: rotate(${rotation}deg);
    background: radial-gradient(ellipse at center,
      hsla(${hue}, 30%, 72%, 0.5) 0%, transparent 70%);
  `;

  container.appendChild(petal);
}

/* ========================================
   Dresscode circles — staggered reveal
   ======================================== */

function initDresscodeCircles() {
  const circles = document.querySelectorAll('.circle-item');
  if (!circles.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const container = entry.target;
        const items = container.querySelectorAll('.circle-item');
        items.forEach((item, i) => {
          setTimeout(() => {
            item.classList.add('visible');
          }, i * 100);
        });
        observer.unobserve(container);
      }
    });
  }, { threshold: 0.2 });

  const wrapper = document.getElementById('dresscode-circles');
  if (wrapper) observer.observe(wrapper);
}

/* ========================================
   Dresscode circles — parallax on scroll
   ======================================== */

function initDresscodeParallax() {
  const section = document.getElementById('dresscode');
  if (!section) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const topRow = section.querySelector('.circles-row-top');
  const bottomRow = section.querySelector('.circles-row-bottom');
  if (!topRow || !bottomRow) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight;

        if (rect.top < vh && rect.bottom > 0) {
          const progress = (vh - rect.top) / (vh + rect.height);
          const shift = (progress - 0.5) * 20;
          topRow.style.transform = `translateX(${shift}px)`;
          bottomRow.style.transform = `translateX(${-shift}px)`;
        }

        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ========================================
   RSVP Form
   ======================================== */

function initRsvpForm() {
  const form = document.getElementById('rsvp-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const names = form.querySelector('#rsvp-names').value.trim();
    const attendance = form.querySelector('input[name="attendance"]:checked');

    if (!names || !attendance) return;

    const attendanceValue = attendance.value === 'yes' ? 'Да' : 'Нет';
    const formData = new FormData();
    formData.append('entry.1332058670', names);
    formData.append('entry.238101787', attendanceValue);

    fetch('https://docs.google.com/forms/d/e/1FAIpQLSdvrYZvxHp6XXa5V-PO_Yy1fegP8NlbZUrAFiQrXdzFtiADYg/formResponse', {
      method: 'POST',
      body: formData,
      mode: 'no-cors'
    });

    form.querySelector('.rsvp-submit').style.display = 'none';
    form.querySelector('#rsvp-names').disabled = true;
    form.querySelectorAll('input[name="attendance"]').forEach(r => r.disabled = true);
    document.getElementById('rsvp-success').classList.add('show');
  });
}

// ═══════════════════════════════════════════
//  NAVBAR — scroll effect + hamburger
// ═══════════════════════════════════════════
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  document.getElementById('backToTop').classList.toggle('show', window.scrollY > 400);
  updateActiveNavLink();
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ═══════════════════════════════════════════
//  ACTIVE NAV LINK según sección visible
// ═══════════════════════════════════════════
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY  = window.scrollY + 100;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    const link   = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      link.classList.toggle('active-link', scrollY >= top && scrollY < top + height);
    }
  });
}

// Estilo para el link activo
const navStyle = document.createElement('style');
navStyle.textContent = `.nav-links a.active-link { color:#fff !important; background:rgba(255,255,255,0.15) !important; }`;
document.head.appendChild(navStyle);

// ═══════════════════════════════════════════
//  SMOOTH SCROLL para botones
// ═══════════════════════════════════════════
function scrollTo(selector) {
  document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
}

// ═══════════════════════════════════════════
//  PARTÍCULAS en el hero
// ═══════════════════════════════════════════
(function createParticles() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 28; i++) {
    const p    = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 70 + 8;
    p.style.cssText = `
      width:${size}px;
      height:${size}px;
      left:${Math.random() * 100}%;
      animation-duration:${Math.random() * 20 + 10}s;
      animation-delay:-${Math.random() * 20}s;
    `;
    container.appendChild(p);
  }
})();

// ═══════════════════════════════════════════
//  VERSÍCULOS aleatorios
// ═══════════════════════════════════════════
const verses = [
  { text: 'Todo lo puedo en Cristo que me fortalece.',                                                    ref: 'Filipenses 4:13' },
  { text: 'Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito.',                     ref: 'Juan 3:16' },
  { text: 'El Señor es mi pastor; nada me faltará.',                                                      ref: 'Salmos 23:1' },
  { text: 'Confía en el Señor con todo tu corazón, y no te apoyes en tu propia prudencia.',               ref: 'Proverbios 3:5' },
  { text: 'Yo soy el camino, la verdad y la vida.',                                                       ref: 'Juan 14:6' },
  { text: 'Sean fuertes y valientes. No teman ni se asusten, porque el Señor su Dios estará con ustedes.',ref: 'Josué 1:9' },
  { text: 'El amor es sufrido, es benigno; el amor no tiene envidia.',                                    ref: '1 Corintios 13:4' },
  { text: 'Busquen primeramente el reino de Dios y su justicia, y todas estas cosas les serán añadidas.', ref: 'Mateo 6:33' },
  { text: 'Lámpara es a mis pies tu palabra, y lumbrera a mi camino.',                                    ref: 'Salmos 119:105' },
  { text: 'No se amolden al mundo actual, sino sean transformados mediante la renovación de su mente.',   ref: 'Romanos 12:2' },
  { text: 'El que comenzó tan buena obra en ustedes la irá perfeccionando hasta el día de Cristo Jesús.', ref: 'Filipenses 1:6' },
  { text: 'Vengan a mí todos ustedes que están cansados y agobiados, y yo les daré descanso.',            ref: 'Mateo 11:28' },
  { text: 'Porque yo sé los planes que tengo para ustedes, planes de bienestar y no de calamidad.',       ref: 'Jeremías 29:11' },
  { text: 'El Señor mismo marchará al frente de ti y estará contigo.',                                    ref: 'Deuteronomio 31:8' },
  { text: 'Echa sobre el Señor tu carga, y él te sustentará.',                                            ref: 'Salmos 55:22' },
];

let currentVerse = 0;
const verseText  = document.getElementById('verseText');
const verseRef   = document.getElementById('verseRef');
const verseBtn   = document.getElementById('verseBtn');

// Rotar versículo automáticamente cada 8 segundos
let verseInterval = setInterval(nextVerse, 8000);

function nextVerse() {
  currentVerse = (currentVerse + 1) % verses.length;
  fadeVerse();
}

function fadeVerse() {
  verseText.style.opacity = '0';
  verseRef.style.opacity  = '0';
  setTimeout(() => {
    verseText.textContent   = verses[currentVerse].text;
    verseRef.textContent    = verses[currentVerse].ref;
    verseText.style.opacity = '1';
    verseRef.style.opacity  = '1';
  }, 350);
}

verseBtn.addEventListener('click', () => {
  clearInterval(verseInterval);
  nextVerse();
  verseInterval = setInterval(nextVerse, 8000);
});

// Transición suave en blockquote y cite
[verseText, verseRef].forEach(el => {
  el.style.transition = 'opacity 0.35s ease';
});

// ═══════════════════════════════════════════
//  CONTADOR ANIMADO en hero stats
// ═══════════════════════════════════════════
function animateCounter(el, target, suffix = '') {
  let start     = 0;
  const duration = 1800;
  const step     = 16;
  const increment = target / (duration / step);
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      el.textContent = target + suffix;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start) + suffix;
    }
  }, step);
}

// Disparar contadores cuando el hero es visible
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(document.querySelectorAll('.stat strong')[0], 500, '+');
      animateCounter(document.querySelectorAll('.stat strong')[1], 25,  '+');
      animateCounter(document.querySelectorAll('.stat strong')[2], 6,   '');
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ═══════════════════════════════════════════
//  FORMULARIO DE CONTACTO
// ═══════════════════════════════════════════
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const btn     = this.querySelector('button[type="submit"]');
  const success = document.getElementById('formSuccess');

  btn.textContent = 'Enviando...';
  btn.disabled    = true;

  setTimeout(() => {
    success.classList.add('show');
    this.reset();
    btn.textContent = 'Enviar mensaje →';
    btn.disabled    = false;
    setTimeout(() => success.classList.remove('show'), 5000);
  }, 1400);
});

// Validación visual en tiempo real
document.querySelectorAll('.contact-form input, .contact-form textarea').forEach(input => {
  input.addEventListener('blur', function () {
    const wrap = this.closest('.form-group');
    if (this.required && !this.value.trim()) {
      wrap.style.setProperty('--field-color', '#cc0000');
      this.style.borderColor = '#cc0000';
    } else {
      this.style.borderColor = '#27ae60';
    }
  });
  input.addEventListener('focus', function () {
    this.style.borderColor = '';
  });
});

// ═══════════════════════════════════════════
//  BACK TO TOP
// ═══════════════════════════════════════════
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ═══════════════════════════════════════════
//  ANIMACIÓN SCROLL — Intersection Observer
// ═══════════════════════════════════════════
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'translateY(0)';
      }, entry.target.dataset.delay || 0);
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.ministry-card, .event-card, .sermon-card, .value-item, .contact-item, .schedule-item'
).forEach((el, i) => {
  el.style.opacity    = '0';
  el.style.transform  = 'translateY(28px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  el.dataset.delay    = (i % 4) * 80; // escalonado
  fadeObserver.observe(el);
});

// ═══════════════════════════════════════════
//  TOOLTIP en ministerios al hover
// ═══════════════════════════════════════════
document.querySelectorAll('.ministry-card').forEach(card => {
  card.addEventListener('mouseenter', function () {
    this.style.cursor = 'default';
  });
});

// ═══════════════════════════════════════════
//  AÑO DINÁMICO en footer
// ═══════════════════════════════════════════
document.getElementById('year').textContent = new Date().getFullYear();

// ═══════════════════════════════════════════
//  PRELOADER (fade out al cargar)
// ═══════════════════════════════════════════
window.addEventListener('load', () => {
  document.body.style.opacity    = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});

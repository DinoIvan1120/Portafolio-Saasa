/**
 * animations.js — Scroll reveal, contadores animados, runway lights
 * @module animations
 */

// ──────────────────────────────────────────────────────────────────
// SCROLL REVEAL
// ──────────────────────────────────────────────────────────────────

/**
 * Observa elementos con .reveal / .reveal-left / .reveal-right
 * y les añade la clase "visible" al entrar en viewport.
 */
export function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // fire once
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

// ──────────────────────────────────────────────────────────────────
// CONTADORES ANIMADOS
// ──────────────────────────────────────────────────────────────────

/**
 * Anima un número desde 0 hasta `target` en `duration` ms.
 * @param {HTMLElement} el
 * @param {number} target
 * @param {number} duration
 */
function animateCounter(el, target, duration = 1800) {
  const start     = performance.now();
  const isDecimal = !Number.isInteger(target);

  const tick = (now) => {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Easing: ease-out-cubic
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = target * eased;
    el.textContent = isDecimal ? current.toFixed(1) : Math.round(current).toString();
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = isDecimal ? target.toFixed(1) : target.toString();
  };

  requestAnimationFrame(tick);
}

/**
 * Observa los elementos .stat-card__number y lanza su animación
 * cuando entran en viewport (una sola vez).
 */
export function initCounters() {
  const cards = document.querySelectorAll('.stat-card__number[data-target]');
  if (!cards.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseFloat(el.dataset.target);
        animateCounter(el, target);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  cards.forEach(el => observer.observe(el));
}

// ──────────────────────────────────────────────────────────────────
// RUNWAY LIGHTS
// ──────────────────────────────────────────────────────────────────

/**
 * Genera la secuencia de iluminación de las luces de pista.
 * Cada punto se ilumina uno tras otro con un delay escalonado.
 */
export function initRunwayLights() {
  const container = document.querySelector('.runway-lights');
  if (!container) return;

  const dots = container.querySelectorAll('.runway-lights__dot');
  if (!dots.length) return;

  dots.forEach((dot, i) => {
    dot.style.animationDelay = `${i * 0.12}s`;
    dot.style.animationDuration = `${2.4 + (i % 3) * 0.3}s`;
  });
}

// ──────────────────────────────────────────────────────────────────
// FLIGHT PATH SVG ANIMATION
// ──────────────────────────────────────────────────────────────────

/**
 * Activa la animación de trayectoria SVG del hero.
 */
export function initFlightPaths() {
  const paths = document.querySelectorAll('.flight-path-line');
  paths.forEach((path, i) => {
    const length = path.getTotalLength?.() ?? 800;
    path.style.strokeDasharray  = length;
    path.style.strokeDashoffset = length;
    path.style.animation = `flight-path-draw ${5 + i * 2}s ${i * 1.5}s ease-in-out infinite alternate`;
  });
}

// ──────────────────────────────────────────────────────────────────
// STAGGER CARDS
// ──────────────────────────────────────────────────────────────────

/**
 * Aplica stagger delay a los hijos de un contenedor.
 * @param {string} parentSelector
 * @param {string} childSelector
 * @param {number} stepMs
 */
export function staggerChildren(parentSelector, childSelector, stepMs = 80) {
  const parent = document.querySelector(parentSelector);
  if (!parent) return;
  parent.querySelectorAll(childSelector).forEach((el, i) => {
    el.style.transitionDelay = `${i * stepMs}ms`;
  });
}

/**
 * theme.js — Toggle dark/light + persistencia en localStorage
 * @module theme
 */

/** @type {HTMLElement} */
const root = document.documentElement;

/**
 * Inicializa el tema según: localStorage > prefers-color-scheme > dark (default SAASA)
 */
export function initTheme() {
  const saved = localStorage.getItem('saasa-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  // Default SAASA: dark theme
  const theme = saved ?? (prefersDark ? 'dark' : 'dark');
  applyTheme(theme);
}

/**
 * Aplica el tema al DOM y actualiza el ícono del botón.
 * @param {string} theme - 'dark' | 'light'
 */
function applyTheme(theme) {
  if (theme === 'light') {
    root.setAttribute('data-theme', 'light');
  } else {
    root.removeAttribute('data-theme');
  }
  updateIcon(theme);
}

/**
 * Actualiza el ícono del botón de tema.
 * @param {string} theme
 */
function updateIcon(theme) {
  const btn = document.getElementById('btn-theme');
  if (!btn) return;
  btn.setAttribute('aria-label', theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
  btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

/**
 * Retorna el tema actual.
 * @returns {'dark'|'light'}
 */
export function getCurrentTheme() {
  return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

/**
 * Registra el listener del botón de tema.
 */
export function bindThemeToggle() {
  const btn = document.getElementById('btn-theme');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const current = getCurrentTheme();
    const next = current === 'dark' ? 'light' : 'dark';
    localStorage.setItem('saasa-theme', next);
    applyTheme(next);

    // Micro-feedback visual
    btn.classList.add('theme-spin');
    setTimeout(() => btn.classList.remove('theme-spin'), 350);
  });
}

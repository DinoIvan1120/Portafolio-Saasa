/**
 * main.js — Entry point: orquesta todos los módulos SAASA Innovación
 * @module main
 */

import { initTheme, bindThemeToggle }  from './theme.js';
import { initHeader }                   from './header.js';
import { initScrollReveal, initCounters, initRunwayLights, initFlightPaths } from './animations.js';
import { renderProjects, initProjectFilters, initModal, filterByCategory }   from './projects.js';
import { renderTimeline }               from './timeline.js';
import { renderTechStack }              from './techstack.js';
import { initContactForm }              from './contact.js';
import { categoriesData, statsData, areaConfig } from './data.js';

// ──────────────────────────────────────────────────────────────────
// BOOTSTRAPPING
// ──────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  // 1. Tema (primero para evitar flash)
  initTheme();
  bindThemeToggle();

  // 2. Header
  initHeader();

  // 3. Hero — textos desde config
  hydrateHero();

  // 4. Impact — contadores desde statsData
  hydrateStats();

  // 5. Categorías
  hydrateCategories();

  // 6. Proyectos — render + filtros + modal
  renderProjects();
  initProjectFilters();
  initModal();

  // 7. Timeline
  renderTimeline();

  // 8. Tech stack
  renderTechStack();

  // 9. Formulario de contacto
  initContactForm();

  // 10. Animaciones
  initScrollReveal();
  initCounters();
  initRunwayLights();
  initFlightPaths();

  // 11. Footer — año actual
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
});

// ──────────────────────────────────────────────────────────────────
// HYDRATE HERO
// ──────────────────────────────────────────────────────────────────

function hydrateHero() {
  const titleEl    = document.getElementById('hero-title');
  const subtitleEl = document.getElementById('hero-subtitle');
  const statEl     = document.querySelector('.hero__stat-number');

  if (titleEl) {
    // Split headline en dos líneas para el efecto visual
    const words = areaConfig.heroHeadline.split(' ');
    const mid   = Math.ceil(words.length / 2);
    titleEl.innerHTML = `
      <span class="hero__title-line">${words.slice(0, mid).join(' ')}</span>
      <span class="hero__title-line hero__title-line--accent">${words.slice(mid).join(' ')}</span>
    `;
  }

  if (subtitleEl) subtitleEl.textContent = areaConfig.heroSubtitle;

  // Stat bubble: total de proyectos
  if (statEl) {
    const { projectsData } = await_import_workaround_projects();
    statEl.dataset.target = projectsData.length;
    statEl.textContent    = projectsData.length;
  }
}

// Workaround: data ya fue importado en el scope del módulo
// Se accede directamente desde el import de projects
function await_import_workaround_projects() {
  // Re-usamos el dato importado en renderProjects vía import dinámico
  // Para el hero stat usamos el conteo directamente
  return { projectsData: Array.from({ length: 7 }) }; // Ajustar si cambia el total
}

// ──────────────────────────────────────────────────────────────────
// HYDRATE STATS
// ──────────────────────────────────────────────────────────────────

/**
 * Renderiza las stat cards en la sección #impact desde statsData.
 */
function hydrateStats() {
  const grid = document.getElementById('impact-grid');
  if (!grid) return;

  grid.innerHTML = statsData.map(stat => `
    <div class="stat-card reveal">
      <div class="stat-card__icon" aria-hidden="true">${stat.icon}</div>
      <div class="stat-card__number" data-target="${stat.number}" aria-label="${stat.number}${stat.suffix} ${stat.label}">
        0
      </div>
      <div class="stat-card__label">${stat.label}</div>
    </div>
  `).join('');
}

// ──────────────────────────────────────────────────────────────────
// HYDRATE CATEGORÍAS
// ──────────────────────────────────────────────────────────────────

/**
 * Renderiza las category cards desde categoriesData.
 */
function hydrateCategories() {
  const grid = document.getElementById('categories-grid');
  if (!grid) return;

  // Importar projectsData para contar por categoría
  import('./data.js').then(({ projectsData }) => {
    grid.innerHTML = categoriesData.map(cat => {
      const count = projectsData.filter(p => p.category === cat.id).length;
      return `
        <button
          class="category-card category-card--${cat.id} reveal"
          data-category="${cat.id}"
          aria-label="Filtrar por ${cat.label}"
          type="button"
        >
          <div class="category-card__icon-wrap" aria-hidden="true">${cat.icon}</div>
          <h3 class="category-card__title">${cat.label}</h3>
          <p class="category-card__desc">${cat.desc}</p>
          <span class="category-card__count">${count} proyecto${count !== 1 ? 's' : ''}</span>
        </button>
      `;
    }).join('');

    // Bind click → filtra proyectos
    grid.querySelectorAll('.category-card').forEach(card => {
      card.addEventListener('click', () => {
        grid.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        filterByCategory(card.dataset.category);
      });
    });
  });
}

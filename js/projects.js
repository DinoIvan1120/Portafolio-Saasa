/**
 * projects.js — Render dinámico de proyectos, filtros multi-criterio,
 *               búsqueda con debounce, modal de detalle con tabs y navegación.
 * @module projects
 */

import { projectsData } from './data.js';

// ── Estado de filtros ──────────────────────────────────────────────
const filterState = {
  type:   'all',
  area:   'all',
  year:   'all',
  status: 'all',
  search: '',
  sort:   'newest'
};

let currentModalId = null;

// ──────────────────────────────────────────────────────────────────
// RENDER DE CARDS
// ──────────────────────────────────────────────────────────────────

/**
 * Genera el HTML de una project card.
 * @param {object} project
 * @returns {string}
 */
function renderCard(project) {
  const statusLabel = {
    completed:    '✅ Completado',
    'in-progress': '🔄 En desarrollo',
    maintenance:  '🔧 Mantenimiento'
  }[project.status] ?? project.status;

  const visibleStack = project.stack.slice(0, 4);
  const extraStack   = project.stack.length - 4;

  const placeholderBg = `background: linear-gradient(135deg, ${project.color ?? '#0057A8'}22, ${project.color ?? '#0057A8'}55)`;

  const thumbnailHtml = project.thumbnail
    ? `<img src="${project.thumbnail}" alt="${project.title}" loading="lazy" decoding="async" width="480" height="270">`
    : `<div class="project-card__thumbnail--placeholder" style="${placeholderBg}">
         <span class="project-card__placeholder-icon">${getCategoryIcon(project.category)}</span>
         <span class="project-card__placeholder-name">${project.code}</span>
       </div>`;

  const stackHtml = [
    ...visibleStack.map(t => `<span class="tech-pill">${t}</span>`),
    ...(extraStack > 0 ? [`<span class="tech-pill tech-pill--more">+${extraStack}</span>`] : [])
  ].join('');

  return `
    <article
      class="project-card reveal${project.featured ? ' project-card--featured' : ''}"
      data-id="${project.id}"
      role="button"
      tabindex="0"
      aria-label="Ver detalle de ${project.title}"
    >
      <div class="project-card__thumbnail">
        ${thumbnailHtml}
        <div class="project-card__overlay"></div>
        <div class="project-card__badges">
          <span class="status-badge status-badge--${project.status}">${statusLabel}</span>
          <span class="category-badge category-badge--${project.category}">${getCategoryLabel(project.category)}</span>
        </div>
        <span class="project-card__year">${project.year}</span>
      </div>

      <div class="project-card__body">
        <span class="project-card__code">${project.code}</span>
        <h3 class="project-card__title">${project.title}</h3>
        <p class="project-card__client">📍 ${project.client}</p>
        <p class="project-card__description">${project.shortDesc}</p>
        <div class="project-card__stack" aria-label="Tecnologías">
          ${stackHtml}
        </div>
      </div>

      <div class="project-card__footer">
        <span class="project-card__cta">
          Ver Detalle
          <span class="project-card__cta-arrow" aria-hidden="true">›</span>
        </span>
      </div>
    </article>
  `;
}

// ──────────────────────────────────────────────────────────────────
// FILTRADO
// ──────────────────────────────────────────────────────────────────

/**
 * Filtra y ordena los proyectos según el estado actual de filtros.
 * @returns {object[]}
 */
function getFilteredProjects() {
  let list = [...projectsData];

  // Filtros duros
  if (filterState.type   !== 'all') list = list.filter(p => p.category === filterState.type);
  if (filterState.area   !== 'all') list = list.filter(p => p.area === filterState.area || p.area === 'all');
  if (filterState.status !== 'all') list = list.filter(p => p.status === filterState.status);
  if (filterState.year   !== 'all') list = list.filter(p => String(p.year) === filterState.year);

  // Búsqueda
  const q = filterState.search.toLowerCase().trim();
  if (q) {
    list = list.filter(p =>
      p.title.toLowerCase().includes(q)      ||
      p.fullName.toLowerCase().includes(q)   ||
      p.client.toLowerCase().includes(q)     ||
      p.shortDesc.toLowerCase().includes(q)  ||
      p.stack.some(t => t.toLowerCase().includes(q)) ||
      (p.tags ?? []).some(t => t.toLowerCase().includes(q))
    );
  }

  // Ordenamiento
  switch (filterState.sort) {
    case 'newest':  list.sort((a, b) => b.year - a.year); break;
    case 'oldest':  list.sort((a, b) => a.year - b.year); break;
    case 'alpha':   list.sort((a, b) => a.title.localeCompare(b.title)); break;
    case 'featured': list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break;
  }

  return list;
}

// ──────────────────────────────────────────────────────────────────
// RE-RENDER
// ──────────────────────────────────────────────────────────────────

/**
 * Re-renderiza la grilla de proyectos y actualiza el contador.
 */
export function renderProjects() {
  const grid    = document.getElementById('projects-grid');
  const counter = document.getElementById('filter-counter');
  if (!grid) return;

  const filtered = getFilteredProjects();

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="empty-state__icon">✈️</div>
        <h3 class="empty-state__title">No encontramos proyectos</h3>
        <p class="empty-state__text">Intenta con otros filtros o limpia la búsqueda.</p>
        <button class="btn btn--secondary" id="clear-filters-btn">Limpiar filtros</button>
      </div>
    `;
    document.getElementById('clear-filters-btn')?.addEventListener('click', clearFilters);
  } else {
    // Usar DocumentFragment para evitar reflows repetidos
    const frag = document.createDocumentFragment();
    const tmp  = document.createElement('div');
    tmp.innerHTML = filtered.map(renderCard).join('');
    while (tmp.firstChild) frag.appendChild(tmp.firstChild);

    grid.innerHTML = '';
    grid.appendChild(frag);

    // Re-bind card clicks
    grid.querySelectorAll('.project-card').forEach(card => {
      const id = Number(card.dataset.id);
      card.addEventListener('click',   () => openModal(id));
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openModal(id); });
    });

    // Scroll reveal en nuevas cards
    grid.querySelectorAll('.reveal').forEach((el, i) => {
      el.style.transitionDelay = `${i * 60}ms`;
      // Forzar reflow para que la animación aplique
      requestAnimationFrame(() => {
        setTimeout(() => el.classList.add('visible'), 50 + i * 60);
      });
    });
  }

  // Actualizar contador accesible
  if (counter) {
    counter.innerHTML = `Mostrando <strong>${filtered.length}</strong> de ${projectsData.length} proyectos`;
    counter.setAttribute('aria-live', 'polite');
  }
}

/**
 * Limpia todos los filtros y vuelve al estado inicial.
 */
function clearFilters() {
  filterState.type   = 'all';
  filterState.area   = 'all';
  filterState.year   = 'all';
  filterState.status = 'all';
  filterState.search = '';
  filterState.sort   = 'newest';

  // Reset UI
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.value === 'all' || b.dataset.sort === 'newest');
  });
  const searchInput = document.getElementById('filter-search');
  if (searchInput) searchInput.value = '';
  const sortSelect = document.getElementById('filter-sort');
  if (sortSelect) sortSelect.value = 'newest';

  renderProjects();
}

// ──────────────────────────────────────────────────────────────────
// BIND FILTROS
// ──────────────────────────────────────────────────────────────────

/** Debounce helper */
function debounce(fn, ms) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

/**
 * Registra todos los listeners de filtros.
 */
export function initProjectFilters() {
  // Botones de filtro
  document.querySelectorAll('.filter-btn[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      const value  = btn.dataset.value;

      filterState[filter] = value;

      // Actualizar activo en el grupo
      document.querySelectorAll(`.filter-btn[data-filter="${filter}"]`).forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });

      renderProjects();
    });
  });

  // Búsqueda (debounce 300ms)
  const searchInput = document.getElementById('filter-search');
  if (searchInput) {
    searchInput.addEventListener('input', debounce(e => {
      filterState.search = e.target.value;
      renderProjects();
    }, 300));
  }

  // Ordenamiento
  const sortSelect = document.getElementById('filter-sort');
  if (sortSelect) {
    sortSelect.addEventListener('change', e => {
      filterState.sort = e.target.value;
      renderProjects();
    });
  }

  // Botón global de limpiar (si existe en el HTML)
  document.getElementById('clear-filters')?.addEventListener('click', clearFilters);
}

// ──────────────────────────────────────────────────────────────────
// FILTRO DESDE CATEGORÍAS
// ──────────────────────────────────────────────────────────────────

/**
 * Filtra proyectos por categoría (llamado desde category cards).
 * @param {string} categoryId
 */
export function filterByCategory(categoryId) {
  filterState.type = categoryId;
  document.querySelectorAll('.filter-btn[data-filter="type"]').forEach(b => {
    b.classList.toggle('active', b.dataset.value === categoryId);
  });
  renderProjects();
  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ──────────────────────────────────────────────────────────────────
// MODAL DE DETALLE
// ──────────────────────────────────────────────────────────────────

/**
 * Abre el modal con los datos del proyecto indicado.
 * @param {number} projectId
 */
export function openModal(projectId) {
  const project = projectsData.find(p => p.id === projectId);
  if (!project) return;

  currentModalId = projectId;
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  // Poblar contenido
  populateModal(modal, project);

  // Abrir
  modal.classList.add('open');
  document.body.classList.add('modal-open');

  // Focus trap
  modal.querySelector('.modal__close')?.focus();

  // Esc para cerrar
  const escHandler = (e) => { if (e.key === 'Escape') closeModal(); };
  document.addEventListener('keydown', escHandler, { once: true });
}

/**
 * Cierra el modal.
 */
export function closeModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.classList.remove('modal-open');
  currentModalId = null;
}

/**
 * Puebla el modal con los datos del proyecto.
 * @param {HTMLElement} modal
 * @param {object} project
 */
function populateModal(modal, project) {
  const statusLabel = {
    completed:    '✅ Completado',
    'in-progress': '🔄 En desarrollo',
    maintenance:  '🔧 Mantenimiento'
  }[project.status] ?? project.status;

  // Header
  modal.querySelector('.modal__code').textContent   = project.code;
  modal.querySelector('.modal__title').textContent  = project.title;
  modal.querySelector('.modal__subtitle').textContent = project.fullName;
  modal.querySelector('.modal__header-badges').innerHTML = `
    <span class="status-badge status-badge--${project.status}">${statusLabel}</span>
    <span class="category-badge category-badge--${project.category}">${getCategoryLabel(project.category)}</span>
    <span style="font-family:var(--font-mono);font-size:var(--fs-xs);color:var(--clr-text-muted)">${project.year}</span>
  `;

  // Tabs content
  modal.querySelector('#tab-desc').innerHTML     = `<h3>¿Qué es?</h3><p>${project.description}</p>`;
  modal.querySelector('#tab-reto').innerHTML     = `<h3>El Reto</h3><p>${project.challenge}</p>`;
  modal.querySelector('#tab-sol').innerHTML      = `<h3>La Solución</h3><p>${project.solution}</p>`;
  modal.querySelector('#tab-result').innerHTML   = `<h3>El Resultado</h3><p>${project.result}</p>`;

  // Stack tab
  const stackHtml = project.stack.map(t => `<span class="tech-pill">${t}</span>`).join('');
  modal.querySelector('#tab-stack').innerHTML = `<h3>Tecnologías usadas</h3><div class="modal__stack">${stackHtml}</div>`;

  // Área usuaria
  modal.querySelector('#tab-area').innerHTML = `<h3>Área usuaria</h3><p>📍 ${project.client}</p>`;

  // Links
  const linksHtml = [
    project.systemUrl ? `<a href="${project.systemUrl}" class="btn btn--primary btn--sm" target="_blank" rel="noopener">Ir al sistema →</a>` : '',
    project.docsUrl   ? `<a href="${project.docsUrl}"   class="btn btn--secondary btn--sm" target="_blank" rel="noopener">Documentación</a>` : ''
  ].filter(Boolean).join('');
  modal.querySelector('.modal__links').innerHTML = linksHtml || '<span style="color:var(--clr-text-muted);font-size:var(--fs-xs)">Sin links disponibles</span>';

  // Crédito equipo
  modal.querySelector('.modal__team-credit').textContent =
    project.team?.length ? `Desarrollado por: ${project.team.join(' · ')}` : '';

  // Reset tabs: activar la primera
  modal.querySelectorAll('.modal__tab').forEach((t, i) => t.classList.toggle('active', i === 0));
  modal.querySelectorAll('.modal__tab-content').forEach((c, i) => c.classList.toggle('active', i === 0));

  // Nav anterior / siguiente
  updateModalNav(modal, project.id);
}

/**
 * Actualiza los botones de navegación del modal (anterior / siguiente).
 */
function updateModalNav(modal, currentId) {
  const ids     = projectsData.map(p => p.id);
  const idx     = ids.indexOf(currentId);
  const prevId  = idx > 0 ? ids[idx - 1] : null;
  const nextId  = idx < ids.length - 1 ? ids[idx + 1] : null;

  const prevBtn = modal.querySelector('#modal-prev');
  const nextBtn = modal.querySelector('#modal-next');

  if (prevBtn) {
    prevBtn.disabled = prevId === null;
    prevBtn.onclick  = prevId ? () => openModal(prevId) : null;
  }
  if (nextBtn) {
    nextBtn.disabled = nextId === null;
    nextBtn.onclick  = nextId ? () => openModal(nextId) : null;
  }
}

// ──────────────────────────────────────────────────────────────────
// BIND MODAL
// ──────────────────────────────────────────────────────────────────

/**
 * Registra los listeners del modal (cerrar, tabs, overlay).
 */
export function initModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  // Botón cerrar
  modal.querySelector('.modal__close')?.addEventListener('click', closeModal);

  // Overlay cierra
  modal.querySelector('.modal__overlay')?.addEventListener('click', closeModal);

  // Tabs
  modal.querySelectorAll('.modal__tab').forEach(tab => {
    tab.addEventListener('click', () => {
      modal.querySelectorAll('.modal__tab').forEach(t => t.classList.remove('active'));
      modal.querySelectorAll('.modal__tab-content').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      modal.querySelector(`#${tab.dataset.tab}`)?.classList.add('active');
    });
  });
}

// ──────────────────────────────────────────────────────────────────
// HELPERS
// ──────────────────────────────────────────────────────────────────

function getCategoryIcon(cat) {
  return { web:'🌐', mobile:'📱', integration:'🔗', bi:'📊', automation:'⚙️', docs:'📄' }[cat] ?? '💡';
}

function getCategoryLabel(cat) {
  return { web:'Web', mobile:'Mobile', integration:'Integración', bi:'BI', automation:'Auto', docs:'Docs' }[cat] ?? cat;
}

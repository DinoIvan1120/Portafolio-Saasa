/**
 * techstack.js — Render del stack tecnológico del área con conteos por proyecto
 * @module techstack
 */

import { techStackData } from './data.js';

const CATEGORY_LABELS = {
  frontend:    '🌐 Frontend',
  backend:     '⚙️ Backend',
  database:    '🗄️ Bases de Datos',
  cloud:       '☁️ Cloud & DevOps',
  integration: '🔗 Integraciones',
  tools:       '🛠️ Herramientas'
};

/**
 * Renderiza el stack tecnológico agrupado por categoría.
 */
export function renderTechStack() {
  const container = document.getElementById('techstack-grid');
  if (!container) return;

  const html = Object.entries(techStackData).map(([cat, techs]) => {
    const cardsHtml = techs.map(tech => {
      const count = tech.projects?.length ?? 0;
      return `
        <div class="tech-card reveal"
             data-tooltip="${count > 0 ? `Usado en ${count} proyecto${count > 1 ? 's' : ''}` : 'Infraestructura base'}">
          <span class="tech-card__icon" aria-hidden="true">${tech.icon}</span>
          <span class="tech-card__name">${tech.name}</span>
          ${count > 0 ? `<span class="tech-card__count">${count}</span>` : ''}
        </div>
      `;
    }).join('');

    return `
      <div class="techstack__category">
        <h3 class="techstack__category-title">${CATEGORY_LABELS[cat] ?? cat}</h3>
        <div class="techstack__grid">${cardsHtml}</div>
      </div>
    `;
  }).join('');

  container.innerHTML = `<div class="techstack__categories">${html}</div>`;
}

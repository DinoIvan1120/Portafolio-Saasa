/**
 * timeline.js — Render de línea de tiempo desde data.js
 * @module timeline
 */

import { projectsData } from "./data.js";

/**
 * Genera la línea de tiempo agrupando proyectos por año.
 */
export function renderTimeline() {
  const container = document.getElementById("timeline");
  if (!container) return;

  // Agrupar por año
  const byYear = projectsData.reduce((acc, p) => {
    if (!acc[p.year]) acc[p.year] = [];
    acc[p.year].push(p);
    return acc;
  }, {});

  const currentYear = new Date().getFullYear();
  const years = Object.keys(byYear).sort((a, b) => Number(b) - Number(a));

  const html = years
    .map((year, idx) => {
      const projects = byYear[year];
      const isActive = Number(year) === currentYear;
      const isLeft = idx % 2 === 0;
      const featuredOnes = projects.filter((p) => p.featured).slice(0, 2);
      const rest = projects.length - featuredOnes.length;

      const projectsHtml =
        featuredOnes
          .map(
            (p) => `
      <p class="timeline__project-name">${p.title} <small style="color:var(--clr-text-muted);font-size:var(--fs-xs)">— ${p.client}</small></p>
    `,
          )
          .join("") +
        (rest > 0
          ? `<p class="timeline__project-more">+${rest} proyecto${rest > 1 ? "s" : ""} más</p>`
          : "");

      return `
      <div class="timeline__item reveal">
        ${
          isLeft
            ? `<div class="timeline__content">
          <p class="timeline__count">${projects.length} proyecto${projects.length > 1 ? "s" : ""} entregado${projects.length > 1 ? "s" : ""}</p>
          <div class="timeline__projects">${projectsHtml}</div>
        </div>`
            : '<div class="timeline__empty"></div>'
        }

        <div class="timeline__dot-wrap">
          <div class="timeline__dot${isActive ? " timeline__dot--active" : ""}"></div>
          <span class="timeline__year-badge">${year}</span>
        </div>

        ${
          !isLeft
            ? `<div class="timeline__content">
          <p class="timeline__count">${projects.length} proyecto${projects.length > 1 ? "s" : ""} entregado${projects.length > 1 ? "s" : ""}</p>
          <div class="timeline__projects">${projectsHtml}</div>
        </div>`
            : '<div class="timeline__empty"></div>'
        }
      </div>
    `;
    })
    .join("");

  container.innerHTML = html;
}

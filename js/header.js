/**
 * header.js — Header sticky, mobile menu y navegación activa
 * Optimizado para mejor rendimiento y UX
 * @module header
 */

const SCROLL_THRESHOLD = 60;
const HEADER_ID = "header";
const NAV_TOGGLE_ID = "nav-toggle";
const NAV_MENU_ID = "nav-menu";

/**
 * Inicializa todos los comportamientos del header
 */
export function initHeader() {
  initScrollShrink();
  initMobileMenu();
  initActiveLinks();
}

/**
 * Aplica clase "scrolled" al header cuando se desplaza la página
 * Usa requestAnimationFrame para optimizar rendimiento
 */
function initScrollShrink() {
  const header = document.getElementById(HEADER_ID);
  if (!header) return;

  let ticking = false;

  const updateHeaderState = () => {
    const shouldShrink = window.scrollY > SCROLL_THRESHOLD;
    header.classList.toggle("scrolled", shouldShrink);
    ticking = false;
  };

  const handleScroll = () => {
    if (!ticking) {
      requestAnimationFrame(updateHeaderState);
      ticking = true;
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });

  // Estado inicial
  updateHeaderState();
}

/**
 * Gestiona la apertura/cierre del menú móvil
 */
function initMobileMenu() {
  const toggle = document.getElementById(NAV_TOGGLE_ID);
  const nav = document.getElementById(NAV_MENU_ID);

  if (!toggle || !nav) return;

  const openMenu = () => {
    nav.classList.add("open");
    toggle.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("modal-open");
  };

  const closeMenu = () => {
    nav.classList.remove("open");
    toggle.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("modal-open");
  };

  const toggleMenu = () => {
    const isOpen = nav.classList.contains("open");
    isOpen ? closeMenu() : openMenu();
  };

  // Toggle principal
  toggle.addEventListener("click", toggleMenu);

  // Cerrar al hacer clic en un link
  nav.querySelectorAll(".nav__link").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Cerrar al hacer clic fuera del menú
  document.addEventListener("click", (e) => {
    const isClickInsideNav = nav.contains(e.target);
    const isClickOnToggle = toggle.contains(e.target);

    if (
      !isClickInsideNav &&
      !isClickOnToggle &&
      nav.classList.contains("open")
    ) {
      closeMenu();
    }
  });

  // Cerrar con tecla Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      closeMenu();
      toggle.focus();
    }
  });
}

/**
 * Resalta el link de navegación activo según la sección visible
 * Usa IntersectionObserver para mejor rendimiento
 */
function initActiveLinks() {
  const links = document.querySelectorAll('.nav__link[href^="#"]');
  const sections = document.querySelectorAll("section[id]");

  if (!links.length || !sections.length) return;

  const observerOptions = {
    threshold: 0.35,
    rootMargin: "-100px 0px -66%",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const targetId = entry.target.id;

        links.forEach((link) => {
          const href = link.getAttribute("href");
          const isActive = href === `#${targetId}`;

          link.classList.toggle("active", isActive);
          link.setAttribute("aria-current", isActive ? "page" : "false");
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));
}

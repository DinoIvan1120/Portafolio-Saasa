# 🛫 Portal de Proyectos e Innovación — SAASA

> **Portal interno** · Servicios Aeroportuarios Andinos S.A. · Aeropuerto Internacional Jorge Chávez

---

## ¿Qué es esto?

Vitrina interna del Área de Proyectos e Innovación de SAASA. Muestra todos los sistemas y herramientas digitales desarrollados por el área para los colaboradores de la empresa.

**No es un sitio público** — está diseñado exclusivamente para el personal de SAASA.

---

## 🗂️ Estructura del proyecto

```
saasa-innovacion-portfolio/
│
├── index.html                   ← Entry point (1 archivo HTML semántico)
│
├── css/
│   ├── 00-variables.css         ← Design tokens: colores, fuentes, espaciados
│   ├── 01-reset.css             ← Reset moderno 2026
│   ├── 02-components.css        ← Átomos UI: botones, badges, cards, pills
│   ├── 03-header.css            ← Header sticky glassmorphism
│   ├── 04-hero.css              ← Hero con estética aeronáutica
│   ├── 05-impact.css            ← Métricas de impacto / contadores
│   ├── 06-about-area.css        ← Quiénes somos / pilares del área
│   ├── 07-categories.css        ← Cards de tipos de proyectos
│   ├── 08-projects.css          ← Grid de proyectos + filtros + modal
│   ├── 09-14-rest.css           ← Timeline, TechStack, Contact, Footer
│   ├── 13-animations.css        ← Keyframes y clases de animación
│   └── 14-responsive.css        ← Media queries mobile-first
│
├── js/
│   ├── data.js                  ← ⭐ FUENTE DE VERDAD — Edita aquí tus proyectos
│   ├── theme.js                 ← Toggle dark/light + localStorage
│   ├── header.js                ← Shrink scroll, mobile menu, nav activo
│   ├── animations.js            ← Scroll reveal, contadores, runway lights
│   ├── projects.js              ← Render dinámico, filtros, búsqueda, modal
│   ├── timeline.js              ← Render de línea de tiempo (auto desde data.js)
│   ├── techstack.js             ← Render del stack tecnológico
│   ├── contact.js               ← Validación + envío del formulario
│   └── main.js                  ← Orquestador: inicializa todos los módulos
│
└── assets/
    ├── img/
    │   ├── projects/            ← Screenshots de cada proyecto (.jpg, .webp)
    │   └── team/                ← Fotos del equipo (.jpg)
    └── icons/                   ← Íconos SVG adicionales
```

---

## ➕ Cómo agregar un nuevo proyecto

1. Abre `js/data.js`
2. Agrega un nuevo objeto al array `projectsData`:

```javascript
{
  id:          8,                  // Siguiente número disponible
  code:        'PRY-008',
  title:       'Nombre del Sistema',
  fullName:    'Nombre Completo del Sistema',
  client:      'Área Usuaria',
  category:    'web',              // web | mobile | integration | bi | automation | docs
  area:        'rampa',            // rampa | carga | fbo | rrhh | finanzas | ops | all
  year:        2026,
  featured:    false,              // true = ocupa 2 columnas en desktop
  status:      'completed',        // completed | in-progress | maintenance
  thumbnail:   'assets/img/projects/mi-proyecto.jpg',  // null para placeholder
  images:      [],
  color:       '#0057A8',          // Color del placeholder si no hay thumbnail
  shortDesc:   'Descripción corta para la card (1-2 líneas).',
  description: 'Descripción completa del sistema...',
  challenge:   'Problema que existía antes del proyecto...',
  solution:    'Qué se desarrolló y cómo...',
  result:      'Impacto medible: tiempos ahorrados, errores reducidos, etc.',
  stack:       ['React.js', 'Node.js', 'MySQL'],
  tags:        ['Tag1', 'Tag2'],
  systemUrl:   null,               // URL interna al sistema (si está disponible)
  docsUrl:     null,               // Link a documentación
  team:        ['Nombre Dev 1', 'Nombre Dev 2']
}
```

3. Guarda el archivo — la card, el modal, los filtros y la timeline se actualizan solos.

---

## 🎨 Cómo cambiar colores de marca

Edita `css/00-variables.css`. Todos los valores de color están como variables CSS en `:root`:

```css
:root {
  --clr-saasa-navy:   #003A6E;  /* Azul SAASA profundo */
  --clr-saasa-blue:   #0057A8;  /* Azul corporativo principal */
  --clr-innovation:   #00C8FF;  /* Cyan eléctrico (acento digital) */
  --clr-gold:         #F0A500;  /* Dorado Andino (AIH) */
  /* ... */
}
```

---

## 📊 Cómo actualizar las métricas de impacto

En `js/data.js`, edita el array `statsData`:

```javascript
export const statsData = [
  { icon: '🚀', number: 12,  suffix: '+', label: 'Proyectos Entregados', key: 'projects' },
  { icon: '🏢', number: 8,   suffix: '+', label: 'Áreas Beneficiadas',   key: 'areas' },
  // ...
];
```

---

## 🌐 Cómo desplegar

### Servidor local (desarrollo)
```bash
# Con Python (sin instalación)
python3 -m http.server 3000

# Con Node.js
npx serve .

# Con VS Code: Live Server extension
```

**Nota:** Los módulos ES (`type="module"`) requieren un servidor HTTP — no abrir `index.html` directo en el navegador.

### Intranet SAASA
Copiar todos los archivos al servidor web interno (IIS, Apache, Nginx).
No requiere build — es HTML/CSS/JS puro, sin frameworks ni bundler.

### GitHub Pages (opcional)
```bash
git add .
git commit -m "feat: portafolio SAASA Innovación"
git push origin main
# Habilitar GitHub Pages en Settings → Pages → Branch: main
```

---

## 🔗 Conectar el formulario de contacto

En `js/contact.js`, descomenta y configura una de las opciones:

- **Formspree** (recomendado, sin backend): `formspree.io`
- **EmailJS**: `emailjs.com`
- **Endpoint interno SAASA**: URL de la API interna

---

## ✅ Variables pendientes de reemplazar

Busca estos placeholders en `index.html` y `js/data.js`:

| Placeholder | Descripción |
|---|---|
| `[EMAIL_AREA]` | Correo del área (ej: `innovacion`) |
| `[NOMBRE_JEFE_AREA]` | Nombre del responsable del área |
| `[CARGO]` | Cargo del jefe del área |
| `[PISO/OFICINA]` | Ubicación en el aeropuerto |
| `[HORARIO]` | Horario de atención (ej: `08:00–17:00`) |
| `[DESCRIPCION_AREA_DEFINITIVA]` | Párrafo de presentación del área |

---

## 🛠️ Tecnologías usadas

- **HTML5** semántico con accesibilidad (ARIA, focus trap, skip links)
- **CSS3** con custom properties, clamp(), container queries, glassmorphism
- **JavaScript ES2025+** vanilla — sin librerías externas
- **Google Fonts**: Outfit + DM Sans + JetBrains Mono
- Arquitectura multi-archivo escalable (BEM + CSS custom properties)

---

## 📋 Checklist de personalización

- [ ] Reemplazar todos los `[PLACEHOLDER]` en `index.html`
- [ ] Actualizar `areaConfig` en `js/data.js` con datos reales
- [ ] Agregar todos los proyectos reales en `projectsData`
- [ ] Actualizar `statsData` con métricas reales del área
- [ ] Actualizar `teamData` con el equipo real
- [ ] Agregar screenshots en `assets/img/projects/`
- [ ] Configurar el formulario de contacto (contact.js)
- [ ] Confirmar el nombre oficial del área (`[NOMBRE_AREA_OFICIAL]`)
- [ ] Revisar y aprobar el headline del hero
- [ ] Definir hosting / despliegue interno

---

*Versión: 2.0 · SAASA Proyectos e Innovación · 2026*  
*Prompt base: PROMPT_SAASA_INNOVACION_PORTFOLIO_2026.txt*

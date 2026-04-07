/**
 * data.js — Fuente de verdad única del portafolio SAASA Innovación
 *
 * HOW TO ADD A PROJECT:
 * 1. Copia uno de los objetos del array `projectsData`
 * 2. Incrementa el `id` y `code`
 * 3. Completa los campos con los datos reales del proyecto
 * 4. Guarda el archivo — la UI se actualiza automáticamente
 *
 * @module data
 */

// ──────────────────────────────────────────────────────────────────
// PROYECTOS
// ──────────────────────────────────────────────────────────────────
export const projectsData = [

  {
    id:          1,
    code:        'PRY-001',
    title:       'BRISA',
    fullName:    'Baggage Reconciliation Information System Application',
    client:      'Operaciones de Rampa',
    category:    'web',         // web | mobile | integration | bi | automation | docs
    area:        'rampa',       // rampa | carga | fbo | rrhh | finanzas | ops | all
    year:        2025,
    featured:    true,
    status:      'completed',   // completed | in-progress | maintenance
    thumbnail:   null,
    images:      [],
    color:       '#0057A8',
    shortDesc:   'Sistema web de reconciliación de equipaje alineado al estándar IATA RP 1745 con integración SITA Type B en tiempo real.',
    description: 'BRISA (Baggage Reconciliation Information System Application) es el sistema central de reconciliación de equipaje de SAASA. Automatiza la generación y procesamiento de mensajes BSM (Baggage Source Message) siguiendo el estándar IATA RP 1745, con comunicación en tiempo real vía SITA Type B messaging y WebSocket/STOMP.',
    challenge:   'El proceso de reconciliación de equipaje se realizaba manualmente en planillas y comunicaciones por radio, generando errores de trazabilidad, demoras en el cierre de vuelos y riesgo de incumplimiento del estándar IATA RP 1745.',
    solution:    'Se desarrolló una aplicación web React con backend Java Spring Boot que automatiza la generación de mensajes BSM, integra en tiempo real con los sistemas SITA Type B de las aerolíneas y provee un dashboard de estado por vuelo accesible desde cualquier terminal en plataforma.',
    result:      'Cumplimiento del 100% del estándar IATA RP 1745. Reducción significativa del tiempo de reconciliación por vuelo. Eliminación de errores manuales en el proceso. Trazabilidad completa de cada pieza de equipaje.',
    stack:       ['React.js', 'Java Spring Boot', 'MySQL', 'SITA Type B', 'WebSocket', 'STOMP', 'Docker'],
    tags:        ['IATA', 'Baggage', 'BSM', 'Tiempo Real', 'Rampa'],
    systemUrl:   null,
    docsUrl:     null,
    team:        ['[NOMBRE_DESARROLLADOR_1]', '[NOMBRE_DESARROLLADOR_2]']
  },

  {
    id:          2,
    code:        'PRY-002',
    title:       'SGCA',
    fullName:    'Sistema de Gestión de Contingencias Aeroportuarias',
    client:      'Operaciones Generales',
    category:    'web',
    area:        'ops',
    year:        2025,
    featured:    true,
    status:      'in-progress',
    thumbnail:   null,
    images:      [],
    color:       '#1A73C8',
    shortDesc:   'Plataforma web para registro, escalamiento y resolución de contingencias operativas en tiempo real con roles por área.',
    description: 'El SGCA centraliza la gestión de contingencias operativas de SAASA, reemplazando comunicaciones informales por WhatsApp y llamadas. Permite registrar, escalar, asignar y resolver incidencias con trazabilidad completa, historial estructurado y notificaciones automáticas por rol.',
    challenge:   'Las contingencias se gestionaban de forma fragmentada por WhatsApp, llamadas telefónicas y correos. No existía trazabilidad, historial ni métricas de tiempo de respuesta. La información no llegaba a todos los involucrados a tiempo.',
    solution:    'Sistema Next.js con MongoDB y arquitectura de roles basada en área operativa. Interfaz responsiva para uso desde tablets en plataforma. API REST documentada con Swagger. Notificaciones en tiempo real y dashboard de métricas por área.',
    result:      'Trazabilidad completa de contingencias. Reducción del tiempo de respuesta. Historial auditable de todas las incidencias. Métricas de KPI por área y turno.',
    stack:       ['Next.js', 'React.js', 'MongoDB', 'Node.js', 'Swagger', 'JWT'],
    tags:        ['Contingencias', 'Tiempo Real', 'Multi-rol', 'Operaciones'],
    systemUrl:   null,
    docsUrl:     null,
    team:        ['[NOMBRE_DESARROLLADOR]']
  },

  {
    id:          3,
    code:        'PRY-003',
    title:       'Pizarra PRM',
    fullName:    'Dashboard de Gestión de Pasajeros con Movilidad Reducida',
    client:      'Rampa · Atención al Pasajero',
    category:    'web',
    area:        'rampa',
    year:        2024,
    featured:    false,
    status:      'maintenance',
    thumbnail:   null,
    images:      [],
    color:       '#00C8FF',
    shortDesc:   'Dashboard en tiempo real para seguimiento de pasajeros PRM en vuelos operados por SAASA con actualización automática.',
    description: 'Dashboard desarrollado con Google Apps Script conectado a Google Sheets que provee visibilidad en tiempo real del estado de pasajeros con movilidad reducida (PRM) por vuelo y aerolínea. Actualización automática cada 30 segundos sin recargar la página.',
    challenge:   'El seguimiento de pasajeros PRM se hacía en papel y hojas de cálculo locales sin visibilidad en tiempo real para el equipo de rampa. Frecuentes incidencias por información desactualizada entre los agentes de puerta y el equipo en pista.',
    solution:    'Dashboard web construido sobre Google Apps Script con Google Sheets como backend de datos. Interfaz simple de una sola pantalla optimizada para monitores de sala de operaciones. Filtros por vuelo, aerolínea y estado de asistencia.',
    result:      'Visibilidad en tiempo real del estado de pasajeros PRM. Reducción de incidencias por información desactualizada. Adopción inmediata por el equipo de rampa sin capacitación técnica.',
    stack:       ['Google Apps Script', 'Google Sheets', 'HTML/CSS/JS'],
    tags:        ['PRM', 'Dashboard', 'Google Workspace', 'Rampa'],
    systemUrl:   null,
    docsUrl:     null,
    team:        ['[NOMBRE_DESARROLLADOR]']
  },

  {
    id:          4,
    code:        'PRY-004',
    title:       'Portal de Carga SAASA',
    fullName:    'Sistema de Gestión de Carga Aérea',
    client:      'Carga Aérea',
    category:    'web',
    area:        'carga',
    year:        2024,
    featured:    false,
    status:      'completed',
    thumbnail:   null,
    images:      [],
    color:       '#F0A500',
    shortDesc:   'Portal web para gestión de guías aéreas, control de inventario de almacén y trazabilidad de carga con certificaciones IATA CEIV.',
    description: 'Sistema integral de gestión de carga aérea que soporta los procesos de recepción, almacenamiento, control de temperatura (CEIV Pharma, CEIV Fresh) y despacho de carga. Integrado con sistemas de las aerolíneas para intercambio automático de información de carga.',
    challenge:   'Los procesos de gestión de carga se realizaban en múltiples sistemas desconectados y registros en papel, dificultando el cumplimiento de los requisitos de trazabilidad de las certificaciones IATA CEIV.',
    solution:    'Portal web unificado con módulos de recepción, almacén, control de temperatura, documentación CEIV y despacho. Generación automática de reportes para auditorías de certificación.',
    result:      'Soporte al mantenimiento de las 5 certificaciones IATA CEIV simultáneas. Reducción del tiempo de procesamiento de guías. Trazabilidad completa del ciclo de carga.',
    stack:       ['Vue.js', 'Java Spring Boot', 'PostgreSQL', 'Docker', 'AWS S3'],
    tags:        ['IATA', 'CEIV', 'Carga', 'Trazabilidad', 'Temperatura'],
    systemUrl:   null,
    docsUrl:     null,
    team:        ['[NOMBRE_DESARROLLADOR_1]', '[NOMBRE_DESARROLLADOR_2]']
  },

  {
    id:          5,
    code:        'PRY-005',
    title:       'AutoReport BI',
    fullName:    'Plataforma de Business Intelligence y Reportería Automática',
    client:      'Gerencia · Todas las áreas',
    category:    'bi',
    area:        'all',
    year:        2024,
    featured:    false,
    status:      'completed',
    thumbnail:   null,
    images:      [],
    color:       '#F5C842',
    shortDesc:   'Plataforma de BI con dashboards automatizados de KPIs operativos, reportes programados y alertas por umbral para todas las áreas.',
    description: 'Sistema de Business Intelligence que consolida datos de múltiples fuentes operativas de SAASA y genera dashboards interactivos actualizados en tiempo real. Incluye reportes programados por correo, alertas automáticas cuando los KPIs superan umbrales críticos y vistas personalizadas por área.',
    challenge:   'Los reportes de KPIs se generaban manualmente en Excel por cada área, consumiendo horas de trabajo y produciendo datos inconsistentes entre áreas. La gerencia no tenía visión consolidada de las operaciones en tiempo real.',
    solution:    'Pipeline de datos con Python que extrae y transforma datos de los sistemas operativos hacia un data warehouse. Frontend React con gráficos interactivos recharts. Scheduler de reportes PDF automáticos vía correo.',
    result:      'Eliminación de reportes manuales en Excel. Acceso a KPIs en tiempo real para la gerencia. Detección temprana de desviaciones operativas mediante alertas automáticas.',
    stack:       ['React.js', 'Python', 'PostgreSQL', 'Node.js', 'Recharts', 'AWS'],
    tags:        ['BI', 'KPIs', 'Dashboards', 'Reportes', 'Automatización'],
    systemUrl:   null,
    docsUrl:     null,
    team:        ['[NOMBRE_DESARROLLADOR]']
  },

  {
    id:          6,
    code:        'PRY-006',
    title:       'FormDigital',
    fullName:    'Sistema de Digitalización de Formularios Operativos',
    client:      'Calidad · Seguridad · Operaciones',
    category:    'docs',
    area:        'ops',
    year:        2023,
    featured:    false,
    status:      'completed',
    thumbnail:   null,
    images:      [],
    color:       '#10B981',
    shortDesc:   'Solución para digitalizar los formularios operativos en papel de SAASA con firma digital, flujos de aprobación y archivo en la nube.',
    description: 'Plataforma de digitalización que convierte los formularios operativos críticos de SAASA (check-lists de rampa, reportes de seguridad, registros de calidad) en formularios web con firma digital, flujos de aprobación multi-nivel y archivo automático en Google Drive con trazabilidad completa.',
    challenge:   'SAASA manejaba más de 30 tipos de formularios operativos en papel, con problemas de legibilidad, pérdida de documentos, demoras en aprobaciones y dificultades para auditoría. Implicaba costo en impresión y almacenamiento físico.',
    solution:    'Generador de formularios dinámicos con Google Apps Script y React. Integración con Google Drive para archivo automático. Flujos de aprobación configurables por tipo de formulario y área. Firma digital validada.',
    result:      'Digitalización del 100% de los formularios operativos críticos. Eliminación del papel en procesos de calidad y seguridad. Tiempo de aprobación reducido de días a horas. Trazabilidad completa para auditorías.',
    stack:       ['React.js', 'Google Apps Script', 'Google Drive API', 'MySQL'],
    tags:        ['Digitalización', 'Formularios', 'Firma Digital', 'Calidad', 'Seguridad'],
    systemUrl:   null,
    docsUrl:     null,
    team:        ['[NOMBRE_DESARROLLADOR_1]', '[NOMBRE_DESARROLLADOR_2]']
  },

  {
    id:          7,
    code:        'PRY-007',
    title:       'FBO Connect',
    fullName:    'Portal de Servicios FBO para Clientes VIP',
    client:      'FBO (Fixed Base Operator)',
    category:    'web',
    area:        'fbo',
    year:        2023,
    featured:    false,
    status:      'maintenance',
    thumbnail:   null,
    images:      [],
    color:       '#6366F1',
    shortDesc:   'Portal web para solicitud y seguimiento de servicios FBO para aeronaves privadas y charter con notificaciones en tiempo real.',
    description: 'Portal que permite a los clientes del servicio FBO de SAASA solicitar, coordinar y hacer seguimiento de servicios para aeronaves privadas y charter: combustible, catering, hangaraje, servicios de rampa premium y coordinación de slots. Incluye historial de servicios y facturación.',
    challenge:   'La coordinación de servicios FBO se realizaba por teléfono y correo electrónico sin registro estructurado, generando demoras, malentendidos y dificultades para facturación precisa de servicios.',
    solution:    'Portal web con panel para clientes y panel interno para el equipo FBO. Solicitudes en tiempo real con confirmación inmediata. Tracking del estado de cada servicio. Integración con sistema de facturación.',
    result:      'Reducción de tiempo de coordinación de servicios. Eliminación de errores en facturación. Satisfacción mejorada de clientes VIP. Historial completo de servicios por aeronave.',
    stack:       ['Angular', 'Node.js', 'MongoDB', 'Socket.io'],
    tags:        ['FBO', 'VIP', 'Servicios', 'Tiempo Real'],
    systemUrl:   null,
    docsUrl:     null,
    team:        ['[NOMBRE_DESARROLLADOR]']
  },

  // ── AGREGAR MÁS PROYECTOS AQUÍ ──────────────────────────────────────
  // Cada nuevo objeto se renderiza automáticamente en cards, filtros, modal y timeline.
];

// ──────────────────────────────────────────────────────────────────
// MÉTRICAS DEL ÁREA (sección #impact)
// REEMPLAZAR con los números reales del área
// ──────────────────────────────────────────────────────────────────
export const statsData = [
  { icon: '🚀', number: 7,   suffix: '+', label: 'Proyectos Entregados',      key: 'projects' },
  { icon: '🏢', number: 6,   suffix: '+', label: 'Áreas Beneficiadas',         key: 'areas' },
  { icon: '⚡', number: 15,  suffix: '+', label: 'Procesos Optimizados',       key: 'processes' },
  { icon: '🛠️', number: 12,  suffix: '',  label: 'Tecnologías en Uso',         key: 'technologies' },
  { icon: '📅', number: 3,   suffix: '',  label: 'Años de Innovación',         key: 'years' },
  { icon: '👥', number: 5,   suffix: '+', label: 'Integrantes del Equipo',     key: 'team' }
];

// ──────────────────────────────────────────────────────────────────
// EQUIPO DEL ÁREA
// ──────────────────────────────────────────────────────────────────
export const teamData = [
  {
    id:       1,
    name:     '[NOMBRE JEFE DE ÁREA]',
    role:     '[CARGO — Ej: Jefe de Proyectos e Innovación]',
    initials: 'JP',
    photo:    null,
    linkedin: null,
    projects: [1, 2, 3, 4, 5, 6, 7]
  },
  {
    id:       2,
    name:     '[NOMBRE DESARROLLADOR SENIOR]',
    role:     '[CARGO — Ej: Desarrollador Full Stack Senior]',
    initials: 'DS',
    photo:    null,
    linkedin: null,
    projects: [1, 2, 4]
  },
  {
    id:       3,
    name:     '[NOMBRE DESARROLLADOR]',
    role:     '[CARGO — Ej: Desarrollador Full Stack]',
    initials: 'DV',
    photo:    null,
    linkedin: null,
    projects: [3, 5, 6]
  },
  {
    id:       4,
    name:     '[NOMBRE DESARROLLADOR]',
    role:     '[CARGO — Ej: Desarrollador Frontend]',
    initials: 'DF',
    photo:    null,
    linkedin: null,
    projects: [6, 7]
  }
];

// ──────────────────────────────────────────────────────────────────
// STACK TECNOLÓGICO DEL ÁREA
// ──────────────────────────────────────────────────────────────────
export const techStackData = {
  frontend: [
    { name: 'React.js',       icon: '⚛️',  projects: [1,2,4,5,6] },
    { name: 'Next.js',        icon: '▲',   projects: [2] },
    { name: 'Vue.js',         icon: '💚',  projects: [4] },
    { name: 'Angular',        icon: '🔺',  projects: [7] },
    { name: 'HTML5/CSS3',     icon: '🌐',  projects: [1,3,6] },
    { name: 'JavaScript ES2025', icon: '⚡', projects: [1,2,3,4,5,6,7] }
  ],
  backend: [
    { name: 'Java Spring Boot', icon: '☕', projects: [1,4] },
    { name: 'Node.js',          icon: '🟩', projects: [2,5,7] },
    { name: 'Python',           icon: '🐍', projects: [5] },
    { name: 'Google Apps Script', icon: '📜', projects: [3,6] }
  ],
  database: [
    { name: 'MySQL',       icon: '🐬', projects: [1,6] },
    { name: 'PostgreSQL',  icon: '🐘', projects: [4,5] },
    { name: 'MongoDB',     icon: '🍃', projects: [2,7] }
  ],
  cloud: [
    { name: 'AWS',          icon: '☁️', projects: [4,5] },
    { name: 'Google Cloud', icon: '🌤️', projects: [3,6] },
    { name: 'Docker',       icon: '🐳', projects: [1,4] }
  ],
  integration: [
    { name: 'SITA Type B',     icon: '✈️', projects: [1] },
    { name: 'IATA APIs',       icon: '🔗', projects: [1,4] },
    { name: 'Google Drive API', icon: '📁', projects: [6] },
    { name: 'Socket.io',       icon: '🔌', projects: [7] },
    { name: 'WebSocket/STOMP', icon: '📡', projects: [1] }
  ],
  tools: [
    { name: 'Git',     icon: '📦', projects: [] },
    { name: 'Jira',    icon: '📋', projects: [] },
    { name: 'Postman', icon: '📬', projects: [] },
    { name: 'Figma',   icon: '🎨', projects: [] },
    { name: 'Swagger', icon: '📖', projects: [2] }
  ]
};

// ──────────────────────────────────────────────────────────────────
// CATEGORÍAS (sección categorías — filtra #projects al hacer click)
// ──────────────────────────────────────────────────────────────────
export const categoriesData = [
  { id: 'web',         icon: '🌐', label: 'Sistemas Web',       desc: 'Apps internas, dashboards y portales web corporativos' },
  { id: 'mobile',      icon: '📱', label: 'Apps Móviles',       desc: 'Soluciones móviles para operaciones en pista y almacén' },
  { id: 'integration', icon: '🔗', label: 'Integraciones',      desc: 'Conexión con IATA, SITA, GeoVictoria y APIs externas' },
  { id: 'bi',          icon: '📊', label: 'Business Intelligence', desc: 'Reportes, métricas y dashboards de KPIs operativos' },
  { id: 'automation',  icon: '⚙️', label: 'Automatizaciones',   desc: 'Flujos automáticos, bots y scripts de proceso' },
  { id: 'docs',        icon: '📄', label: 'Documentación Digital', desc: 'Digitalización de formularios y procesos manuales' }
];

// ──────────────────────────────────────────────────────────────────
// ÁREAS SAASA (para filtros)
// ──────────────────────────────────────────────────────────────────
export const areasData = [
  { id: 'all',      label: 'Todas las Áreas' },
  { id: 'rampa',    label: 'Rampa' },
  { id: 'carga',    label: 'Carga' },
  { id: 'fbo',      label: 'FBO' },
  { id: 'rrhh',     label: 'RRHH' },
  { id: 'finanzas', label: 'Finanzas' },
  { id: 'ops',      label: 'Operaciones' }
];

// ──────────────────────────────────────────────────────────────────
// CONFIGURACIÓN DEL ÁREA (info de contacto, etc.)
// REEMPLAZAR con datos reales
// ──────────────────────────────────────────────────────────────────
export const areaConfig = {
  name:           'Proyectos e Innovación',  // [NOMBRE_AREA_OFICIAL]
  company:        'SAASA',
  companyFull:    'Servicios Aeroportuarios Andinos S.A.',
  email:          '[EMAIL_AREA]@saasa.com.pe',
  jefe:           '[NOMBRE_JEFE_AREA]',
  cargoJefe:      '[CARGO_JEFE_AREA]',
  oficina:        '[PISO/ÁREA] · Sede Callao · Aeropuerto Jorge Chávez',
  horario:        'Lun–Vie 08:00–17:00',
  ticketSystem:   null,  // URL del sistema de tickets interno (Jira, Freshdesk, etc.)
  responseTime:   3,     // días hábiles de respuesta
  heroHeadline:   'Construimos la tecnología que mueve a SAASA',
  heroSubtitle:   'Somos el área que diseña, desarrolla e implementa las soluciones digitales que hacen más eficientes las operaciones de SAASA cada día. Aquí encontrarás todo lo que hemos construido para ti.',
  aboutText:      'El Área de Proyectos e Innovación de SAASA es el equipo responsable de diseñar, desarrollar e implementar las soluciones tecnológicas que transforman los procesos operativos de la empresa. Trabajamos con metodología ágil, estándares IATA y enfoque en el usuario interno, entregando valor real a cada área de SAASA.',
  year:           2026
};

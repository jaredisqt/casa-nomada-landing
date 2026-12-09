export type PortfolioCategory =
  | "todos"
  | "branding"
  | "contenido"
  | "ads"
  | "web";

export interface CaseMetric {
  value: string;
  label: string;
}

export interface CasePhase {
  badge: string;
  headline: string;
  body?: string;
  metrics?: CaseMetric[];
}

export interface CaseGalleryItem {
  src: string;
  type: "image" | "video";
  caption: string;
}

export interface FlagshipCase {
  /** Debe coincidir exactamente con CasosPreview en Inicio (`laut`, `madan`, `unilabor`, `7quince`) */
  id: string;
  legacyId?: string;
  index: string;
  name: string;
  sector: string;
  location: string;
  year: string;
  categoryLabel: string;
  categories: Exclude<PortfolioCategory, "todos">[];
  logo?: string;
  mediaType: "video" | "image";
  mediaSrc: string;
  gallery: CaseGalleryItem[];
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  phases: CasePhase[];
}

export interface ArchiveProject {
  id: string;
  title: string;
  client: string;
  category: Exclude<PortfolioCategory, "todos">;
  categoryLabel: string;
  year: string;
  mediaType: "image" | "video";
  mediaSrc: string;
  aspect: "portrait" | "landscape";
  linkedCaseId?: string;
  summary: string;
  deliverables: string[];
}

export const PORTFOLIO_FILTERS: { id: PortfolioCategory; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "branding", label: "Branding" },
  { id: "contenido", label: "Contenido & Video" },
  { id: "ads", label: "Ads & Comunidad" },
  { id: "web", label: "Web UI/UX" },
];

export const FLAGSHIP_CASES: FlagshipCase[] = [
  {
    id: "laut",
    index: "01",
    name: "Laut",
    sector: "Hospitalidad & Café de Especialidad",
    location: "Villahermosa",
    year: "2025",
    categoryLabel: "Branding & Identidad Visual",
    categories: ["branding", "contenido"],
    logo: "/cases/logos/laut-logo.png",
    mediaType: "video",
    mediaSrc: "/cases/laut.mp4",
    gallery: [
      {
        src: "/work-media/work-2.jpg",
        type: "image",
        caption: "Ritual de barra y dirección editorial",
      },
      {
        src: "/work-media/work-5.jpg",
        type: "image",
        caption: "Fotografía estacional de producto",
      },
      {
        src: "/work-media/work-3.mp4",
        type: "video",
        caption: "Piezas verticales sensoriales",
      },
    ],
    summary:
      "Reflejamos la experiencia sensorial de Laut en un lenguaje audiovisual propio, conectando con su comunidad como nunca antes.",
    challenge:
      "Traducir la calidez arquitectónica y el ritual de barra de Laut al entorno digital sin caer en contenido promocional convencional.",
    solution:
      "Diseñamos una narrativa estacional de video y fotografía editorial enfocada en texturas, procesos y momentos cotidianos dentro del espacio.",
    deliverables: [
      "Dirección de Arte Estacional",
      "Producción de Video Reels",
      "Fotografía Editorial",
      "Estrategia de Comunidad",
    ],
    phases: [
      {
        badge: "Seasonal Content",
        headline:
          "Reflejamos la experiencia de Laut en lenguaje visual, conectando con su comunidad como nunca antes.",
        body: "Logrando resultados sólidos con historias que reflejan el verdadero valor estético y gastronómico de la marca.",
        metrics: [
          { value: "+350K", label: "Visualizaciones orgánicas" },
          { value: "+6K", label: "Interacciones directas" },
        ],
      },
    ],
  },
  {
    id: "madan",
    index: "02",
    name: "Madan",
    sector: "Gastronomía Contemporánea",
    location: "Villahermosa",
    year: "2025",
    categoryLabel: "Estrategia & Contenido Premium",
    categories: ["contenido", "ads"],
    logo: "/cases/logos/madan-logo.jpg.png",
    mediaType: "video",
    mediaSrc: "/cases/madan.mp4",
    gallery: [
      {
        src: "/work-media/work-1.jpg",
        type: "image",
        caption: "Estilismo culinario contemporáneo",
      },
      {
        src: "/work-media/work-6.jpg",
        type: "image",
        caption: "Dirección de arte y atmósfera",
      },
      {
        src: "/work-media/work-7.mp4",
        type: "video",
        caption: "Cápsulas virales de lanzamiento",
      },
    ],
    summary:
      "Construimos desde cero la comunidad digital de Madan, convirtiendo el alcance viral en mesas llenas y ventas recurrentes.",
    challenge:
      "Lanzar y posicionar una propuesta gastronómica nueva en un mercado saturado, generando tracción inmediata desde el primer trimestre.",
    solution:
      "Estructuramos cápsulas de alto impacto visual combinadas con pauta segmentada local y narrativa cercana para acelerar el reconocimiento.",
    deliverables: [
      "Estrategia de Lanzamiento",
      "Producción Audiovisual",
      "Campañas de Alcance & Tráfico",
      "Gestión de Redes Sociales",
    ],
    phases: [
      {
        badge: "High Reach & Growth",
        headline:
          "Creamos desde cero la comunidad de Madan, logrando que la viralidad se convierta en ventas.",
        metrics: [
          { value: "+5M", label: "Visualizaciones" },
          { value: "+15K", label: "Nuevos seguidores" },
          { value: "4 meses", label: "De aceleración" },
        ],
      },
    ],
  },
  {
    id: "unilabor",
    index: "03",
    name: "Unilabor",
    sector: "Salud & Diagnóstico Clínico",
    location: "Sureste MX",
    year: "2025",
    categoryLabel: "Branding & Desarrollo Web",
    categories: ["branding", "web"],
    logo: "/cases/logos/unilabor-logo.png",
    mediaType: "image",
    mediaSrc: "/cases/unilabor.jpg",
    gallery: [
      {
        src: "/work-media/services.png",
        type: "image",
        caption: "Arquitectura web y experiencia paciente",
      },
      {
        src: "/work-media/work-4.jpg",
        type: "image",
        caption: "Sistema visual e interfaz digital",
      },
      {
        src: "/nosotros.jpg",
        type: "image",
        caption: "Comunicación institucional humana",
      },
    ],
    summary:
      "Definimos el nuevo rumbo visual y digital de Unilabor, proyectando precisión clínica, cercanía humana y confianza institucional.",
    challenge:
      "Modernizar la percepción visual de un laboratorio consolidado sin perder la seriedad médica ni la claridad informativa para pacientes.",
    solution:
      "Renovamos la dirección visual y estructuramos una arquitectura web clara que traduce procesos clínicos de calidad en una experiencia accesible.",
    deliverables: [
      "Evolución de Identidad Visual",
      "Dirección Fotográfica Institucional",
      "Diseño UI/UX & Plataforma Web",
      "Sistema de Comunicación al Paciente",
    ],
    phases: [
      {
        badge: "Visual & Digital Upgrade",
        headline:
          "Definimos el rumbo visual de Unilabor, construyendo una comunicación a la altura de su servicio.",
        body: "Traduciendo procesos de rigor clínico a una imagen clara, luminosa y profundamente humana.",
        metrics: [
          { value: "100%", label: "Renovación de sistema" },
          { value: "UI/UX", label: "Experiencia paciente" },
        ],
      },
    ],
  },
  {
    id: "7quince",
    legacyId: "715",
    index: "04",
    name: "7:Quince",
    sector: "Hospitalidad, Cultura & Experiencia",
    location: "Monterrey y Villahermosa",
    year: "2025",
    categoryLabel: "Contenido & Campañas de Ads",
    categories: ["contenido", "ads", "branding"],
    logo: "/cases/logos/715-logo.png",
    mediaType: "image",
    mediaSrc: "/cases/715.jpg",
    gallery: [
      {
        src: "/work-media/work-4.jpg",
        type: "image",
        caption: "Concepto gráfico Sundaze IRL",
      },
      {
        src: "/work-media/work-2.jpg",
        type: "image",
        caption: "Experiencia gastronómica y cultura house",
      },
      {
        src: "/work-media/work-5.jpg",
        type: "image",
        caption: "Cobertura editorial en vivo",
      },
    ],
    summary:
      "Unimos contenido digital interactivo con experiencias presenciales como Sundaze para consolidar una comunidad cultural fiel.",
    challenge:
      "Trascender la pantalla para que la audiencia digital viva la marca físicamente y se convierta en embajadora orgánica.",
    solution:
      "Diseñamos formatos participativos en redes y co-creamos Sundaze, un concepto de evento que conecta hospitalidad y cultura house.",
    deliverables: [
      "Concepto & Branding de Evento (Sundaze)",
      "Contenido Social Interactivo",
      "Pauta de Convocatoria & Comunidad",
      "Cobertura Foto & Video",
    ],
    phases: [
      {
        badge: "Community Building & IRL",
        headline:
          "Fomentamos la comunidad digital de 7:Quince y creamos Sundaze para llevar la cultura de marca a eventos presenciales.",
        metrics: [
          { value: "+300", label: "Asistentes en 3 ediciones" },
          { value: "Sold Out", label: "Convocatoria orgánica + Ads" },
        ],
      },
    ],
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: "arch-laut",
    title: "Narrativa Estacional Laut",
    client: "Laut",
    category: "contenido",
    categoryLabel: "Contenido & Video",
    year: "2025",
    mediaType: "video",
    mediaSrc: "/cases/laut.mp4",
    aspect: "portrait",
    linkedCaseId: "laut",
    summary: "Piezas verticales sensoriales y dirección fotográfica en barra.",
    deliverables: ["Reels Editoriales", "Dirección de Arte", "Color Grading"],
  },
  {
    id: "arch-gastro",
    title: "Dirección Gastronómica",
    client: "Hospitalidad Premium",
    category: "branding",
    categoryLabel: "Branding",
    year: "2025",
    mediaType: "image",
    mediaSrc: "/work-media/work-1.jpg",
    aspect: "landscape",
    summary: "Estilismo culinario y sistema visual para marcas gastronómicas.",
    deliverables: ["Identidad Visual", "Fotografía de Menú", "Empaque"],
  },
  {
    id: "arch-madan",
    title: "Crecimiento Acelerado Madan",
    client: "Madan",
    category: "ads",
    categoryLabel: "Ads & Comunidad",
    year: "2025",
    mediaType: "video",
    mediaSrc: "/cases/madan.mp4",
    aspect: "landscape",
    linkedCaseId: "madan",
    summary: "+5M de reproducciones combinando storytelling orgánico y pauta.",
    deliverables: ["Meta Ads", "Estrategia Viral", "Producción"],
  },
  {
    id: "arch-unilabor",
    title: "Ecosistema Clínico Unilabor",
    client: "Unilabor",
    category: "web",
    categoryLabel: "Web UI/UX",
    year: "2025",
    mediaType: "image",
    mediaSrc: "/cases/unilabor.jpg",
    aspect: "portrait",
    linkedCaseId: "unilabor",
    summary: "Renovación visual y plataforma digital centrada en el paciente.",
    deliverables: ["UI/UX Design", "Next.js", "Fotografía Institucional"],
  },
  {
    id: "arch-reel-prod",
    title: "Producción en Set",
    client: "Casa Nómada Originals",
    category: "contenido",
    categoryLabel: "Contenido & Video",
    year: "2026",
    mediaType: "video",
    mediaSrc: "/work-media/work-3.mp4",
    aspect: "portrait",
    summary: "Rodaje comercial con óptica dedicada y ritmo editorial.",
    deliverables: ["Guion & Scouting", "Rodaje", "Edición"],
  },
  {
    id: "arch-identidad",
    title: "Universo de Marca & Craft",
    client: "Retail Boutique",
    category: "branding",
    categoryLabel: "Branding",
    year: "2026",
    mediaType: "image",
    mediaSrc: "/work-media/work-6.jpg",
    aspect: "portrait",
    summary: "Construcción de identidad táctil, dirección de arte y catálogo.",
    deliverables: ["Logotipo", "Dirección de Arte", "Lookbook"],
  },
  {
    id: "arch-715",
    title: "Sundaze Experience",
    client: "7:Quince",
    category: "ads",
    categoryLabel: "Ads & Comunidad",
    year: "2025",
    mediaType: "image",
    mediaSrc: "/cases/715.jpg",
    aspect: "landscape",
    linkedCaseId: "7quince",
    summary: "Activación IRL y campañas de comunidad para cultura house.",
    deliverables: ["Concepto IRL", "Campaña Sold-Out", "Cobertura"],
  },
  {
    id: "arch-web-system",
    title: "Arquitectura Web Editorial",
    client: "Comercio & Hospitalidad",
    category: "web",
    categoryLabel: "Web UI/UX",
    year: "2026",
    mediaType: "image",
    mediaSrc: "/work-media/services.png",
    aspect: "landscape",
    summary: "Interfaces responsivas de alta conversión y carga instantánea.",
    deliverables: ["Sistema de Diseño", "Frontend React", "SEO Técnico"],
  },
  {
    id: "arch-editorial-shoot",
    title: "Crónica Visual de Autor",
    client: "Gastronomía & Barra",
    category: "contenido",
    categoryLabel: "Contenido & Video",
    year: "2026",
    mediaType: "image",
    mediaSrc: "/work-media/work-2.jpg",
    aspect: "portrait",
    summary: "Sesión editorial enfocada en iluminación natural, gestos y oficio.",
    deliverables: ["Dirección Fotográfica", "Retoque Editorial", "Social Kit"],
  },
  {
    id: "arch-laut-brand",
    title: "Repostería & Empaque Sensorial",
    client: "Laut Especialidad",
    category: "branding",
    categoryLabel: "Branding",
    year: "2025",
    mediaType: "image",
    mediaSrc: "/work-media/work-5.jpg",
    aspect: "portrait",
    linkedCaseId: "laut",
    summary: "Sistema visual aplicado a producto gastronómico y experiencia en mesa.",
    deliverables: ["Dirección Culinaria", "Sistema Gráfico", "Catálogo"],
  },
  {
    id: "arch-growth-reels",
    title: "Creativos de Alta Conversión",
    client: "Performance Studio",
    category: "ads",
    categoryLabel: "Ads & Comunidad",
    year: "2026",
    mediaType: "video",
    mediaSrc: "/work-media/work-7.mp4",
    aspect: "portrait",
    summary: "Piezas dinámicas optimizadas para retención en los primeros 3 segundos.",
    deliverables: ["Testing A/B", "Meta Ads", "Edición Dinámica"],
  },
  {
    id: "arch-ui-experience",
    title: "Plataforma Digital Interactiva",
    client: "Marcas Emergentes",
    category: "web",
    categoryLabel: "Web UI/UX",
    year: "2026",
    mediaType: "image",
    mediaSrc: "/work-media/work-4.jpg",
    aspect: "landscape",
    summary: "Diseño de interfaz modular con micro-interacciones fluidas a 60fps.",
    deliverables: ["Prototipado UI", "Desarrollo React", "Core Web Vitals"],
  },
];

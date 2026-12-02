export interface ServiceProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface ServicePalette {
  /** Superficie profunda para tarjetas protagonistas e insignias */
  cardBg: string;
  /** Superficie suave tintada para bloques editoriales y pasos */
  softBg: string;
  /** Color de acento para bordes, iconos y numeración */
  accent: string;
  /** Fondo de pastilla de categoría con alto contraste */
  badgeBg: string;
  /** Texto oscuro de alto contraste sobre badgeBg */
  badgeText: string;
}

export interface ServiceDiscipline {
  id: string;
  number: string;
  title: string;
  tagline: string;
  shortLabel: string;
  iconName: "lightbulb" | "pentool" | "camera" | "trending" | "code";
  heroMedia: string;
  detailMedia: string;
  detailMediaType: "image" | "video";
  detailPoster?: string;
  secondaryMedia: string;
  secondaryCaption: string;
  palette: ServicePalette;
  description: string;
  highlightQuote: string;
  process: ServiceProcessStep[];
  deliverables: string[];
  outcomes: { value: string; label: string }[];
  detailsSummary: string;
  detailsNotes: string;
}

export const SERVICES_DISCIPLINES: ServiceDiscipline[] = [
  {
    id: "estrategia",
    number: "01",
    title: "Estrategia Digital",
    tagline: "Cimientos claros para liderar tu categoría.",
    shortLabel: "Estrategia",
    iconName: "lightbulb",
    heroMedia: "/work-media/work-1.jpg",
    detailMedia: "/work-media/work-1.jpg",
    detailMediaType: "image",
    secondaryMedia: "/nosotros.jpg",
    secondaryCaption: "Sesiones de inmersión comercial y mapa de posicionamiento.",
    palette: {
      cardBg: "#2E4336",
      softBg: "#EBF1ED",
      accent: "#3D5A47",
      badgeBg: "#DCE8E0",
      badgeText: "#1F3326",
    },
    description:
      "Analizamos tu mercado, competencia y audiencia para definir un rumbo accionable. No damos pasos a ciegas; estructuramos la narrativa comercial y digital que posiciona tu marca en el segmento premium.",
    highlightQuote:
      "Cada decisión creativa parte de un diagnóstico real de negocio, posicionamiento y comportamiento de audiencia.",
    process: [
      {
        step: "01",
        title: "Descubrimiento",
        desc: "Auditoría profunda de marca, benchmarks competitivos y entrevistas de negocio.",
      },
      {
        step: "02",
        title: "Arquitectura",
        desc: "Definición de territorios de comunicación, arquetipos, canales y KPIs.",
      },
      {
        step: "03",
        title: "Despliegue",
        desc: "Hoja de ruta trimestral con prioridades tácticas y medición continua.",
      },
    ],
    deliverables: [
      "Brand Compass & Territorios",
      "Benchmark de Industria",
      "Arquitectura de Ecosistema Digital",
      "Definición de Buyer Personas",
      "Roadmap Trimestral de Crecimiento",
    ],
    outcomes: [
      { value: "100%", label: "Claridad de rumbo" },
      { value: "90 días", label: "Ciclos de acción" },
    ],
    detailsSummary: "Ver entregables técnicos y alcance del sprint estratégico",
    detailsNotes:
      "Incluye sesiones de inmersión con fundadores o dirección comercial, documento maestro editable, matriz de mensajes clave por canal y acompañamiento en la implementación creativa.",
  },
  {
    id: "branding",
    number: "02",
    title: "Branding & Identidad",
    tagline: "Sistemas visuales con carácter y permanencia.",
    shortLabel: "Branding",
    iconName: "pentool",
    heroMedia: "/cases/unilabor.jpg",
    detailMedia: "/cases/unilabor.jpg",
    detailMediaType: "image",
    secondaryMedia: "/work-media/work-6.jpg",
    secondaryCaption: "Universos táctiles, dirección tipográfica y aplicaciones físicas.",
    palette: {
      cardBg: "#7D3F2A",
      softBg: "#F7ECE7",
      accent: "#8E462E",
      badgeBg: "#F0DBD2",
      badgeText: "#572616",
    },
    description:
      "Dotamos a tu negocio de una identidad visual y verbal inconfundible. Diseñamos logotipos, sistemas tipográficos, paletas cromáticas y universos gráficos pensados tanto para el mundo físico como para entornos digitales.",
    highlightQuote:
      "Una gran marca no pide permiso: se reconoce al instante en un empaque, un menú o una pantalla móvil.",
    process: [
      {
        step: "01",
        title: "Conceptualización",
        desc: "Exploración del ADN cultural, tono de voz y referencias editoriales.",
      },
      {
        step: "02",
        title: "Dirección Visual",
        desc: "Construcción de logotipo, signos gráficos, tipografía y sistema cromático.",
      },
      {
        step: "03",
        title: "Sistematización",
        desc: "Brand Book integral, plantillas clave y artes finales para producción.",
      },
    ],
    deliverables: [
      "Sistema de Logotipo & Variantes",
      "Tono de Voz & Narrativa Verbal",
      "Paleta & Jerarquía Tipográfica",
      "Brand Book Digital Interactivo",
      "Aplicaciones de Hospitalidad / Empaque",
    ],
    outcomes: [
      { value: "360°", label: "Coherencia visual" },
      { value: "6 sem", label: "Entrega integral" },
    ],
    detailsSummary: "Ver especificaciones de entrega y archivos maestros",
    detailsNotes:
      "Entregamos todos los activos vectoriales (SVG, AI, PDF de imprenta), licencias o referencias tipográficas, kit para redes sociales y guía práctica de uso para equipos internos.",
  },
  {
    id: "contenido",
    number: "03",
    title: "Creación de Contenido",
    tagline: "Dirección de arte y producción que detiene el scroll.",
    shortLabel: "Contenido",
    iconName: "camera",
    heroMedia: "/work-media/work-2.jpg",
    detailMedia: "/work-media/work-3.mp4",
    detailMediaType: "video",
    secondaryMedia: "/cases/715.jpg",
    secondaryCaption: "Iluminación dedicada, estilismo gastronómico y edición rítmica.",
    palette: {
      cardBg: "#4B3626",
      softBg: "#F5EEE5",
      accent: "#7A5230",
      badgeBg: "#EADCCB",
      badgeText: "#422B18",
    },
    description:
      "Producimos fotografía editorial y piezas audiovisuales con estética cinematográfica. Cuidamos la iluminación, el estilismo y el ritmo de edición para transformar la percepción de valor de tu producto o espacio.",
    highlightQuote:
      "No llenamos calendarios con publicaciones genéricas; creamos piezas que construyen deseo de marca.",
    process: [
      {
        step: "01",
        title: "Pre-Producción",
        desc: "Moodboards, escaletas, scouting de locación y dirección de arte.",
      },
      {
        step: "02",
        title: "Rodaje & Shooting",
        desc: "Producción en locación o estudio con iluminación y óptica dedicada.",
      },
      {
        step: "03",
        title: "Post-Producción",
        desc: "Edición rítmica, corrección de color editorial y diseño sonoro.",
      },
    ],
    deliverables: [
      "Fotografía Editorial & Gastronómica",
      "Reels & Piezas Verticales de Alto Impacto",
      "Showreels & Cápsulas de Marca",
      "Dirección de Arte en Set",
      "Gestión de Parrilla & Comunidad",
    ],
    outcomes: [
      { value: "+5.3M", label: "Alcance acumulado" },
      { value: "+21K", label: "Interacciones reales" },
    ],
    detailsSummary: "Ver formatos de rodaje, entregas y licencias de uso",
    detailsNotes:
      "Entregas optimizadas en formatos 9:16, 4:5 y 16:9 listas para pauta y orgánico, con banco fotográfico en alta resolución y versiones limpias sin texto para reutilización futura.",
  },
  {
    id: "ads",
    number: "04",
    title: "Campañas de Ads",
    tagline: "Pauta digital diseñada para retorno medible.",
    shortLabel: "Ads & Growth",
    iconName: "trending",
    heroMedia: "/work-media/work-5.jpg",
    detailMedia: "/work-media/work-7.mp4",
    detailMediaType: "video",
    secondaryMedia: "/work-media/work-2.jpg",
    secondaryCaption: "Ángulos creativos diseñados para conversión en Meta y Google.",
    palette: {
      cardBg: "#43502A",
      softBg: "#EEF2E6",
      accent: "#526332",
      badgeBg: "#DFE7CE",
      badgeText: "#2D3819",
    },
    description:
      "Combinamos creatividad persuasiva con compra de medios precisa en Meta Ads y Google Ads. Diseñamos embudos completos — desde el descubrimiento hasta la reserva o compra — optimizando presupuesto cada semana.",
    highlightQuote:
      "En pauta moderna, la pieza creativa es la nueva segmentación: unimos dirección de arte con lectura rigurosa de datos.",
    process: [
      {
        step: "01",
        title: "Arquitectura de Funnel",
        desc: "Configuración de píxeles, eventos de conversión y audiencias clave.",
      },
      {
        step: "02",
        title: "Experimentación",
        desc: "Pruebas A/B de ángulos creativos, ganchos visuales y llamados a la acción.",
      },
      {
        step: "03",
        title: "Escalamiento",
        desc: "Optimización continua de CPA/ROAS y reportes ejecutivos transparentes.",
      },
    ],
    deliverables: [
      "Estrategia Full-Funnel Meta & Google",
      "Configuración de Píxel & API de Conversiones",
      "Matriz de Creativos para Testing A/B",
      "Optimización Semanal de Presupuesto",
      "Dashboard & Reporte Mensual de Resultados",
    ],
    outcomes: [
      { value: "3x", label: "Variantes creativas" },
      { value: "100%", label: "Trazabilidad de datos" },
    ],
    detailsSummary: "Ver plataformas gestionadas y estructura de reportes",
    detailsNotes:
      "Gestionamos campañas de adquisición, retargeting y posicionamiento local para hospitalidad, desarrollos inmobiliarios, salud y comercio especializado, con acceso transparente a tus cuentas publicitarias.",
  },
  {
    id: "desarrollo",
    number: "05",
    title: "Desarrollo Web & UI/UX",
    tagline: "Plataformas rápidas, interactivas y memorables.",
    shortLabel: "Web UI/UX",
    iconName: "code",
    heroMedia: "/work-media/services.png",
    detailMedia: "/work-media/work-4.jpg",
    detailMediaType: "image",
    secondaryMedia: "/work-media/services.png",
    secondaryCaption: "Sistemas interactivos con Next.js, rendimiento fluido y SEO técnico.",
    palette: {
      cardBg: "#2A3D4B",
      softBg: "#E8EFF4",
      accent: "#334E61",
      badgeBg: "#D5E3EC",
      badgeText: "#1B2D3A",
    },
    description:
      "Diseñamos y programamos sitios web editoriales que se sienten vivos. Cuidamos la velocidad de carga, el SEO técnico, la accesibilidad y las micro-interacciones utilizando arquitecturas modernas con Next.js, React y TypeScript.",
    highlightQuote:
      "Tu sitio web es tu sucursal principal abierta 24/7: debe cargar al instante y transmitir el verdadero nivel de tu marca.",
    process: [
      {
        step: "01",
        title: "Arquitectura & UX/UI",
        desc: "Estructura de contenido, prototipado interactivo y sistema de diseño.",
      },
      {
        step: "02",
        title: "Ingeniería Frontend",
        desc: "Desarrollo a medida con animaciones a 60fps, diseño responsivo y SEO.",
      },
      {
        step: "03",
        title: "QA & Lanzamiento",
        desc: "Auditoría de Core Web Vitals, accesibilidad, analítica y despliegue.",
      },
    ],
    deliverables: [
      "Diseño UI/UX Editorial a Medida",
      "Desarrollo en Next.js, React & TypeScript",
      "Animaciones Fluidas & Accesibles",
      "Optimización Core Web Vitals & SEO Técnico",
      "Integración de Formularios, Analítica & Reservas",
    ],
    outcomes: [
      { value: "60fps", label: "Fluidez interactiva" },
      { value: "99+", label: "Estándar técnico" },
    ],
    detailsSummary: "Ver stack tecnológico, rendimiento y soporte post-lanzamiento",
    detailsNotes:
      "Construimos sin plantillas genéricas ni sobrecarga de plugins innecesarios, asegurando tiempos de carga mínimos en móvil, soporte para movimiento reducido y escalabilidad limpia.",
  },
];

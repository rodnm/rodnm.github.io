import type { Locale } from "./locales";

export interface UiCopy {
  meta: {
    siteTitle: string;
    homeDesc: string;
    projectsTitle: string;
    projectsDesc: string;
    aboutTitle: string;
    aboutDesc: string;
    cvTitle: string;
    cvDesc: string;
  };
  nav: {
    skip: string;
    home: string;
    projects: string;
    about: string;
    cv: string;
    dockLabel: string;
    langLabel: string;
    themeLabel: string;
    toDark: string;
    toLight: string;
  };
  hero: {
    name: string;
    roleTag: string;
    positioning: string;
    portraitAlt: string;
    marqueeTogglePause: string;
    marqueeTogglePlay: string;
    disciplines: readonly string[];
    affiliations: readonly { org: string; detail: string }[];
  };
  homeIntro: {
    statement: string;
    note: string;
    cta: string;
  };
  selectedWork: {
    title: string;
    subtitle: string;
    exploreAll: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    lead: string;
    featuredHeading: string;
    archiveHeading: string;
    allFilter: string;
    countLabel: (n: number) => string;
    emptyState: string;
    resetFilter: string;
    backToAll: string;
    questionLabel: string;
    keyFindingLabel: string;
    stackLabel: string;
    linksLabel: string;
    nextProjectLabel: string;
    categories: Record<string, string>;
    linkLabels: Record<string, string>;
  };
  about: {
    eyebrow: string;
    title: string;
    photoAlt: string;
    photoCaption: string;
    interestsHeading: string;
    experienceHeading: string;
    educationHeading: string;
    presentLabel: string;
    skillsHeading: string;
    skillsLead: string;
    honorsHeading: string;
    honorsLead: string;
  };
  cv: {
    eyebrow: string;
    title: string;
    downloadPdf: string;
    printPage: string;
    pdfHref: string;
    profileHeading: string;
    experienceHeading: string;
    educationHeading: string;
    projectsHeading: string;
    skillsHeading: string;
  };
  contact: {
    eyebrow: string;
    headline: string;
    ctaCircle: string;
    emailLabel: string;
    locationLabel: string;
    linksLabel: string;
  };
  footer: {
    tagline: string;
    backToTop: string;
  };
}

export const ui: Record<Locale, UiCopy> = {
  es: {
    meta: {
      siteTitle: "Rodrigo Norabuena — Economista, Ciencia de Datos & Analytics",
      homeDesc:
        "Portafolio de Rodrigo Norabuena: economista PUCP especializado en econometría aplicada, ingeniería de datos, análisis geoespacial e IA.",
      projectsTitle: "Proyectos — Rodrigo Norabuena",
      projectsDesc:
        "Casos de estudio reproducibles en econometría, riesgo crediticio, monitoreo geoespacial e IA aplicada.",
      aboutTitle: "Sobre mí y Stack — Rodrigo Norabuena",
      aboutDesc:
        "Trayectoria profesional, formación cuantitativa y herramientas técnicas de Rodrigo Norabuena.",
      cvTitle: "Currículum Vitae — Rodrigo Norabuena",
      cvDesc: "CV web y descarga en PDF de Rodrigo Norabuena (Economista & Data Science).",
    },
    nav: {
      skip: "Ir al contenido principal",
      home: "Inicio",
      projects: "Proyectos",
      about: "Sobre mí",
      cv: "CV",
      dockLabel: "Navegación principal",
      langLabel: "Cambiar idioma a inglés",
      themeLabel: "Cambiar tema de color",
      toDark: "Oscuro",
      toLight: "Claro",
    },
    hero: {
      name: "Rodrigo Norabuena",
      roleTag: "Economista · Ciencia de Datos & Analytics",
      positioning:
        "Economista enfocado en ciencia de datos y analytics: diseño soluciones de datos de inicio a fin.",
      portraitAlt: "Rodrigo Norabuena en el Túnel Punta Olímpica",
      marqueeTogglePause: "Pausar cinta de disciplinas",
      marqueeTogglePlay: "Reanudar cinta de disciplinas",
      disciplines: [
        "Econometría Aplicada",
        "Inferencia Causal",
        "Machine Learning",
        "Análisis Geoespacial",
        "Ingeniería de Datos",
        "IA & Evaluación de LLMs",
      ],
      affiliations: [
        { org: "PUCP", detail: "Economía" },
        { org: "Q-LAB · PUCP", detail: "Diplomatura en Ciencia de Datos" },
      ],
    },
    homeIntro: {
      statement:
        "Me centro en formular las preguntas adecuadas y elegir el método que mejor responde a cada reto, más que en acumular modelos.",
      note: "Trabajo en investigación aplicada, evaluación de impacto, política pública, riesgo y analítica — cerrando el ciclo desde el dato crudo hasta una conclusión clara.",
      cta: "Más sobre mí",
    },
    selectedWork: {
      title: "Proyectos Destacados",
      subtitle: "UNA SELECCIÓN DE CASOS DE ESTUDIO CON MÉTRICAS VERIFICABLES Y CÓDIGO ABIERTO.",
      exploreAll: "Explorar los 17 proyectos",
    },
    projects: {
      eyebrow: "Trabajo & Investigación Aplicada",
      title: "Proyectos diseñados para responder preguntas reales.",
      lead: "Desde satélites y riesgo crediticio hasta microdatos de hogares y servidores MCP. Filtra por área para explorar.",
      featuredHeading: "Casos de estudio principales",
      archiveHeading: "Archivo completo",
      allFilter: "Todos",
      countLabel: (n) => `${n} ${n === 1 ? "proyecto" : "proyectos"}`,
      emptyState: "No hay proyectos en esta categoría todavía.",
      resetFilter: "Ver todos",
      backToAll: "Volver a proyectos",
      questionLabel: "Pregunta central",
      keyFindingLabel: "Hallazgo principal",
      stackLabel: "Stack técnico",
      linksLabel: "Recursos y código",
      nextProjectLabel: "Siguiente caso de estudio",
      categories: {
        econometria: "Econometría",
        geoespacial: "Geoespacial",
        riesgo: "Riesgo",
        datos: "Datos",
        ia: "IA",
        bi: "BI",
        politica: "Política",
      },
      linkLabels: {
        repo: "Repositorio",
        demo: "Demo interactivo",
        video: "Video",
        report: "Informe técnico",
        story: "Relato interactivo",
      },
    },
    about: {
      eyebrow: "Perfil & Trayectoria",
      title: "Del problema económico al producto analítico.",
      photoAlt: "Rodrigo Norabuena frente al Túnel Punta Olímpica a 4,736 metros de altitud",
      photoCaption: "4,736 m s. n. m. · Túnel Punta Olímpica, Áncash",
      interestsHeading: "Áreas de interés",
      experienceHeading: "Experiencia",
      educationHeading: "Formación",
      presentLabel: "Actualidad",
      skillsHeading: "Stack Técnico",
      skillsLead: "Herramientas organizadas por dominio de trabajo.",
      honorsHeading: "Logros & Credenciales Seleccionadas",
      honorsLead: "Becas, competencias y especializaciones verificables.",
    },
    cv: {
      eyebrow: "Currículum Vitae",
      title: "Rodrigo Norabuena",
      downloadPdf: "Descargar PDF",
      printPage: "Imprimir página",
      pdfHref: "/cv/rodrigo-norabuena-cv-es.pdf",
      profileHeading: "Perfil",
      experienceHeading: "Experiencia",
      educationHeading: "Formación académica",
      projectsHeading: "Proyectos clave",
      skillsHeading: "Competencias técnicas",
    },
    contact: {
      eyebrow: "Eso es todo por ahora.",
      headline: "¿Tienes un reto cuantitativo o proyecto en mente? Conversemos.",
      ctaCircle: "Escribir",
      emailLabel: "Correo",
      locationLabel: "Ubicación",
      linksLabel: "Perfiles",
    },
    footer: {
      tagline: "economía · ciencia de datos · analytics",
      backToTop: "Volver arriba",
    },
  },
  en: {
    meta: {
      siteTitle: "Rodrigo Norabuena — Economist, Data Science & Analytics",
      homeDesc:
        "Portfolio of Rodrigo Norabuena: PUCP economist specialized in applied econometrics, data engineering, geospatial analytics and AI.",
      projectsTitle: "Projects — Rodrigo Norabuena",
      projectsDesc:
        "Reproducible case studies in econometrics, credit risk, geospatial monitoring and applied AI.",
      aboutTitle: "About & Stack — Rodrigo Norabuena",
      aboutDesc:
        "Professional background, quantitative training and technical stack of Rodrigo Norabuena.",
      cvTitle: "Curriculum Vitae — Rodrigo Norabuena",
      cvDesc: "Web CV and PDF download for Rodrigo Norabuena (Economist & Data Science).",
    },
    nav: {
      skip: "Skip to main content",
      home: "Home",
      projects: "Projects",
      about: "About",
      cv: "CV",
      dockLabel: "Primary navigation",
      langLabel: "Switch language to Spanish",
      themeLabel: "Toggle color theme",
      toDark: "Dark",
      toLight: "Light",
    },
    hero: {
      name: "Rodrigo Norabuena",
      roleTag: "Economist · Data Science & Analytics",
      positioning:
        "Economist focused on data science and analytics, building end-to-end data solutions.",
      portraitAlt: "Rodrigo Norabuena at Punta Olímpica Tunnel",
      marqueeTogglePause: "Pause disciplines strip",
      marqueeTogglePlay: "Resume disciplines strip",
      disciplines: [
        "Applied Econometrics",
        "Causal Inference",
        "Machine Learning",
        "Geospatial Analytics",
        "Data Engineering",
        "AI & LLM Evaluation",
      ],
      affiliations: [
        { org: "PUCP", detail: "Economics" },
        { org: "Q-LAB · PUCP", detail: "Data Science Diploma" },
      ],
    },
    homeIntro: {
      statement:
        "I focus on asking the right questions and choosing the method that best answers each challenge, rather than piling up models.",
      note: "I work across applied research, impact evaluation, public policy, risk and analytics — closing the loop from raw data to a clear conclusion.",
      cta: "More about me",
    },
    selectedWork: {
      title: "Selected Works",
      subtitle: "A CURATED SELECTION OF CASE STUDIES WITH VERIFIABLE METRICS AND OPEN CODE.",
      exploreAll: "Explore all 17 projects",
    },
    projects: {
      eyebrow: "Work & Applied Research",
      title: "Projects built to answer concrete questions.",
      lead: "From satellite imagery and credit risk to household microdata and MCP servers. Filter by domain to explore.",
      featuredHeading: "Featured case studies",
      archiveHeading: "Full archive",
      allFilter: "All",
      countLabel: (n) => `${n} ${n === 1 ? "project" : "projects"}`,
      emptyState: "No projects match this category yet.",
      resetFilter: "Show all",
      backToAll: "Back to projects",
      questionLabel: "Research question",
      keyFindingLabel: "Key finding",
      stackLabel: "Tech stack",
      linksLabel: "Resources & code",
      nextProjectLabel: "Next case study",
      categories: {
        econometria: "Econometrics",
        geoespacial: "Geospatial",
        riesgo: "Risk",
        datos: "Data",
        ia: "AI",
        bi: "BI",
        politica: "Policy",
      },
      linkLabels: {
        repo: "Repository",
        demo: "Live demo",
        video: "Video",
        report: "Technical report",
        story: "Interactive story",
      },
    },
    about: {
      eyebrow: "Background & Stack",
      title: "From economic questions to analytical products.",
      photoAlt: "Rodrigo Norabuena in front of Punta Olímpica Tunnel at 4,736 meters elevation",
      photoCaption: "4,736 m ASL · Punta Olímpica Tunnel, Áncash",
      interestsHeading: "Areas of focus",
      experienceHeading: "Experience",
      educationHeading: "Education",
      presentLabel: "Present",
      skillsHeading: "Technical Stack",
      skillsLead: "Tools grouped by engineering and analytical domain.",
      honorsHeading: "Selected Honors & Credentials",
      honorsLead: "Scholarships, competitions and verified specializations.",
    },
    cv: {
      eyebrow: "Curriculum Vitae",
      title: "Rodrigo Norabuena",
      downloadPdf: "Download PDF",
      printPage: "Print page",
      pdfHref: "/cv/rodrigo-norabuena-cv-en.pdf",
      profileHeading: "Profile",
      experienceHeading: "Experience",
      educationHeading: "Education",
      projectsHeading: "Key projects",
      skillsHeading: "Technical skills",
    },
    contact: {
      eyebrow: "That’s all for now.",
      headline: "Have a quantitative challenge or project in mind? Let’s talk.",
      ctaCircle: "Get in touch",
      emailLabel: "Email",
      locationLabel: "Location",
      linksLabel: "Links",
    },
    footer: {
      tagline: "economics · data science · analytics",
      backToTop: "Back to top",
    },
  },
};

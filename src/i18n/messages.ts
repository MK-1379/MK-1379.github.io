const es = {
  meta: {
    title: 'Mario Díaz González · Desarrollador Frontend',
    description:
      'Portfolio de Mario Díaz González, desarrollador frontend junior y estudiante de 2º de DAW en Logroño. Proyectos con React, TypeScript, Vue y Tailwind CSS.',
  },
  nav: {
    label: 'Principal',
    skip: 'Saltar al contenido',
    logoAlt: 'Mario Díaz González, ir al inicio',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    links: {
      experience: 'Experiencia',
      projects: 'Proyectos',
      skills: 'Skills',
      about: 'Sobre mí',
      contact: 'Contacto',
    },
  },
  theme: { toLight: 'Cambiar a tema claro', toDark: 'Cambiar a tema oscuro' },
  language: { switchTo: 'EN', switchLabel: 'Read in English', switchLang: 'en' },
  hero: {
    projects: 'Ver proyectos',
    cv: 'Descargar CV',
    cvSr: ' en PDF',
  },
  cvFile: '/CV-Mario-Diaz-Gonzalez.pdf',
  experience: { title: 'Experiencia', newTab: ' (se abre en una pestaña nueva)' },
  tech: 'Tecnologías',
  projects: {
    title: 'Proyectos',
    code: 'Ver código',
    codeSr: (title: string) => ` de ${title} en GitHub`,
    demo: 'Ver demo',
    demoSr: (title: string) => ` de ${title}`,
    download: 'Descargar',
    downloadSr: (title: string) => ` ${title} para Windows`,
    updated: 'Actualizado',
  },
  desk: {
    close: 'Cerrar panel',
    objects: {
      lolstats: 'monitor',
      kumafy: 'altavoz',
      cv: 'folios',
      about: 'foto',
      contact: 'sobre',
    },
    labels: { cv: 'CV', about: 'Sobre mí', contact: 'Contacto' },
    cvText: 'Mi currículum en una página, en PDF.',
    more: 'Leer más sobre mí',
    sound: 'Sonidos del escritorio',
    mobileHint: 'Toca un objeto o elige abajo',
  },
  summary: {
    open: 'Resumen en 30 s',
    title: 'Mario en 30 segundos',
    close: 'Cerrar resumen',
  },
  skills: {
    title: 'Skills',
    languages: 'Idiomas',
    groups: {
      'con-proyectos': {
        title: 'Conocimientos avanzados',
      },
      'conocimientos-base': {
        title: 'Conocimientos base',
      },
      'siguiente-paso': {
        title: 'Siguiente paso',
      },
    },
  },
  about: { title: 'Sobre mí' },
  contact: {
    title: 'Contacto',
    text: 'Si quieres comentar algo sobre mis proyectos o proponerme algo, puedes escribirme',
    copy: 'Copiar',
    copied: 'Copiado',
    copiedStatus: 'Email copiado al portapapeles',
    cv: 'Descargar CV (PDF)',
  },
  palette: {
    open: 'Abrir paleta de comandos',
    title: 'Paleta de comandos',
    placeholder: 'Escribe un comando o busca una sección',
    empty: 'No hay resultados',
    copied: 'Email copiado',
    groups: { navigate: 'Ir a', actions: 'Acciones', links: 'Enlaces' },
    theme: 'Cambiar tema',
    language: 'Ver en inglés',
    copyEmail: 'Copiar email',
    downloadCv: 'Descargar CV',
    instructions: 'Usa las flechas para moverte, Intro para elegir y Escape para cerrar',
  },
}

const en: typeof es = {
  meta: {
    title: 'Mario Díaz González · Frontend Developer',
    description:
      'Portfolio of Mario Díaz González, a junior frontend developer and second-year Web Development student in Logroño, Spain. Projects with React, TypeScript, Vue and Tailwind CSS.',
  },
  nav: {
    label: 'Main',
    skip: 'Skip to content',
    logoAlt: 'Mario Díaz González, back to top',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    links: {
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      about: 'About me',
      contact: 'Contact',
    },
  },
  theme: { toLight: 'Switch to light theme', toDark: 'Switch to dark theme' },
  language: { switchTo: 'ES', switchLabel: 'Ver en español', switchLang: 'es' },
  hero: {
    projects: 'View projects',
    cv: 'Download CV',
    cvSr: ' as PDF',
  },
  cvFile: '/CV-Mario-Diaz-Gonzalez-EN.pdf',
  experience: { title: 'Experience', newTab: ' (opens in a new tab)' },
  tech: 'Technologies',
  projects: {
    title: 'Projects',
    code: 'View code',
    codeSr: (title: string) => ` for ${title} on GitHub`,
    demo: 'Live demo',
    demoSr: (title: string) => ` of ${title}`,
    download: 'Download',
    downloadSr: (title: string) => ` ${title} for Windows`,
    updated: 'Updated',
  },
  desk: {
    close: 'Close panel',
    objects: {
      lolstats: 'monitor',
      kumafy: 'speaker',
      cv: 'papers',
      about: 'photo',
      contact: 'envelope',
    },
    labels: { cv: 'CV', about: 'About me', contact: 'Contact' },
    cvText: 'My one-page CV as a PDF.',
    more: 'Read more about me',
    sound: 'Desk sounds',
    mobileHint: 'Tap an object or pick below',
  },
  summary: {
    open: '30-second summary',
    title: 'Mario in 30 seconds',
    close: 'Close summary',
  },
  skills: {
    title: 'Skills',
    languages: 'Languages',
    groups: {
      'con-proyectos': {
        title: 'Advanced knowledge',
      },
      'conocimientos-base': {
        title: 'Fundamentals',
      },
      'siguiente-paso': {
        title: 'Next up',
      },
    },
  },
  about: { title: 'About me' },
  contact: {
    title: 'Contact',
    text: 'If you would like to talk about my projects or have something in mind, feel free to write to me',
    copy: 'Copy',
    copied: 'Copied',
    copiedStatus: 'Email copied to clipboard',
    cv: 'Download CV (PDF)',
  },
  palette: {
    open: 'Open command palette',
    title: 'Command palette',
    placeholder: 'Type a command or search for a section',
    empty: 'No results',
    copied: 'Email copied',
    groups: { navigate: 'Go to', actions: 'Actions', links: 'Links' },
    theme: 'Toggle theme',
    language: 'View in Spanish',
    copyEmail: 'Copy email',
    downloadCv: 'Download CV',
    instructions: 'Use the arrow keys to move, Enter to choose and Escape to close',
  },
}

export const messages = { es, en }

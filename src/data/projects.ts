import type { Project } from '@/types'

export const projects: Project[] = [
  {
    slug: 'lolstats',
    title: 'LoLStats',
    context: { es: 'Proyecto personal', en: 'Personal project' },
    summary: {
      es: 'Aplicación web con mis estadísticas de League of Legends de toda la temporada: rango en SoloQ y Flex con mi peak, historial agrupado por sesiones, el marcador y la gráfica de oro de cada partida, builds y enfrentamientos por campeón, una puntuación propia de 0 a 10 y un coach con IA',
      en: 'Web app with my League of Legends stats for the whole season: SoloQ and Flex rank with my peak, match history grouped into play sessions, the scoreboard and gold graph of every match, builds and matchups per champion, a custom 0 to 10 score and an AI coach',
    },
    highlights: [
      {
        es: 'Frontend en React y TypeScript con TanStack Query, React Router y Recharts: un filtro SoloQ/Flex global con Context, gráficas con su tabla accesible y animaciones que respetan "reducir movimiento"',
        en: 'React and TypeScript frontend with TanStack Query, React Router and Recharts: a global SoloQ/Flex filter built with Context, charts with an accessible table view and animations that respect "reduce motion"',
      },
      {
        es: 'Worker con node-cron y un limitador de peticiones propio que descarga partidas, rangos, timelines y partidas de Master+ de la API de Riot sin pasarse del límite de la clave',
        en: 'node-cron worker with its own rate limiter that downloads matches, ranks, timelines and Master+ games from the Riot API without going over the key limits',
      },
      {
        es: 'API REST con Express, Zod y Prisma sobre MySQL; más de 300 tests con Vitest, Testing Library y Supertest; Docker Compose y despliegue automático con GitHub Actions',
        en: 'REST API with Express, Zod and Prisma on MySQL; over 300 tests with Vitest, Testing Library and Supertest; Docker Compose and automatic deployment with GitHub Actions',
      },
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'Node.js', 'Express', 'Prisma', 'MySQL', 'Docker'],
    repo: 'https://github.com/MK-1379/lol-stats',
    demo: 'https://lolstats-mk.duckdns.org',
    hosting: 'Oracle Cloud',
    image: {
      src: '/img/projects/lolstats.webp',
      alt: {
        es: 'Resumen de LoLStats con la clasificatoria, la forma en las últimas 20 partidas y el historial de partidas',
        en: 'LoLStats overview with ranked status, form over the last 20 matches and match history',
      },
      width: 1240,
      height: 1849,
    },
  },
  {
    slug: 'kumafy',
    title: 'Kumafy',
    context: { es: 'Proyecto personal', en: 'Personal project' },
    summary: {
      es: 'Reproductor de música de escritorio con visualizador de audio en tiempo real, listas por género y la opción de abrir tus propios archivos. También funciona en el navegador',
      en: 'Desktop music player with a live audio visualizer, genre playlists and the option to open your own files. It also runs in the browser',
    },
    highlights: [
      {
        es: 'Archivos locales servidos por un protocolo propio que solo entrega lo que eligió el usuario, con peticiones Range para poder saltar en la canción',
        en: 'Local files served through a custom protocol that only returns what the user picked, with range requests so seeking works',
      },
      {
        es: 'Visualizador con la Web Audio API y canvas, teclas multimedia con la Media Session API, shuffle, repeat y atajos de teclado',
        en: 'Visualizer built with the Web Audio API and canvas, media keys through the Media Session API, shuffle, repeat and keyboard shortcuts',
      },
      {
        es: '59 tests con Vitest y GitHub Actions que pasa la CI, publica la demo web y genera el instalador de Windows al crear una versión',
        en: '59 Vitest tests and GitHub Actions that run CI, publish the web demo and build the Windows installer for every release',
      },
    ],
    stack: ['Electron', 'JavaScript', 'HTML', 'CSS', 'Vitest', 'GitHub Actions', 'electron-builder'],
    repo: 'https://github.com/MK-1379/kumafy',
    demo: 'https://mk-1379.github.io/kumafy/',
    hosting: 'GitHub Pages',
    download: 'https://github.com/MK-1379/kumafy/releases/latest',
    image: {
      src: '/img/projects/kumafy.webp',
      alt: {
        es: 'Ventana de Kumafy reproduciendo una canción de Pop & Indie con el visualizador de audio sobre la portada',
        en: 'Kumafy window playing a Pop & Indie track with the audio visualizer over the cover',
      },
      width: 400,
      height: 720,
    },
  },
]

import type { ModalItemData } from '../components/ModalOverlay';

export interface WorkExperience {
  title: string;
  titleShort: string;
  company: string;
  companyUrl: string;
  logo: string;
  period: string;
  location: string;
  description: string;
  bullets: string[];
}

export interface Education {
  degree: string;
  degreeShort: string;
  institution: string;
  institutionShort: string;
  institutionUrl: string;
  facultyUrl: string;
  logo: string;
  period: string;
}

export const workExperience: WorkExperience[] = [
  {
    title: 'Desarrollador de Software (Pasante)',
    titleShort: 'Desarrollador (Pasante)',
    company: 'Inventario S.A.',
    companyUrl: 'https://www.inventario.design/',
    logo: '/img/inventario-logo.svg',
    period: 'Feb 2026 – Mar 2026',
    location: 'Panamá',
    description: 'Desarrollé tres herramientas internas durante la pasantía en Inventario S.A.',
    bullets: [
      'Desarrollé un gestor de archivos web (Next.js, Express, Prisma, PostgreSQL) con autenticación JWT, tres roles de usuario, versionado de archivos, papelera con borrado lógico, enlaces públicos con expiración y registro de actividad.',
      'Construí un sistema de contactos con importación y exportación de CSV, segmentos por etiquetas y control de acceso por roles (administrador, editor y lector).',
      'Escribí en Python un clasificador de correos por género y tipo de remitente, con interfaz de escritorio y 22 pruebas automáticas.',
    ],
  },
];

export const education: Education[] = [
  {
    degree: 'Licenciatura en Ingeniería en Informática',
    degreeShort: 'Ingeniería en Informática',
    institution: 'Universidad de Panamá - FIEC',
    institutionShort: 'UP - FIEC',
    institutionUrl: 'https://www.up.ac.pa/',
    facultyUrl: 'https://www.up.ac.pa/',
    logo: '/img/UP-logo.webp',
    period: '2021 — 2026 (graduación prevista: diciembre 2026)',
  },
];

export const projects: (ModalItemData | string)[] = [
  {
    title: 'Adopty',
    image: '/img/projects/Adopty-poster.webp',
    thumb: '/img/projects/Adopty-poster-thumb.webp',
    video: '/img/projects/Adopty.mp4',
    imageWidth: 1280,
    imageHeight: 720,
    description:
      'Plataforma web de adopción de mascotas en Panamá, desarrollada como proyecto académico. Permite buscar con filtros, calcular la afinidad entre adoptante y mascota según su estilo de vida, enviar solicitudes de adopción y chatear solo cuando la solicitud es aprobada, sin exponer el número personal de nadie. Los datos sensibles se protegen con políticas RLS en PostgreSQL. Disponible en adopty.lat.',
    url: 'https://github.com/Zobercito/Adopty',
    demoUrl: 'https://adopty.lat',
    links: [{ text: 'adopty.lat', url: 'https://adopty.lat' }],
    skills: ['Astro', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Vercel'],
  },
  {
    title: 'CodeStart FIEC',
    image: '/img/projects/CodeStart-poster.webp',
    thumb: '/img/projects/CodeStart-poster-thumb.webp',
    video: '/img/projects/CodeStart.mp4',
    imageWidth: 1280,
    imageHeight: 720,
    description:
      'Plataforma de apoyo al Curso Propedéutico de la FIEC, desarrollada como proyecto académico. Ofrece ocho módulos con lecciones interactivas, retos de C con validación estática y diagnóstico del error en lenguaje natural, además de medallas y un panel para que el docente siga el avance del grupo. La aplicación requiere inicio de sesión, por eso la demo es el prototipo navegable.',
    url: 'https://github.com/Zobercito/codestart_fiec',
    demoUrl: 'https://zobercito.github.io/codestart-fiec-mockup/',
    skills: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'MDX',
      'CodeMirror',
    ],
  },
  {
    title: 'Archivero',
    image: '/img/projects/Archivero-poster.webp',
    thumb: '/img/projects/Archivero-poster-thumb.webp',
    video: '/img/projects/Archivero.mp4',
    imageWidth: 1280,
    imageHeight: 720,
    description:
      'Gestor de archivos con tres roles (administración, edición y lectura), versiones, papelera y enlaces públicos que caducan por fecha o por descargas. La autorización se comprueba en la API, las contraseñas usan Argon2id y los archivos se guardan en un bucket privado con URLs firmadas.',
    url: 'https://github.com/Zobercito/Archivero',
    demoUrl: 'https://zobercito.github.io/Archivero/',
    skills: ['React', 'TypeScript', 'Hono', 'PostgreSQL', 'Drizzle', 'S3', 'Docker', 'Playwright'],
  },
  {
    title: 'Gestor de contactos',
    image: '/img/projects/Gestor-poster.webp',
    thumb: '/img/projects/Gestor-poster-thumb.webp',
    imageWidth: 1280,
    imageHeight: 720,
    description:
      'Sistema de contactos rehecho como proyecto propio, inspirado en mi práctica profesional: segmentos por etiquetas, notas, historial e importación y exportación de CSV, con control de acceso por roles. La demo en línea es estática, con datos simulados en el navegador; la aplicación completa corre con Laravel 12, Livewire y PostgreSQL en Docker.',
    url: 'https://github.com/Zobercito/gestor-de-contactos',
    demoUrl: 'https://zobercito.github.io/gestor-de-contactos/',
    skills: ['Laravel', 'Livewire', 'PostgreSQL', 'Docker', 'CSV'],
  },
  {
    title: 'AppPurge',
    image: '/img/projects/AppPurge-poster.webp',
    thumb: '/img/projects/AppPurge-poster-thumb.webp',
    imageWidth: 1280,
    imageHeight: 720,
    description:
      'Desinstalador interactivo de paquetes para Linux, escrito en Go. Busca programas instalados en APT, Pacman, Flatpak, Snap y AppImage, muestra qué se va a eliminar y desinstala con el gestor que corresponda, con revisión previa antes de borrar nada.',
    url: 'https://github.com/Zobercito/apppurge',
    skills: ['Go', 'Bubble Tea', 'TUI', 'APT', 'Pacman', 'Flatpak', 'Linux'],
  },
  {
    title: 'BattLog',
    image: '/img/projects/BattLog-poster.webp',
    thumb: '/img/projects/BattLog-poster-thumb.webp',
    imageWidth: 1280,
    imageHeight: 720,
    description:
      'Daemon en Go para Linux que registra la batería y la telemetría del sistema (CPU, GPU, ventiladores, RAM y procesos) en sesiones mensuales con rotación automática de históricos, más un panel web de seguimiento. Se integra con systemd como servicio y temporizador.',
    url: 'https://github.com/Zobercito/battlog',
    skills: ['Go', 'Linux', 'systemd', 'Monitoreo', 'Logs'],
  },
  {
    title: 'Emulador RF ESP32',
    image: '/img/projects/EmuladorRF-poster.webp',
    thumb: '/img/projects/EmuladorRF-poster-thumb.webp',
    imageWidth: 1280,
    imageHeight: 720,
    description:
      'Mando RF de 433 MHz de repuesto para el hub de ventiladores AeroCool H66F, construido por ingeniería inversa sobre un ESP32-C3 con MicroPython y un transmisor FS1000A. Levanta su propia red Wi-Fi con una interfaz web equivalente al mando físico.',
    url: 'https://github.com/Zobercito/aerocool-h66f-remote-emulator',
    skills: ['ESP32-C3', 'MicroPython', 'RF 433 MHz', 'FS1000A', 'Wi-Fi', 'Electrónica'],
  },
  {
    title: 'Mi Portafolio Web',
    image: '/img/projects/Portfolio-poster.webp',
    thumb: '/img/projects/Portfolio-poster-thumb.webp',
    video: '/img/projects/Portfolio.mp4',
    imageWidth: 1280,
    imageHeight: 720,
    description:
      'Plataforma personal interactiva diseñada para centralizar mi trayectoria, certificaciones y proyectos. Cuenta con un diseño premium enfocado en la experiencia de usuario, integrando un chatbot inteligente con IA para consultas dinámicas sobre mi perfil profesional.',
    url: 'https://github.com/Zobercito/portafolio',
    skills: [
      'Astro',
      'React',
      'Tailwind CSS',
      'TypeScript',
      'Cloudflare Workers',
      'IA Integration',
    ],
  },
];

export const certificates: (ModalItemData | string)[] = [
  {
    title: 'Curso de Introducción a DevOps - Código Facilito',
    image: '/certs/devops-introduccion-2026-11.webp',
    thumb: '/certs/devops-introduccion-2026-11-thumb.webp',
    imageWidth: 1600,
    imageHeight: 1131,
    description:
      'Completé este curso de 1 h 32 m sobre los fundamentos de DevOps: cultura, personas, procesos y productos, el ciclo de vida del software y DevSecOps. Incluye un primer proyecto DevOps, buenas prácticas para empezar y los retos habituales al adoptarlo en un equipo.',
    url: 'https://codigofacilito.com/certificates/1189e3db-850e-4a0d-b1c3-fa08770240df.pdf',
    skills: [
      'DevOps',
      'DevSecOps',
      'Cultura DevOps',
      'Ciclo de vida del software',
      'Automatización',
      'Buenas prácticas',
    ],
  },
  {
    title: 'Curso a fondo de GitHub - Código Facilito',
    image: '/certs/github-a-fondo-2026-11.webp',
    thumb: '/certs/github-a-fondo-2026-11-thumb.webp',
    imageWidth: 1600,
    imageHeight: 1131,
    description:
      'Completé este curso de 3 h 3 m para usar GitHub más allá de lo básico: repositorios locales y remotos, ramas, conflictos, Git Workflow, issues, pull requests y code review. También cubre GitHub Pages, Markdown, README, Gists, open source, GitHub Desktop/CLI/Mobile y Dependabot.',
    url: 'https://codigofacilito.com/certificates/2dbb0c6f-fef1-4ac2-92ec-b5c46167c10c.pdf',
    skills: [
      'Git',
      'GitHub',
      'Ramas',
      'Pull Requests',
      'Code Review',
      'GitHub Pages',
      'Markdown',
      'Open Source',
    ],
  },
  {
    title: 'Curso Profesional de Docker - Código Facilito',
    image: '/certs/docker-profesional-2026-11.webp',
    thumb: '/certs/docker-profesional-2026-11-thumb.webp',
    imageWidth: 1600,
    imageHeight: 1131,
    description:
      'Completé este curso de 3 h 31 m sobre Docker: contenedores frente a máquinas virtuales, imágenes, Dockerfile, volúmenes, redes y Docker Hub. Practiqué docker run, logs, inspect, variables de entorno y la dockerización de aplicaciones Python y Node, además de publicar imágenes.',
    url: 'https://codigofacilito.com/certificates/64c38f22-e3b5-41ed-8528-9ea1ac7dcb1c.pdf',
    skills: [
      'Docker',
      'Contenedores',
      'Dockerfile',
      'Imágenes',
      'Volúmenes',
      'Redes',
      'Docker Hub',
      'Node.js',
    ],
  },
  {
    title: 'Curso de Fundamentos de Azure - Código Facilito',
    image: '/certs/azure-fundamentos-2026-11.webp',
    thumb: '/certs/azure-fundamentos-2026-11-thumb.webp',
    imageWidth: 1600,
    imageHeight: 1131,
    description:
      'Completé este curso de 4 h 30 m sobre los fundamentos de Microsoft Azure: modelos de nube, responsabilidad compartida, CapEx/OpEx, infraestructura global, regiones y zonas, grupos de administración y recursos. También cubre el portal, Azure CLI, PowerShell, Cloud Shell, IaC, IaaS y la creación de máquinas virtuales y redes.',
    url: 'https://codigofacilito.com/certificates/a4e3f8f7-4130-4bb2-bf25-61356264142b.pdf',
    skills: [
      'Azure',
      'Cloud Computing',
      'IaaS',
      'Máquinas Virtuales',
      'Redes',
      'IaC',
      'Azure CLI',
      'PowerShell',
    ],
  },
  {
    title: 'Curso de Ingeniería de Prompts - Código Facilito',
    image: '/certs/prompts-ingenieria-2026-11.webp',
    thumb: '/certs/prompts-ingenieria-2026-11-thumb.webp',
    imageWidth: 1600,
    imageHeight: 1131,
    description:
      'Completé este curso de 4 h 57 m de ingeniería de prompts: cómo funcionan los LLM y los transformers, principios de prompting, APIs, modelos multimodales, generación de código, Hugging Face, fine-tuning, RAG, embeddings, agentes, LangChain y ética.',
    url: 'https://codigofacilito.com/certificates/d352fa46-dc58-476e-a067-0653af61cb1d.pdf',
    skills: [
      'LLM',
      'Prompt Engineering',
      'RAG',
      'Embeddings',
      'LangChain',
      'Fine-tuning',
      'IA generativa',
      'APIs',
    ],
  },
  {
    title: 'Curso de Bases y Conceptos de Ciencia de Datos - Código Facilito',
    image: '/certs/ciencia-datos-bases-2026-11.webp',
    thumb: '/certs/ciencia-datos-bases-2026-11-thumb.webp',
    imageWidth: 1600,
    imageHeight: 1131,
    description:
      'Completé este curso de 3 h 10 m sobre los fundamentos de la ciencia de datos: qué es, habilidades, big data y minería de datos, el proceso de un proyecto, roles, lenguajes y herramientas. Incluye cómo empezar con Kaggle, el día a día del sector y los mitos más comunes.',
    url: 'https://codigofacilito.com/certificates/d42cbd5a-df59-4310-a00d-a158c6afd344.pdf',
    skills: [
      'Ciencia de Datos',
      'Big Data',
      'Minería de Datos',
      'Kaggle',
      'Análisis de Datos',
      'Procesos y Roles',
    ],
  },
  {
    title: 'Curso de Bases y Conceptos de Inteligencia Artificial - Código Facilito',
    image: '/certs/ia-bases-conceptos-2026-11.webp',
    thumb: '/certs/ia-bases-conceptos-2026-11-thumb.webp',
    imageWidth: 1600,
    imageHeight: 1131,
    description:
      'Completé este curso de 3 h 39 m sobre fundamentos de IA generativa: LLM, Gemini y ChatGPT, alucinaciones, sesgos y límites, anatomía de un buen prompt, técnicas de prompting, deep research, análisis de imágenes, documentos y datos, y generación de código. Cierra con uso responsable, privacidad y riesgos de dependencia.',
    url: 'https://codigofacilito.com/certificates/f249d4f1-a7a4-4db3-a026-79b6c5aafb2a.pdf',
    skills: [
      'IA generativa',
      'LLM',
      'Prompting',
      'Gemini',
      'ChatGPT',
      'Deep Research',
      'Privacidad',
      'Ética',
    ],
  },
  {
    title: 'Curso de Fundamentos de AWS - Código Facilito',
    image: '/certs/aws-fundamentos-2026-11.webp',
    thumb: '/certs/aws-fundamentos-2026-11-thumb.webp',
    imageWidth: 1600,
    imageHeight: 1131,
    description:
      'Completé este curso de 12 h 50 m sobre los fundamentos de AWS: cloud computing, IaaS/PaaS/SaaS, infraestructura global, IAM, facturación, Free Tier, Budgets y Cost Explorer. Incluye EC2, tipos de instancias, SSH, security groups y elastic IPs, con buenas prácticas de seguridad y control de costos.',
    url: 'https://codigofacilito.com/certificates/f5f8fc7a-236f-4fe5-a3f1-f74d041c89b0.pdf',
    skills: ['AWS', 'Cloud Computing', 'IAM', 'EC2', 'Redes', 'Seguridad', 'Costos', 'AWS CLI'],
  },
  {
    title: 'Curso Profesional de TypeScript - Código Facilito',
    image: '/certs/typescript-profesional-2026-11.webp',
    thumb: '/certs/typescript-profesional-2026-11-thumb.webp',
    imageWidth: 1600,
    imageHeight: 1131,
    description:
      'Completé este curso de 3 h 18 m de TypeScript profesional: tipos básicos, uniones, type assertion, enums, interfaces, custom types, clases, funciones, namespaces, módulos, genéricos, mapped types, utility types, tsconfig y compatibilidad. Incluye TypeScript en React, Angular, Express y NestJS.',
    url: 'https://codigofacilito.com/certificates/f7cc0446-a269-467a-a4bc-6172d8a5d324.pdf',
    skills: [
      'TypeScript',
      'Tipos',
      'Interfaces',
      'Generics',
      'Utility Types',
      'React',
      'Angular',
      'Express',
      'NestJS',
    ],
  },
  {
    title: 'Curso de Python e IA - Samsung Innovation Campus',
    image: '/certs/SIC_2023-Francisco_Gonzalez.webp',
    thumb: '/certs/SIC_2023-Francisco_Gonzalez-thumb.webp',
    imageWidth: 1600,
    imageHeight: 1132,
    description:
      'Certificación de 280 horas en Programación en Python e Inteligencia Artificial (Samsung Innovation Campus, 2023). Formación en Python aplicado y fundamentos de IA; Pandas y NumPy quedaron en nivel de formación, sin proyectos públicos que los respalden todavía.',
    skills: ['Python', 'Inteligencia Artificial', 'Pandas (formación)', 'NumPy (formación)'],
  },
  {
    title: 'Curso Profesional de Python - Código Facilito',
    image: '/certs/CursoCodigoFacilito-FranciscoGonzalez.webp',
    thumb: '/certs/CursoCodigoFacilito-FranciscoGonzalez-thumb.webp',
    imageWidth: 1600,
    imageHeight: 1130,
    description:
      'Completé este curso de Python donde aprendí desde los fundamentos hasta conceptos avanzados como decoradores, closures y Programación Orientada a Objetos. Me enfoqué especialmente en dominar listas, tuplas, diccionarios y en escribir funciones y clases limpias, lo que me equipa para desarrollar soluciones fullstack eficientes y escalables.',
    url: 'https://codigofacilito.com/certificates/06d3f966-da18-423f-9baa-46dc227ed710.pdf',
    skills: [
      'Python',
      'Programación Orientada a Objetos',
      'Decoradores',
      'Closures',
      'Colecciones de Datos',
      'Listas, Tuplas y Diccionarios',
    ],
  },
];

export const stackIcons = [
  {
    name: 'Python',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  },
  {
    name: 'JavaScript',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  },
  {
    name: 'TypeScript',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  },
  {
    name: 'Go',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg',
  },
  {
    name: 'PHP',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg',
  },
  {
    name: 'Astro',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/astro/astro-original.svg',
  },
  {
    name: 'React',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  {
    name: 'Next.js',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
  },
  {
    name: 'Tailwind CSS',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
  },
  {
    name: 'Node.js',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  },
  {
    name: 'Laravel',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
  },
  {
    name: 'Supabase',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg',
  },
  {
    name: 'PostgreSQL',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
  },
  {
    name: 'Prisma',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg',
  },
  {
    name: 'Docker',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
  },
  {
    name: 'GitHub Actions',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg',
  },
  {
    name: 'Playwright',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/playwright/playwright-original.svg',
  },
  { name: 'Git', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  {
    name: 'GitHub',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
  },
  {
    name: 'Linux',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg',
  },
];

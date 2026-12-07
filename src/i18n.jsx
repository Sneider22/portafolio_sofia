import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { projectsData } from './data/projectsData';
import { projectsEn } from './data/projectsEn';

// Idioma del portafolio (español o inglés).
// Siempre arranca en español; el cambio dura solo la visita.

const LangContext = createContext({ lang: 'es', setLang: () => {} });

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState('es');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = UI[lang].docTitle;
  }, [lang]);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
};

export const useLang = () => useContext(LangContext);

const es = {
  docTitle: 'Sofía Sánchez · Arquitectura',
  language: 'Idioma',

  // Navegación
  nav: { home: 'Inicio', projects: 'Proyectos', about: 'Sobre mí', contact: 'Contacto' },
  toggleTheme: 'Cambiar tema',
  openMenu: 'Abrir menú',
  footerTagline: 'Luz · Materia · Entorno',

  // Portada
  heroEyebrow: 'Portafolio de arquitectura',
  heroSub: 'Espacios que dialogan con la luz, la materia y el entorno.',
  viewNamed: (title) => `Ver ${title}`,

  // Inicio
  aboutWork: 'Sobre mi trabajo',
  statementMobile: <>Diseño espacios que no solo se habitan, sino que <em className="italic text-accent">se sienten</em>: entornos donde la forma, la luz y la función se conectan con la experiencia humana.</>,
  statementLines: [
    <>Diseño espacios que no solo se habitan,</>,
    <>sino que <em className="italic text-accent">se sienten</em>: entornos donde</>,
    <>la forma, la luz y la función se conectan</>,
    <>con la experiencia humana.</>,
  ],
  statProjects: 'Proyectos en este portafolio',
  statSemester: '10º',
  statSemesterLabel: 'Semestre de Arquitectura, Universidad Santa María',
  projectsLabel: 'Proyectos',
  selectedWorks: <>Obras <em className="italic">selectas</em></>,
  selectedWorksAccent: <>Obras <em className="italic text-accent">selectas</em></>,
  viewAll: 'Ver todos',
  processLabel: 'Proceso',
  processTitle: ['Del boceto', 'al render'],
  processText: 'Así evolucionó el Mercado Municipal, desde la primera idea hasta la imagen final.',
  process: [
    { label: 'Concepto', text: 'Volúmenes, recorridos, vientos y luz: la idea que organiza todo.' },
    { label: 'Planta', text: 'La idea se vuelve espacio medible: circulaciones, usos y estructura.' },
    { label: 'Render', text: 'El proyecto terminado, con su materialidad y su relación con la ciudad.' },
  ],
  processAlt: (label) => `${label} del Mercado Municipal`,
  aboutLabel: 'Sobre mí',
  hello: 'Hola, soy Sofía.',
  architectInTraining: 'Arquitecta en formación.',
  homeAbout: 'Estudio el último semestre de Arquitectura en la Universidad Santa María, en Caracas. Me interesan el desarrollo técnico de los proyectos y la metodología BIM, y disfruto llevar una idea desde el primer boceto hasta los planos y el render final.',
  learnMore: 'Conoce más sobre mí',
  contactLabel: 'Contacto',
  dialogue: ['Iniciemos un', 'diálogo.'],

  // Sobre mí
  aboutLead: 'Arquitecta en formación, apasionada por crear espacios atemporales y por el detalle.',
  professionalProfile: 'Perfil profesional',
  profileP1: 'Estudiante de último semestre de Arquitectura en la Universidad Santa María, sede La Florencia, con fuerte interés en el desarrollo técnico de proyectos y la metodología BIM.',
  profileP2: 'Durante mi etapa académica he desarrollado una base sólida en el diseño de proyectos residenciales, comerciales y recreativos, entre otros. Destaco por mi capacidad de organización, el trabajo bajo presión y la atención al detalle en la documentación técnica.',
  education: 'Educación',
  degree: 'Arquitectura · 10º semestre',
  period: '2021 — Presente',
  educationText: 'Desarrollo conceptual, modelado 3D BIM, renders y planimetría para proyectos residenciales y comerciales, integrando criterios de diseño sostenible y bienestar espacial.',
  software: 'Software',
  languages: 'Idiomas',
  languageList: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'Intermedio alto (B2)' },
    { name: 'Portugués', level: 'Básico (A2)' },
  ],
  writeMe: 'Escríbeme',

  // Contacto
  sendEmail: 'Enviar correo',
  copyEmail: 'Copiar correo',
  emailCopied: 'Correo copiado ✓',

  // Proyectos
  academicProjects: 'Proyectos académicos',
  viewProject: 'Ver proyecto',
  cursorView: 'ver',
  notFound: 'Proyecto no encontrado',
  backToProjects: 'Volver a proyectos',
  typology: 'Tipología',
  location: 'Ubicación',
  renders: 'Renders',
  drawings: 'Planos',
  concept: 'Concepto',
  render: 'Render',
  drawing: 'Plano',
  imageCount: (n) => (n === 1 ? 'imagen' : 'imágenes'),
  enlarge: (title, n) => `Ampliar ${title} ${n}`,
  nextProject: 'Siguiente proyecto',

  // Visor
  close: 'Cerrar',
  previous: 'Anterior',
  next: 'Siguiente',
  image: (n) => `Imagen ${n}`,
};

const en = {
  docTitle: 'Sofía Sánchez · Architecture',
  language: 'Language',

  nav: { home: 'Home', projects: 'Projects', about: 'About', contact: 'Contact' },
  toggleTheme: 'Toggle theme',
  openMenu: 'Open menu',
  footerTagline: 'Light · Matter · Context',

  heroEyebrow: 'Architecture portfolio',
  heroSub: 'Spaces in dialogue with light, matter and their surroundings.',
  viewNamed: (title) => `View ${title}`,

  aboutWork: 'About my work',
  statementMobile: <>I design spaces that are not only lived in, but <em className="italic text-accent">felt</em>: environments where form, light and function connect with the human experience.</>,
  statementLines: [
    <>I design spaces that are not only lived in,</>,
    <>but <em className="italic text-accent">felt</em>: environments where</>,
    <>form, light and function connect</>,
    <>with the human experience.</>,
  ],
  statProjects: 'Projects in this portfolio',
  statSemester: '10th',
  statSemesterLabel: 'Semester of Architecture, Universidad Santa María',
  projectsLabel: 'Projects',
  selectedWorks: <>Selected <em className="italic">works</em></>,
  selectedWorksAccent: <>Selected <em className="italic text-accent">works</em></>,
  viewAll: 'View all',
  processLabel: 'Process',
  processTitle: ['From sketch', 'to render'],
  processText: 'How the Municipal Market evolved, from the first idea to the final image.',
  process: [
    { label: 'Concept', text: 'Volumes, circulation, wind and light: the idea that organizes everything.' },
    { label: 'Floor plan', text: 'The idea becomes measurable space: circulation, uses and structure.' },
    { label: 'Render', text: 'The finished project, with its materials and its relationship to the city.' },
  ],
  processAlt: (label) => `${label} of the Municipal Market`,
  aboutLabel: 'About me',
  hello: "Hi, I'm Sofía.",
  architectInTraining: 'Architect in training.',
  homeAbout: "I'm in my final semester of Architecture at Universidad Santa María in Caracas. I'm interested in the technical development of projects and BIM methodology, and I enjoy taking an idea from the first sketch all the way to the drawings and the final render.",
  learnMore: 'Learn more about me',
  contactLabel: 'Contact',
  dialogue: ["Let's start a", 'conversation.'],

  aboutLead: 'Architect in training, passionate about creating timeless spaces and about detail.',
  professionalProfile: 'Professional profile',
  profileP1: 'Final-semester Architecture student at Universidad Santa María, La Florencia campus, with a strong interest in the technical development of projects and BIM methodology.',
  profileP2: 'Throughout my studies I have built a solid foundation in designing residential, commercial and recreational projects, among others. I stand out for my organizational skills, my ability to work under pressure and my attention to detail in technical documentation.',
  education: 'Education',
  degree: 'Architecture · 10th semester',
  period: '2021 — Present',
  educationText: 'Conceptual development, BIM 3D modeling, renders and architectural drawings for residential and commercial projects, integrating sustainable design and spatial well-being criteria.',
  software: 'Software',
  languages: 'Languages',
  languageList: [
    { name: 'Spanish', level: 'Native' },
    { name: 'English', level: 'Upper intermediate (B2)' },
    { name: 'Portuguese', level: 'Basic (A2)' },
  ],
  writeMe: 'Get in touch',

  sendEmail: 'Send email',
  copyEmail: 'Copy email',
  emailCopied: 'Email copied ✓',

  academicProjects: 'Academic projects',
  viewProject: 'View project',
  cursorView: 'view',
  notFound: 'Project not found',
  backToProjects: 'Back to projects',
  typology: 'Type',
  location: 'Location',
  renders: 'Renders',
  drawings: 'Drawings',
  concept: 'Concept',
  render: 'Render',
  drawing: 'Drawing',
  imageCount: (n) => (n === 1 ? 'image' : 'images'),
  enlarge: (title, n) => `Enlarge ${title} ${n}`,
  nextProject: 'Next project',

  close: 'Close',
  previous: 'Previous',
  next: 'Next',
  image: (n) => `Image ${n}`,
};

export const UI = { es, en };

export const useT = () => UI[useLang().lang];

// Proyectos en el idioma activo: en inglés se reemplazan los textos con los de projectsEn.js
export const useProjects = () => {
  const { lang } = useLang();
  return useMemo(
    () => (lang === 'en' ? projectsData.map((p) => ({ ...p, ...projectsEn[p.slug] })) : projectsData),
    [lang],
  );
};

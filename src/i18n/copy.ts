// Every user-visible string of the portfolio lives here, in both languages.
// Code stays English; only the copy is localized. Add a key here and both
// locales must provide it (the Copy type enforces it).
// Database content is localized with real columns (see src/db/schema.ts).
export type Copy = {
  menuLabel: string;
  toggleMenu: string;
  socialLabel: string;
  statusLabel: string;
  servicesLabel: string;
  servicesAll: string;
  languageLabel: string;
  themeLabel: string;
  themeSystem: string;
  themeLight: string;
  themeDark: string;
  menuItems: Record<string, string>;
  stackCategories: Record<string, string>;

  heroLabel: string;
  heroHi: string;
  heroFallback: string;
  heroRoles: string[];
  heroSub: string;
  overLabel: string;
  yearsEngineering: string;
  years: string;

  aboutLabel: string;
  aboutHead1: string;
  aboutHead2: string;
  profileLabel: string;
  aboutP1: string;
  aboutP2: string;
  systemsTitle: string;
  sys1Title: string;
  sys1Body: string;
  sys2Title: string;
  sys2Body: string;
  sys3Title: string;
  sys3Body: string;
  sys4Title: string;
  sys4Body: string;

  contactTitle: string;
  contactEmailLabel: string;
  contactEmailPlaceholder: string;
  contactContactLabel: string;
  contactContactPlaceholder: string;
  contactMessageLabel: string;
  contactMessagePlaceholder: string;
  contactSubmit: string;
  contactSending: string;
  contactSent: string;
  contactErrorSend: string;
  contactErrorEmail: string;
  contactErrorContact: string;
  contactErrorMessage: string;
  contactStatusSending: string;
  contactStatusSent: string;
  contactStatusError: string;

  expertiseLabel: string;
  expertiseLabelShort: string;
  tools: string;
  educationLabel: string;
  educationLabelShort: string;
  records: string;
  experienceLabel: string;
  experienceLabelShort: string;
  roles: string;
};

export const COPY: Record<"en" | "es", Copy> = {
  en: {
    menuLabel: "[ MENU ]",
    toggleMenu: "Toggle menu",
    socialLabel: "[ SOCIAL ]",
    statusLabel: "[ STATUS ]",
    servicesLabel: "[ SERVICES ]",
    servicesAll: "All services",
    languageLabel: "[ LANGUAGE ]",
    themeLabel: "[ THEME ]",
    themeSystem: "System",
    themeLight: "Light",
    themeDark: "Dark",
    menuItems: {
      Home: "Home",
      "About Me": "About Me",
      About: "About",
      Expertise: "Expertise",
      Experience: "Experience",
      Projects: "Projects",
      Education: "Education",
      Contact: "Contact",
    },
    stackCategories: {
      "AI & Machine Learning": "AI & Machine Learning",
      "Backend Architecture": "Backend Architecture",
      "Mobile & Frontend Dev": "Mobile & Frontend Dev",
      Databases: "Databases",
      "Data Science & Analysis": "Data Science & Analysis",
      Automation: "Automation",
      "DevOps & Tools": "DevOps & Tools",
    },

    heroLabel: "[ AI/ML & AUTOMATION ENGINEER ]",
    heroHi: "Hi, I'm",
    heroFallback: "I design and ship production AI systems",
    heroRoles: [
      "Full-Stack Engineer",
      "AI & ML Engineer",
      "Automation Engineer",
    ],
    heroSub: "RAG pipelines, LLM agents, and the backend that holds them up",
    overLabel: "OVER",
    yearsEngineering: "Years Engineering",
    years: "years",

    aboutLabel: "[ ABOUT ]",
    aboutHead1: "I engineer software,",
    aboutHead2: "from interfaces to intelligent systems.",
    profileLabel: "[ PROFILE ]",
    aboutP1:
      "I build software, work with data, and explore what AI can make possible. From full-stack applications and backend systems to machine learning, computer vision, and automation, I enjoy working across different areas of technology and figuring out how to make things work together.",
    aboutP2:
      "I like getting my hands dirty, learning by building, and taking ideas all the way to production.",
    systemsTitle: "Systems I Build",
    sys1Title: "AI Systems",
    sys1Body:
      "I build with LLMs, RAG, and AI agents to make information more useful, connect models with real-world tools, and create applications that actually do something beyond generating text.",
    sys2Title: "Computer Vision",
    sys2Body:
      "Making cameras smarter. Detection, tracking, classification, and real-time systems that turn what a camera sees into something useful.",
    sys3Title: "Backend Systems",
    sys3Body:
      "The stuff that makes everything work. APIs, databases, services, integrations, and all the logic behind the applications people use.",
    sys4Title: "Automation",
    sys4Body:
      "Making systems talk to each other and getting repetitive work out of the way. APIs, workflows, AI, and a bit of creative problem-solving.",

    contactTitle: "Wanna Work With Me...",
    contactEmailLabel: "Email",
    contactEmailPlaceholder: "Enter Your Email...",
    contactContactLabel: "Contact",
    contactContactPlaceholder: "Enter Your Contact...",
    contactMessageLabel: "Message",
    contactMessagePlaceholder: "Enter Your Message...",
    contactSubmit: "Contact Me",
    contactSending: "Sending",
    contactSent: "Thank You",
    contactErrorSend: "Could not send your message. Try again, or email me directly.",
    contactErrorEmail: "Enter a valid email",
    contactErrorContact: "Enter a valid number",
    contactErrorMessage: "Tell me a little about it",
    contactStatusSending: "Sending your message…",
    contactStatusSent: "Message sent. Thank you!",
    contactStatusError: "The message could not be sent. Please try again.",

    expertiseLabel: "[ EXPERTISE ]",
    expertiseLabelShort: "EXPERTISE",
    tools: "tools",
    educationLabel: "[ EDUCATION ]",
    educationLabelShort: "EDUCATION",
    records: "records",
    experienceLabel: "[ EXPERIENCE ]",
    experienceLabelShort: "EXPERIENCE",
    roles: "roles",
  },

  es: {
    menuLabel: "[ MENÚ ]",
    toggleMenu: "Abrir menú",
    socialLabel: "[ REDES ]",
    statusLabel: "[ ESTADO ]",
    servicesLabel: "[ SERVICIOS ]",
    servicesAll: "Todos los servicios",
    languageLabel: "[ IDIOMA ]",
    themeLabel: "[ TEMA ]",
    themeSystem: "Sistema",
    themeLight: "Claro",
    themeDark: "Oscuro",
    menuItems: {
      Home: "Inicio",
      "About Me": "Sobre mí",
      About: "Sobre mí",
      Expertise: "Especialidades",
      Experience: "Experiencia",
      Projects: "Proyectos",
      Education: "Formación",
      Contact: "Contacto",
    },
    stackCategories: {
      "AI & Machine Learning": "IA y Machine Learning",
      "Backend Architecture": "Arquitectura backend",
      "Mobile & Frontend Dev": "Mobile y frontend",
      Databases: "Bases de datos",
      "Data Science & Analysis": "Datos y análisis",
      Automation: "Automatización",
      "DevOps & Tools": "DevOps y herramientas",
    },

    heroLabel: "[ INGENIERO EN AI/ML Y AUTOMATIZACIÓN ]",
    heroHi: "Hola, soy",
    heroFallback: "Diseño y llevo a producción sistemas de IA",
    heroRoles: [
      "Full-Stack Engineer",
      "AI & ML Engineer",
      "Automation Engineer",
    ],
    heroSub: "pipelines RAG, agentes con LLM y el backend que los sostiene",
    overLabel: "MÁS DE",
    yearsEngineering: "Años de ingeniería",
    years: "años",

    aboutLabel: "[ SOBRE MÍ ]",
    aboutHead1: "Ingeniería de software,",
    aboutHead2: "desde interfaces hasta sistemas inteligentes.",
    profileLabel: "[ PERFIL ]",
    aboutP1:
      "Construyo software, trabajo con datos y exploro lo que la IA puede hacer posible. Desde aplicaciones full-stack y sistemas backend hasta machine learning, visión por computadora y automatización: me gusta moverme entre distintas áreas de la tecnología y hacer que las piezas funcionen juntas.",
    aboutP2:
      "Me gusta ensuciarme las manos, aprender construyendo y llevar las ideas hasta producción.",
    systemsTitle: "Sistemas que construyo",
    sys1Title: "Sistemas de IA",
    sys1Body:
      "Construyo con LLM, RAG y agentes de IA para que la información sea más útil, para conectar modelos con herramientas reales y para crear aplicaciones que hacen algo más que generar texto.",
    sys2Title: "Visión por computadora",
    sys2Body:
      "Cámaras más inteligentes. Detección, seguimiento, clasificación y sistemas en tiempo real que convierten lo que ve una cámara en algo útil.",
    sys3Title: "Sistemas backend",
    sys3Body:
      "Lo que hace que todo funcione: APIs, bases de datos, servicios, integraciones y toda la lógica detrás de las aplicaciones que la gente usa.",
    sys4Title: "Automatización",
    sys4Body:
      "Hacer que los sistemas se hablen entre sí y sacar de encima el trabajo repetitivo. APIs, flujos, IA y bastante resolución creativa de problemas.",

    contactTitle: "¿Trabajamos juntos?",
    contactEmailLabel: "Email",
    contactEmailPlaceholder: "Tu email...",
    contactContactLabel: "Contacto",
    contactContactPlaceholder: "Tu teléfono o usuario...",
    contactMessageLabel: "Mensaje",
    contactMessagePlaceholder: "Tu mensaje...",
    contactSubmit: "Escribime",
    contactSending: "Enviando",
    contactSent: "¡Gracias!",
    contactErrorSend: "No se pudo enviar tu mensaje. Probá de nuevo o escribime directo.",
    contactErrorEmail: "Ingresá un email válido",
    contactErrorContact: "Ingresá un número válido",
    contactErrorMessage: "Contame un poco más",
    contactStatusSending: "Enviando tu mensaje…",
    contactStatusSent: "Mensaje enviado. ¡Gracias!",
    contactStatusError: "No se pudo enviar el mensaje. Probá de nuevo.",

    expertiseLabel: "[ ESPECIALIDADES ]",
    expertiseLabelShort: "ESPECIALIDADES",
    tools: "herramientas",
    educationLabel: "[ FORMACIÓN ]",
    educationLabelShort: "FORMACIÓN",
    records: "registros",
    experienceLabel: "[ EXPERIENCIA ]",
    experienceLabelShort: "EXPERIENCIA",
    roles: "puestos",
  },
};

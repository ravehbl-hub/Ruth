// Spanish dictionary — natural translations reviewed for a native Spanish speaker.
// Mirrors the shape of en.ts (enforced by the Dictionary type).
import type { Dictionary } from './en';

const es: Dictionary = {
  meta: {
    langName: 'Español',
    htmlLang: 'es',
    dir: 'ltr',
  },
  nav: {
    about: 'Sobre mí',
    services: 'Servicios',
    pricing: 'Planes',
    how: 'Cómo funciona',
    faq: 'Preguntas',
    bookCall: 'Reserva una llamada gratis',
    home: 'Inicio de Confident Communicator Club',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    primaryNav: 'Principal',
    skipToContent: 'Saltar al contenido',
  },
  language: {
    groupLabel: 'Idioma',
    en: 'EN',
    es: 'ES',
    he: 'HE',
  },
  hero: {
    eyebrow: 'Para hablantes nativos y no nativos de inglés',
    title: 'Convierte el miedo en confianza y haz que tu talento por fin se note.',
    subhead:
      'Coaching de comunicación personalizado para que hables con autenticidad y naturalidad — en el escenario, frente a la cámara y en entrevistas. En inglés y español.',
    bookCall: 'Reserva una llamada gratis',
    getGuide: 'Descarga la guía gratis',
    microcopy: 'Llamada gratis de 20 min · Sin compromiso · EN/ES',
    photoAlt: 'Ruth Enid Gonzalez, coach de comunicación, sonriendo',
    chip: '15+ años de coaching',
  },
  trust: {
    years: { value: '15+', label: 'Años de experiencia' },
    nlp: { value: 'PNL', label: 'Practicante certificada' },
    languages: { value: '3', label: 'Idiomas que habla' },
    interpreter: { value: 'Simultánea', label: 'Intérprete' },
    cq: { value: 'CQ', label: 'Especialista en Cociente Cultural' },
    regionLabel: 'Credenciales y experiencia',
    verified: 'verificado',
  },
  about: {
    eyebrow: 'Conoce a tu coach',
    title: 'Hola, soy Ruth Enid',
    body: '¡Hola! Soy Ruth Enid. Ayudo a hablantes no nativos de inglés (¡y también a los nativos!) a ganar confianza al hablar en público. Con más de 15 años de experiencia enseñando Cociente Cultural (CQ), formación en Programación Neurolingüística (PNL) y experiencia enseñando inglés y español a profesionales, aporto una combinación poco común a cada sesión. Como presentadora, narradora e intérprete simultánea en tres idiomas, conecto con personas de distintas culturas. Me especializo en preparar a las personas para hablar con autenticidad y naturalidad en el escenario o frente a la cámara —tanto con la voz como con el lenguaje corporal— y acompaño a quienes se preparan para entrevistas de trabajo o se mudan a países de habla inglesa o española.',
    photoAlt: 'Ruth Enid Gonzalez, coach de comunicación, retrato de cuerpo entero',
    chip: 'Certificada en PNL',
  },
  services: {
    eyebrow: 'En qué te ayudo',
    title: 'Coaching basado en cómo te comunicas de verdad',
    intro:
      'Tres programas enfocados que parten de donde estás — desde el miedo escénico hasta tu próxima gran entrevista.',
    explore: 'Ver más',
    items: {
      publicSpeaking: {
        title: 'Maestría en Hablar en Público',
        blurb: 'Transforma tu miedo en confianza con un coaching a tu medida.',
        imageAlt: 'Micrófono de estudio que representa el coaching para hablar en público',
        features: [
          'Manejo del miedo escénico',
          'Narrativa que conecta',
          'Presencia vocal y física',
          'Construcción del discurso',
          'Conexión con la audiencia',
          'Retroalimentación honesta y de apoyo',
        ],
      },
      cultural: {
        title: 'Coaching de Adaptación Cultural',
        blurb: 'Navega tu nuevo entorno con confianza.',
        imageAlt: 'Un público diverso aplaudiendo en una charla en vivo',
        features: [
          'Inteligencia cultural (CQ)',
          'Comunicación intercultural',
          'Etiqueta y primeras impresiones',
          'Construcción de relaciones',
          'Técnicas para superar la barrera del idioma',
        ],
      },
      interview: {
        title: 'Entrenamiento para Entrevistas',
        blurb: 'Entra a tus entrevistas con seguridad en ti mismo.',
        imageAlt: 'Sesión de coaching individual que representa la preparación de entrevistas',
        features: [
          'Dominio de preguntas difíciles',
          'Lenguaje corporal seguro',
          'Entrevistas de práctica',
          'Un discurso de presentación claro',
          'Manejo del estrés',
          'Dominio de entrevistas por Zoom',
        ],
      },
    },
  },
  pricing: {
    eyebrow: 'Elige tu camino',
    title: 'Programas que crecen contigo',
    intro:
      'Cada camino comienza con una llamada gratis para adaptarlo a tus objetivos. Estamos finalizando los precios — reserva una llamada y te explico todo.',
    priceNote: 'Precios disponibles muy pronto — reserva una llamada gratis',
    whoFor: 'Para quién es',
    includes: 'Qué incluye',
    cta: 'Reserva una llamada gratis',
    mostPopular: 'Más popular',
    tiers: {
      spark: {
        name: 'Spark',
        positioning: 'Impulso con un solo enfoque',
        whoFor: 'Quieres un resultado rápido — una charla específica o una sola entrevista.',
        includes: [
          'Un enfoque a elegir: Entrevistas o un intensivo de Hablar en Público',
          'Dominio de preguntas difíciles o miedo escénico + presencia vocal',
          'Entrevista de práctica o ensayo del discurso de presentación',
          'Plan de acción personalizado',
        ],
      },
      momentum: {
        name: 'Momentum',
        positioning: 'Coaching insignia',
        whoFor: 'Eres un profesional que busca una confianza sólida y duradera.',
        includes: [
          'Programa completo de Maestría en Hablar en Público',
          'Narrativa, presencia vocal y física, construcción del discurso',
          'Conexión con la audiencia y retroalimentación continua',
          'Módulo de preparación de entrevistas',
        ],
      },
      immersion: {
        name: 'Immersion',
        positioning: 'Reubicación + transformación',
        whoFor: 'Te estás mudando o trabajas entre culturas y quieres el paquete completo.',
        includes: [
          'Todo lo de Momentum',
          'Coaching de Adaptación Cultural (CQ, etiqueta, relaciones)',
          'Comunicación intercultural y técnicas para la barrera del idioma',
          'Acompañamiento continuo de práctica y progreso',
        ],
      },
    },
  },
  how: {
    eyebrow: 'Sencillo desde el primer día',
    title: 'Cómo funciona',
    intro: 'Tres pasos desde el primer saludo hasta comunicar con confianza.',
    steps: [
      {
        title: 'Reserva una llamada gratis',
        blurb: 'Una conversación relajada de 20 minutos sobre tus objetivos — en inglés o español.',
      },
      {
        title: 'Recibe tu plan personalizado',
        blurb: 'Diseño un plan de coaching según tu situación, tus tiempos y el resultado que necesitas.',
      },
      {
        title: 'Practica y avanza',
        blurb: 'Practicamos en escenarios reales con retroalimentación honesta hasta que se sienta natural.',
      },
    ],
  },
  testimonials: {
    eyebrow: 'Historias de clientes',
    title: 'Resultados reales, muy pronto',
    intro:
      'Estos espacios están reservados para clientes reales. Sin frases inventadas — tu éxito podría aparecer aquí.',
    comingSoon: 'Muy pronto',
    placeholderQuote:
      'Pronto una historia real de un cliente — tu éxito podría aparecer aquí.',
    ariaLabel: 'Testimonio de ejemplo — muy pronto',
  },
  leadMagnet: {
    eyebrow: 'Recurso gratuito',
    title: 'Descarga la guía gratis de confianza',
    blurb:
      'Técnicas prácticas para calmar los nervios, afinar tu mensaje y sonar como tú mismo — incluso en un segundo idioma.',
    note: 'Guía gratis. Sin spam. Cancela cuando quieras.',
    submit: 'Descarga la guía gratis',
  },
  contact: {
    eyebrow: 'Recurso gratuito',
    title: 'Completa tus datos de contacto',
    blurb:
      'Cuéntame un poco sobre ti y te envío la guía de confianza gratis — y si quieres, te escribo para coordinar una llamada gratuita.',
    optional: '(opcional)',
    requiredNote: '* Campos obligatorios.',
    submit: 'Enviar mis datos',
    mailtoNote:
      'Esto abre tu propia aplicación de correo con los datos ya completados, lista para enviar. Desde esta página no se envía nada.',
    success:
      'Tu aplicación de correo debería haberse abierto. Si no fue así, escribe directamente a ruthe@confidentcommunicatorclub.com.',
    mailSubject: 'Datos de contacto desde el sitio web',
    mailIntro: 'Hola Ruth, me gustaría ponerme en contacto. Estos son mis datos:',
    fields: {
      firstName: 'Nombre',
      lastName: 'Apellido',
      profession: 'Profesión',
      role: 'Cargo',
      email: 'Correo electrónico',
      mobile: 'Móvil',
    },
  },
  faq: {
    eyebrow: 'Bueno saberlo',
    title: 'Preguntas frecuentes',
    items: [
      {
        q: '¿Necesito hablar inglés perfecto para empezar?',
        a: 'Para nada. El coaching está diseñado para hablantes de todos los niveles, nativos y no nativos. Partimos de donde estás y construimos una confianza real y útil — con acento y todo.',
      },
      {
        q: '¿Podemos trabajar en español?',
        a: 'Sí. Soy hablante nativa de español y hago coaching completo en español o en inglés. Muchos clientes son bilingües y nos movemos entre ambos idiomas con naturalidad.',
      },
      {
        q: '¿Qué pasa en la llamada gratis?',
        a: 'Dedicamos unos 20 minutos relajados a tus objetivos, tus retos y a ver si encajamos. Te llevas al menos una idea práctica — sin presión por comprometerte.',
      },
      {
        q: '¿Preparas para entrevistas de trabajo y reubicación?',
        a: 'Por supuesto. El Entrenamiento para Entrevistas cubre preguntas difíciles, entrevistas de práctica y presencia en Zoom, mientras que el Coaching de Adaptación Cultural acompaña a profesionales que se mudan a países de habla inglesa o española.',
      },
      {
        q: '¿Las sesiones son en línea o presenciales?',
        a: 'Las sesiones son principalmente en línea para poder trabajar juntos estés donde estés. Practicamos escenarios reales frente a la cámara, que es justo donde hoy ocurren muchas conversaciones importantes.',
      },
      {
        q: '¿Cuánto cuesta el coaching?',
        a: 'Estamos finalizando los precios. El mejor siguiente paso es una llamada gratis para recomendarte el programa adecuado y compartirte los precios actuales directamente.',
      },
    ],
  },
  companies: {
    title: 'He capacitado en',
  },
  footer: {
    promise:
      'Coaching de comunicación premium, cercano y centrado en la credibilidad para hablantes nativos y no nativos de inglés — en el escenario, frente a la cámara y en entrevistas.',
    navTitle: 'Explorar',
    contactTitle: 'Contacto',
    email: 'ruthe@confidentcommunicatorclub.com',
    languageNote: 'Disponible en Español · Available in English',
    followTitle: 'Sigue a Ruth',
    instagram: 'Ruth en Instagram',
    linkedin: 'Ruth en LinkedIn',
    rights: '© 2026 Confident Communicator Club. Todos los derechos reservados.',
    builtNote: 'Coaching por Ruth Enid Gonzalez.',
    logoAlt: 'Confident Communicator Club',
  },
};

export default es;

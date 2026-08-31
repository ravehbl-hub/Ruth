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
    bookCall: 'Contáctanos',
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
    bookCall: 'Contáctanos',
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
    detail: {
      eyebrow: 'Detalles del programa',
      back: 'Todos los programas',
      whatsInside: 'Qué incluye el programa',
      ctaTitle: '¿Lista para dar el primer paso?',
      ctaBody:
        'Cada programa comienza con una llamada gratuita de 20 minutos para adaptarlo a tus metas. Sin presión — solo una conversación.',
      cta: 'Contáctanos',
    },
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
        descriptions: [
          '¿Tu corazón se acelera o tu mente se queda en blanco en cuanto todas las miradas se posan sobre ti? Este entrenamiento transforma esa ansiedad paralizante en una confianza serena y enfocada, dándote herramientas prácticas y físicas para controlar los nervios. Dominarás las técnicas exactas para asentar tu voz y adueñarte de la sala, convirtiendo el miedo a hablar en tu mayor ventaja competitiva.',
          'Si estás cansada de ver cómo la gente se desconecta o mira el teléfono mientras hablas, es hora de cambiar la forma en que construyes tu mensaje. Esta sesión te enseña a convertir datos áridos en narrativas cautivadoras que atrapan a cualquier audiencia, incluso si el inglés no es tu lengua materna. Aprenderás las estructuras universales de las grandes historias para que tus oyentes no solo escuchen tus palabras — recuerden tu mensaje.',
          'Es tremendamente frustrante cuando tus ideas son brillantes, pero la voz te tiembla o sientes que te encoges bajo los reflectores. Este entrenamiento te muestra cómo usar la respiración, la postura y la variedad vocal para proyectar autoridad natural y calidez. Aprenderás a ocupar tu espacio físico para que tu audiencia vea y escuche a un líder antes de que termines tu primera frase.',
          'Luchar por encontrar las palabras correctas o preocuparte constantemente de que tu mensaje suene desorganizado puede hacerte querer evitar hablar por completo. Esta sección te da un esquema simple e infalible para estructurar tus ideas con rapidez y claridad, sin necesidad de memorizar sin fin. Dominarás cómo abrir con impacto y cerrar con un llamado a la acción claro, haciendo que escribir discursos se sienta natural.',
          'La peor sensación al hablar en público es mirar a la multitud y sentir una desconexión total, sobre todo cuando la barrera del idioma te hace dudar de ti misma. Este entrenamiento te enseña a leer la sala, adaptarte sobre la marcha y usar un lenguaje inclusivo que tiende puentes entre culturas. Aprenderás las señales sutiles que generan confianza instantánea, convirtiendo a una audiencia pasiva en oyentes activos y comprometidos.',
          'El crecimiento no ocurre en el vacío, y practicar frente al espejo o recibir elogios corteses y vacíos no te ayudará a mejorar. En este entorno seguro y constructivo recibirás observaciones precisas y accionables que resaltan tus fortalezas mientras señalan con delicadeza exactamente qué ajustar. Es el atajo definitivo para soltar las dudas y construir una confianza real y duradera al hablar.',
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
        descriptions: [
          'Moverte por un país nuevo puede sentirse como caminar por un campo minado de reglas sociales no escritas que todos los demás parecen conocer de forma automática. Este entrenamiento desarrolla tu inteligencia cultural, dándote el mapa oculto para entender por qué la gente se comporta como lo hace en tu nuevo entorno. Pasarás rápidamente de sentirte una forastera confundida a navegar los matices sociales con total soltura y criterio.',
          'Es agotador cuando tus palabras son gramaticalmente correctas, pero el significado real, el humor o la urgencia se pierden por completo en la traducción. Esta sesión cierra esa brecha enseñándote a leer entre líneas, descifrar modismos locales y ajustar tu estilo de comunicación a las normas del lugar. Por fin dejarás de dudar de cómo suenas y empezarás a hablar con claridad e impacto absolutos.',
          'Nada dispara tanto la ansiedad como el miedo a cometer un error cultural accidental — como acercarte a dar un abrazo cálido cuando se esperaba una reverencia respetuosa o un apretón de manos formal. Este entrenamiento desglosa las costumbres profesionales y sociales locales para que sepas exactamente cómo saludar con aplomo, presentarte con naturalidad e intercambiar contactos digitales sin tropiezos. Dominarás las señales sociales sutiles que proyectan respeto inmediato, asegurando que tu primera interacción genere confianza desde el inicio.',
          'Intentar formar conexiones profundas y significativas en una cultura nueva puede sentirse muy solitario cuando los rompehielos y la charla trivial de siempre dejan de funcionar. Esta sección te muestra cómo construir confianza genuina, encontrar puntos en común y desarrollar redes profesionales y personales duraderas desde cero. Aprenderás los rituales sociales propios de tu país anfitrión para convertir conocidos corteses en una comunidad fuerte que te apoye.',
          'Ese pánico repentino cuando tu mente se congela a mitad de frase o alguien habla demasiado rápido puede hacerte querer evitar las conversaciones por completo. Este entrenamiento te arma con estrategias prácticas y efectivas de recuperación para manejar con confianza los vacíos del idioma sin perder la calma. Aprenderás a redirigir con gracia, aclarar el significado sobre la marcha y proyectar competencia total — incluso cuando te falta la palabra perfecta.',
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
        descriptions: [
          'Nada congela el cerebro más rápido que un entrevistador lanzándote una pregunta inesperada para la que no te preparaste. Este entrenamiento te da una estrategia infalible para ganar tiempo con elegancia, replantear la pregunta y entregar una respuesta estructurada que resalte tus fortalezas — incluso cuando te ponen en aprietos. Dejarás de temer a las preguntas “difíciles” y empezarás a verlas como tu mejor oportunidad para destacar.',
          'Cuando estás nerviosa, tu cuerpo suele traicionarte con movimientos inquietos, una voz temblorosa o evitando el contacto visual sin que te des cuenta. Esta sesión te enseña a proyectar autoridad natural y calidez mediante una postura controlada, gestos con propósito y un contacto visual firme. Dominarás las señales físicas que transmiten competencia absoluta, asegurando que tu presencia esté a la altura del brillo de tu currículum.',
          'Leer consejos de entrevistas es una cosa, pero sentarte en la silla caliente es un juego completamente distinto. Estos simulacros en vivo te permiten experimentar la presión exacta de una entrevista real, dándote el espacio perfecto para equivocarte y pulir tus respuestas. Recibirás retroalimentación inmediata y constructiva, construyendo la memoria muscular necesaria para llegar a la entrevista real sin inmutarte.',
          'Intentar responder “Háblame de ti” sin divagar ni sonar presumida es un obstáculo enorme para casi todo el mundo. Este entrenamiento te ayuda a destilar toda tu carrera, tu pasión y tu valor único en una narrativa cautivadora de 60 segundos que deja a los reclutadores queriendo más. Saldrás con una presentación cristalina y memorizada que capta su atención desde el primer minuto.',
          'La peor sensación es saber que estás perfectamente calificada para un puesto, y dejar que la ansiedad previa sabotee tu desempeño el gran día. Esta sesión te arma con reinicios mentales y físicos rápidos y prácticos para bajar el cortisol, estabilizar la respiración y silenciar a tu crítico interno justo antes de que empiece la entrevista. Aprenderás a canalizar esa energía nerviosa en un entusiasmo agudo y enfocado.',
          'Conectar a través de una cámara web exige un conjunto de reglas completamente diferente, desde manejar los ángulos extraños del contacto visual hasta mantener la energía a través de una pantalla plana. Este entrenamiento desglosa los secretos técnicos y de comportamiento de las entrevistas por video, incluyendo iluminación óptima, encuadre y técnicas de conexión virtual. Aprenderás a proyectar una presencia poderosa y profesional que atraviesa la barrera digital.',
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
    cta: 'Contáctanos',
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

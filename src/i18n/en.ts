// English dictionary — source language. All visible copy lives here.
// Spanish (es.ts) mirrors this shape exactly (typed via `Dictionary`).
const en = {
  meta: {
    langName: 'English',
    htmlLang: 'en',
    dir: 'ltr' as 'ltr' | 'rtl',
  },
  nav: {
    about: 'About',
    services: 'Services',
    pricing: 'Pricing',
    how: 'How it works',
    faq: 'FAQ',
    bookCall: 'Contact us',
    home: 'Confident Communicator Club home',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    primaryNav: 'Primary',
    skipToContent: 'Skip to content',
  },
  language: {
    groupLabel: 'Language',
    en: 'EN',
    es: 'ES',
    he: 'HE',
  },
  hero: {
    eyebrow: 'For native and non-native English speakers',
    title: 'Turn fear into confidence — speak so your expertise finally lands.',
    subhead:
      'Personalized communication coaching that helps you speak authentically and naturally — on stage, on camera, and in interviews. In English and Spanish.',
    bookCall: 'Contact us',
    getGuide: 'Get the free guide',
    microcopy: 'Free 20-min call · No pressure · EN/ES',
    photoAlt: 'Ruth Enid Gonzalez, communication coach, smiling',
    chip: '15+ yrs coaching',
  },
  trust: {
    years: { value: '15+', label: 'Years of experience' },
    nlp: { value: 'NLP', label: 'Certified practitioner' },
    languages: { value: '3', label: 'Languages spoken' },
    interpreter: { value: 'Simultaneous', label: 'Interpreter' },
    cq: { value: 'CQ', label: 'Cultural Quotient specialist' },
    regionLabel: 'Credentials and experience',
    verified: 'verified',
  },
  about: {
    eyebrow: 'Meet your coach',
    title: "Hi, I'm Ruth Enid",
    body: "Hello! I'm Ruth Enid. I help non-native English speakers (and native ones too!) gain confidence in public speaking. With over 15 years of experience teaching Cultural Quotient (CQ), a background in Neuro-Linguistic Programming (NLP), and experience teaching professionals both English and Spanish, I bring a rare blend of skill to every session. As a presenter, narrator, and simultaneous interpreter in three languages, I connect with people across cultures. I specialize in training individuals to speak authentically and naturally on stage or on camera — spoken and body language — and I support those preparing for job interviews and relocating to English- or Spanish-speaking countries.",
    photoAlt: 'Ruth Enid Gonzalez, communication coach, standing full-length portrait',
    chip: 'NLP certified',
  },
  services: {
    eyebrow: 'What I help with',
    title: 'Coaching built around how you actually communicate',
    intro:
      'Three focused programs that meet you where you are — from stage fright to your next big interview.',
    explore: 'Explore',
    // Shared copy for the per-program detail screens (/services/<slug>).
    detail: {
      eyebrow: 'Program details',
      back: 'All programs',
      whatsInside: "What's inside the program",
      ctaTitle: 'Ready to take the first step?',
      ctaBody:
        'Every program starts with a free 20-minute call so we can tailor it to your goals. No pressure — just a conversation.',
      cta: 'Contact us',
    },
    items: {
      publicSpeaking: {
        title: 'Public Speaking Mastery',
        blurb: 'Transform your fear into confidence with tailored coaching.',
        imageAlt: 'Studio microphone representing public speaking coaching',
        features: [
          'Stage-fright management',
          'Storytelling that connects',
          'Vocal & physical presence',
          'Speech crafting',
          'Audience connection',
          'Honest, supportive feedback',
        ],
        // Parallel to `features`: descriptions[i] expands features[i] on the detail screen.
        descriptions: [
          'Does your heart race or your mind go blank the second all eyes are on you? This training transforms that paralyzing public speaking anxiety into quiet, focused confidence by giving you practical, physical tools to control your nerves. You will master the exact techniques needed to ground your voice and command the room, turning the fear of speaking into your greatest competitive advantage.',
          'If you are tired of watching people tune out or look at their phones while you speak, it is time to change how you build your message. This session teaches you how to turn dry facts into compelling narratives that captivate any audience, even if English is not your first language. You will learn the universal structures of great stories so your listeners do not just hear your words — they remember your message.',
          'It is incredibly frustrating when your ideas are brilliant, but your voice shakes or you feel like you are shrinking under the spotlight. This training shows you how to use your breath, posture, and vocal variety to project natural authority and warmth. You will learn how to own your physical space so your audience sees and hears a leader before you even finish your first sentence.',
          'Struggling to find the right words or constantly worrying that your message sounds disorganized can make you want to avoid speaking altogether. This section gives you a simple, foolproof blueprint to structure your thoughts quickly and clearly, without the need for endless memorization. You will master how to open with impact and close with a clear call to action, making speech writing feel like second nature.',
          'The worst feeling in public speaking is looking out at a crowd and feeling a total disconnect, especially when language barriers make you second-guess yourself. This training teaches you how to read the room, adapt on the fly, and use inclusive language that bridges any cultural gap. You will learn the subtle cues that build instant trust, turning a passive audience into active, engaged listeners.',
          'Growth does not happen in a vacuum, but practicing in front of a mirror or receiving polite, empty praise will not help you improve. In this safe and constructive environment, you will get precise, actionable insights that highlight your strengths while gently pinpointing exactly where to adjust. It is the ultimate shortcut to shedding your doubts and building real, lasting speaking confidence.',
        ],
      },
      cultural: {
        title: 'Cultural Adaptation Coaching',
        blurb: 'Navigate your new environment with confidence.',
        imageAlt: 'A diverse audience applauding at a live talk',
        features: [
          'Cultural intelligence (CQ)',
          'Cross-cultural communication',
          'Etiquette & first impressions',
          'Relationship-building',
          'Language-barrier techniques',
        ],
        descriptions: [
          'Moving through a new country can feel like walking through a minefield of unwritten social rules that everyone else seems to know automatically. This training builds your cultural intelligence, giving you the hidden blueprint to understand why people behave the way they do in your new environment. You will quickly shift from feeling like a confused outsider to navigating social nuances with complete ease and insight.',
          'It is incredibly exhausting when your words are grammatically correct, but the actual meaning, humor, or urgency gets completely lost in translation. This session bridges that gap by teaching you how to read between the lines, decode local idioms, and adjust your communication style to match local norms. You will finally stop second-guessing how you sound and start speaking with absolute clarity and impact.',
          'Nothing triggers anxiety quite like the fear of making an accidental cultural blunder — like leaning in for a warm hug when a respectful bow or a formal handshake was expected. This training breaks down local professional and social customs so you know exactly how to greet others with poise, introduce yourself seamlessly, and exchange digital contacts without a hitch. You will master the subtle social cues that project instant respect, ensuring your very first interaction builds immediate trust.',
          'Trying to form deep, meaningful connections in a new culture can feel incredibly lonely when standard icebreakers and small talk no longer seem to work. This section shows you how to build genuine trust, find common ground, and develop lasting professional and personal networks from scratch. You will learn the specific social bonding rituals of your host country so you can turn polite acquaintances into a strong, supportive community.',
          'That sudden panic when your mind freezes mid-sentence or someone speaks too fast can make you want to avoid conversations altogether. This training arms you with practical, high-leverage recovery strategies to confidently handle language gaps without losing your cool. You will learn how to pivot gracefully, clarify meaning on the fly, and project complete competence — even when you are missing the perfect word.',
        ],
      },
      interview: {
        title: 'Interview Success Training',
        blurb: 'Step into interviews with self-assurance.',
        imageAlt: 'One-on-one coaching session representing interview preparation',
        features: [
          'Tough-question mastery',
          'Confident body language',
          'Mock interviews',
          'A sharp elevator pitch',
          'Stress management',
          'Zoom interview expertise',
        ],
        descriptions: [
          'Nothing freezes your brain faster than an interviewer tossing you a curveball question you didn’t prepare for. This training gives you a foolproof strategy to stall gracefully, reframe the question, and deliver a structured answer that highlights your strengths — even when you are put on the spot. You will stop fearing the “hard” questions and start viewing them as your best opportunity to stand out.',
          'When you are nervous, your body often betrays you through fidgeting, a shaking voice, or avoiding eye contact without you even realizing it. This session teaches you how to project natural authority and warmth through controlled posture, purposeful gestures, and strong eye contact. You will master the physical cues that signal absolute competence, making sure your presence matches the brilliance of your resume.',
          'Reading about interview tips is one thing, but sitting in the hot seat is a completely different ballgame. These ultimate live simulation drills allow you to experience the exact pressure of a real interview, giving you the perfect space to make mistakes and refine your answers. You will receive immediate, constructive feedback, building the sharp muscle memory needed to walk into the real thing completely unfazed.',
          'Trying to answer “Tell me about yourself” without rambling or sounding boastful is a massive hurdle for almost everyone. This training helps you distill your entire career, passion, and unique value into a captivating 60-second narrative that leaves recruiters wanting more. You will walk away with a crystal-clear, memorized introduction that immediately hooks their attention from the very first minute.',
          'The worst feeling is knowing you are perfectly qualified for a job, only to let pre-interview anxiety sabotage your performance on the big day. This session arms you with quick, practical mental and physical resets to lower your cortisol, steady your breathing, and quiet your inner critic right before the interview begins. You will learn how to channel that nervous energy into sharp, focused enthusiasm.',
          'Securing a connection through a webcam requires a completely different set of rules, from managing weird eye-contact angles to maintaining energy through a flat screen. This training breaks down the technical and behavioral secrets of video interviews, including optimal lighting, framing, and virtual engagement techniques. You will learn how to project a powerful, professional presence that breaks right through the digital barrier.',
        ],
      },
    },
  },
  pricing: {
    eyebrow: 'Choose your path',
    title: 'Programs that grow with you',
    intro:
      'Every path starts with a free call so we can tailor it to your goals. Pricing is being finalized — book a call and I will walk you through it.',
    priceNote: 'Pricing finalized soon — book a free call',
    whoFor: "Who it's for",
    includes: 'What’s included',
    cta: 'Contact us',
    mostPopular: 'Most popular',
    tiers: {
      spark: {
        name: 'Spark',
        positioning: 'Single-focus jumpstart',
        whoFor: 'You want one outcome fast — a specific talk or a single interview.',
        includes: [
          'One focused track: Interview Success or a Public Speaking intensive',
          'Tough-question mastery or stage-fright + vocal presence',
          'Mock interview or elevator-pitch practice',
          'Personalized action plan',
        ],
      },
      momentum: {
        name: 'Momentum',
        positioning: 'Flagship coaching',
        whoFor: 'You are a professional building durable, repeatable confidence.',
        includes: [
          'Full Public Speaking Mastery program',
          'Storytelling, vocal & physical presence, speech crafting',
          'Audience connection & ongoing feedback',
          'Interview preparation module',
        ],
      },
      immersion: {
        name: 'Immersion',
        positioning: 'Relocation + transformation',
        whoFor: 'You are relocating or working cross-culturally and want the full package.',
        includes: [
          'Everything in Momentum',
          'Cultural Adaptation Coaching (CQ, etiquette, relationships)',
          'Cross-cultural communication & language-barrier techniques',
          'Ongoing practice & progress support',
        ],
      },
    },
  },
  how: {
    eyebrow: 'Simple from day one',
    title: 'How it works',
    intro: 'Three steps from first hello to confident communicator.',
    steps: [
      {
        title: 'Book a free call',
        blurb: 'A relaxed 20-minute conversation about your goals — in English or Spanish.',
      },
      {
        title: 'Get your personalized plan',
        blurb: 'I design a coaching plan around your situation, timeline, and the outcome you need.',
      },
      {
        title: 'Practice & progress',
        blurb: 'We practice in real scenarios with honest feedback until it feels natural.',
      },
    ],
  },
  testimonials: {
    eyebrow: 'Client stories',
    title: 'Real results, coming soon',
    intro:
      'These spots are reserved for real clients. No invented quotes — your success could be featured here.',
    comingSoon: 'Coming soon',
    placeholderQuote:
      'Real client story coming soon — your success could be featured here.',
    ariaLabel: 'Testimonial placeholder — coming soon',
  },
  leadMagnet: {
    eyebrow: 'Free resource',
    title: 'Get the free confidence guide',
    blurb:
      'Practical techniques to calm nerves, sharpen your message, and sound like yourself — even in a second language.',
    note: 'Free guide. No spam. Unsubscribe anytime.',
    submit: 'Get the free guide',
  },
  contact: {
    eyebrow: 'Free resource',
    title: 'Fill in your contact details',
    blurb:
      'Tell me a little about you and I will send the free confidence guide — and follow up about a free call if you want one.',
    optional: '(optional)',
    requiredNote: '* Required fields.',
    submit: 'Send my details',
    mailtoNote:
      'This opens your own email app with the details filled in, ready to send. Nothing is sent from this page.',
    success: 'Your email app should have opened. If it did not, email ruthe@confidentcommunicatorclub.com directly.',
    mailSubject: 'Contact details from the website',
    mailIntro: 'Hi Ruth, I would like to get in touch. Here are my details:',
    fields: {
      firstName: 'First name',
      lastName: 'Last name',
      profession: 'Profession',
      role: 'Role',
      email: 'Email',
      mobile: 'Mobile',
    },
  },
  faq: {
    eyebrow: 'Good to know',
    title: 'Frequently asked questions',
    items: [
      {
        q: 'Do I need to speak English perfectly to start?',
        a: 'Not at all. Coaching is designed for speakers at every level, native and non-native alike. We work from where you are and build real, usable confidence — accent and all.',
      },
      {
        q: 'Can we work in Spanish?',
        a: 'Yes. I am a native Spanish speaker and coach fully in Spanish or English. Many clients are bilingual and we move between both languages naturally.',
      },
      {
        q: 'What happens on the free call?',
        a: 'We spend about 20 relaxed minutes on your goals, your challenges, and whether we are a good fit. You leave with at least one practical takeaway — no pressure to commit.',
      },
      {
        q: 'Do you coach for job interviews and relocation?',
        a: 'Absolutely. Interview Success Training covers tough questions, mock interviews, and Zoom presence, while Cultural Adaptation Coaching supports professionals relocating to English- or Spanish-speaking countries.',
      },
      {
        q: 'Are sessions online or in person?',
        a: 'Sessions are primarily online so we can work together wherever you are. We practice real on-camera scenarios, which is exactly where many high-stakes conversations now happen.',
      },
      {
        q: 'How much does coaching cost?',
        a: 'Pricing is being finalized. The best next step is a free call so I can recommend the right program and share current pricing directly.',
      },
    ],
  },
  companies: {
    title: "I've trained at",
  },
  footer: {
    promise:
      'Premium, warm, credibility-first communication coaching for native and non-native English speakers — on stage, on camera, and in interviews.',
    navTitle: 'Explore',
    contactTitle: 'Contact',
    email: 'ruthe@confidentcommunicatorclub.com',
    languageNote: 'Available in English · Disponible en Español',
    followTitle: 'Follow Ruth',
    instagram: 'Ruth on Instagram',
    linkedin: 'Ruth on LinkedIn',
    rights: '© 2026 Confident Communicator Club. All rights reserved.',
    builtNote: 'Coaching by Ruth Enid Gonzalez.',
    logoAlt: 'Confident Communicator Club',
  },
};

export default en;
export type Dictionary = typeof en;

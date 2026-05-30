export type Locale = "en" | "es";

export const locales: Record<Locale, Record<string, any>> = {
  en: {
    nav: {
      link_features: "Features",
      link_how_it_works: "How It Works",
      join_waitlist: "Join the Waitlist",
    },
    hero: {
      label: "Digital Wedding Invitations",
      headline_line1: "Your love story,",
      headline_line2: "beautifully told.",
      subheadline: "Beautiful digital invitations with RSVP tracking. Free to start.",
      form_name_placeholder: "Your name",
      form_email_placeholder: "your@email.com",
      form_submit: "Get Started",
      form_privacy: "No spam. Unsubscribe anytime.",
      trust_1: "Free to start",
      trust_2: "No credit card",
      trust_3: "2 minutes to set up",
    },
    features: {
      section_title: "Why Forever After",
      item_1: {
        title: "Easy to Use",
        body: "Create and share memories in seconds. No technical knowledge required.",
      },
      item_2: {
        title: "Bank-Level Security",
        body: "Your memories are encrypted and protected with industry-leading security.",
      },
      item_3: {
        title: "Print & Preserve",
        body: "Turn digital memories into beautiful printed books that last generations.",
      },
    },
    how_it_works: {
      section_title: "How It Works",
      step_1: {
        number: "01",
        title: "Create",
        body: "Upload photos, videos, and memories with stories and context.",
      },
      step_2: {
        number: "02",
        title: "Share",
        body: "Invite family and friends to contribute and collaborate.",
      },
      step_3: {
        number: "03",
        title: "Preserve",
        body: "Print, export, or keep safely in the cloud forever.",
      },
    },
    trust: {
      reliability: { label: "Trusted by thousands" },
      security: { label: "Bank-level security" },
      privacy: { label: "Your data is private" },
      global: { label: "Available worldwide" },
    },
    waitlist: {
      heading: "Join us on this journey",
      subheading: "Be among the first to experience a new way to preserve memories.",
      success_message: "Thank you! Check your email soon.",
      privacy_copy: "We respect your privacy. No spam, ever.",
    },
    footer: {
      tagline: "Memories last forever",
      copyright: "© 2026 Forever After. All rights reserved.",
    },
  },
  es: {
    nav: {
      link_features: "Características",
      link_how_it_works: "Cómo Funciona",
      join_waitlist: "Únete a la Lista de Espera",
    },
    hero: {
      label: "Invitaciones Digitales para Bodas",
      headline_line1: "Tu historia de amor,",
      headline_line2: "contada hermosamente.",
      subheadline: "Hermosas invitaciones digitales con seguimiento de RSVP. Gratis para comenzar.",
      form_name_placeholder: "Tu nombre",
      form_email_placeholder: "tu@email.com",
      form_submit: "Comenzar",
      form_privacy: "Sin spam. Cancela en cualquier momento.",
      trust_1: "Gratis para comenzar",
      trust_2: "Sin tarjeta de crédito",
      trust_3: "2 minutos para configurar",
    },
    features: {
      section_title: "Por Qué Forever After",
      item_1: {
        title: "Fácil de Usar",
        body: "Crea y comparte recuerdos en segundos. No se requiere conocimiento técnico.",
      },
      item_2: {
        title: "Seguridad de Nivel Bancario",
        body: "Tus recuerdos están encriptados y protegidos con seguridad de clase mundial.",
      },
      item_3: {
        title: "Imprime y Preserva",
        body: "Convierte recuerdos digitales en hermosos libros impresos que duran generaciones.",
      },
    },
    how_it_works: {
      section_title: "Cómo Funciona",
      step_1: {
        number: "01",
        title: "Crear",
        body: "Sube fotos, videos y recuerdos con historias y contexto.",
      },
      step_2: {
        number: "02",
        title: "Compartir",
        body: "Invita a familiares y amigos a contribuir y colaborar.",
      },
      step_3: {
        number: "03",
        title: "Preservar",
        body: "Imprime, exporta o mantén a salvo en la nube para siempre.",
      },
    },
    trust: {
      reliability: { label: "Confiado por miles" },
      security: { label: "Seguridad de nivel bancario" },
      privacy: { label: "Tus datos son privados" },
      global: { label: "Disponible en todo el mundo" },
    },
    waitlist: {
      heading: "Únete a nosotros en este viaje",
      subheading: "Sé de los primeros en experimentar una nueva forma de preservar recuerdos.",
      success_message: "¡Gracias! Revisa tu correo pronto.",
      privacy_copy: "Respetamos tu privacidad. Sin spam, nunca.",
    },
    footer: {
      tagline: "Los recuerdos duran para siempre",
      copyright: "© 2026 Forever After. Todos los derechos reservados.",
    },
  },
};

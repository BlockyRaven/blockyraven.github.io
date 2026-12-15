export type Lang = 'en' | 'es';
export const langs: Lang[] = ['en', 'es'];

/** Path inside the site for a language, respecting the GitHub Pages base. */
export function href(lang: Lang, path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  const prefix = lang === 'en' ? '' : `/${lang}`;
  return `${base}${prefix}/${clean}`;
}

export const t = {
  en: {
    metaTitle: 'BlockyRaven — cozy indie games and voxel models by one dev',
    metaDescription:
      'BlockyRaven is a one-person studio. I make Clawpon, a cozy claw-machine game for Android, and animated Blockbench models for Minecraft servers.',
    skip: 'Skip to content',
    nav: { games: 'Games', assets: 'Models', about: 'About', support: 'Support' },
    navCta: 'See Clawpon',
    navCtaLive: 'Get it on Google Play',
    langLabel: 'Language',
    hero: {
      line1: 'Cozy indie games,',
      line2: 'made by one dev.',
      body: 'I’m BlockyRaven: one developer making Clawpon, a claw-machine game for Android, and animated voxel models for Minecraft servers.',
      primary: 'See Clawpon',
      secondary: 'Contact me',
      note: ['one dev,', 'lots of blocks'],
    },
    marquee: ['Clawpon', 'Cozy games', 'Voxel models', 'Made by one dev'],
    clawpon: {
      tagline: 'Five claw machines, one prize album.',
      body: 'Steer the claw through Tokyo Neon, Pastel Sweets, Coral Reef, Fortune Mine and Dragon Nest. Every prize you win goes into your album, and your coins open gachapon capsules with new claw skins.',
      soon: 'Coming soon on Google Play',
      live: 'Get it on Google Play',
      facts: ['Free', 'No ads', 'Plays offline', 'EN / ES'],
      shotAlt: 'Clawpon gameplay: the Tokyo Neon claw machine full of prizes',
    },
    assets: {
      title: 'Minecraft models',
      lead: 'My first pack, Wind-Up Winter: 10 animated Blockbench models, from hats and pets to a boss with a full MythicMobs fight. Ready for ItemsAdder, Oraxen and ModelEngine.',
      cards: [
        { name: 'Headwear', item: 'Snow Globe Helmet', img: 'snow_globe_helmet' },
        { name: 'Pets', item: 'Gift Mimic', img: 'gift_mimic' },
        { name: 'Boss', item: 'The Unwound', img: 'the_unwound' },
      ],
      view: 'See on itch.io',
      sample: 'Get the free sample',
    },
    about: {
      title: ['A studio of', 'one person'],
      body: 'I come up with the ideas, design the games and direct the art. AI tools help me move faster, and nothing ships until I’ve played it, fixed it and liked it.',
      split: [
        ['My part', 'Ideas, game design, art direction, playtesting and every final call.'],
        ['Where AI helps', 'Code, and first drafts of models and art that I then rework.'],
      ],
    },
    support: {
      title: ['Support', 'Legal'],
      cards: {
        privacy: ['Privacy Policy', 'What Clawpon stores, and what it doesn’t.'],
        terms: ['Terms of Service', 'The rules for playing.'],
        delete: ['Delete my data', 'Erase your progress or emails.'],
        contact: ['Contact & Support', 'Report a bug or ask a question.'],
      },
    },
    footer: { rights: 'BlockyRaven', privacy: 'Privacy', terms: 'Terms', support: 'Support', email: 'Email me' },
    legal: { updated: 'Last updated', back: 'Back to home' },
  },
  es: {
    metaTitle: 'BlockyRaven — juegos indie cozy y modelos voxel de un solo dev',
    metaDescription:
      'BlockyRaven es un estudio de una sola persona. Hago Clawpon, un juego cozy de máquinas de garra para Android, y modelos animados de Blockbench para servidores de Minecraft.',
    skip: 'Ir al contenido',
    nav: { games: 'Juegos', assets: 'Modelos', about: 'Estudio', support: 'Soporte' },
    navCta: 'Ver Clawpon',
    navCtaLive: 'Disponible en Google Play',
    langLabel: 'Idioma',
    hero: {
      line1: 'Juegos indie cozy,',
      line2: 'de un solo dev.',
      body: 'Soy BlockyRaven: un solo desarrollador detrás de Clawpon, un juego de máquinas de garra para Android, y de modelos voxel animados para servidores de Minecraft.',
      primary: 'Ver Clawpon',
      secondary: 'Escríbeme',
      note: ['un dev,', 'muchos bloques'],
    },
    marquee: ['Clawpon', 'Juegos cozy', 'Modelos voxel', 'Hecho por un solo dev'],
    clawpon: {
      tagline: 'Cinco máquinas de garra, un álbum de premios.',
      body: 'Mueve la garra en Tokyo Neón, Dulcería Pastel, Arrecife Coral, Mina de la Fortuna y Nido de Dragones. Cada premio que ganas va a tu álbum, y con tus monedas abres cápsulas del gachapón con garras nuevas.',
      soon: 'Muy pronto en Google Play',
      live: 'Disponible en Google Play',
      facts: ['Gratis', 'Sin anuncios', 'Sin conexión', 'EN / ES'],
      shotAlt: 'Clawpon en juego: la máquina de garra Tokyo Neón llena de premios',
    },
    assets: {
      title: 'Modelos para Minecraft',
      lead: 'Mi primer pack, Wind-Up Winter: 10 modelos animados de Blockbench, desde sombreros y mascotas hasta un jefe con su pelea completa en MythicMobs. Listos para ItemsAdder, Oraxen y ModelEngine.',
      cards: [
        { name: 'Sombreros', item: 'Snow Globe Helmet', img: 'snow_globe_helmet' },
        { name: 'Mascotas', item: 'Gift Mimic', img: 'gift_mimic' },
        { name: 'Jefe', item: 'The Unwound', img: 'the_unwound' },
      ],
      view: 'Ver en itch.io',
      sample: 'Descarga la muestra gratis',
    },
    about: {
      title: ['Un estudio', 'de una persona'],
      body: 'Yo pongo las ideas, diseño los juegos y dirijo el arte. Las herramientas de IA me ayudan a avanzar más rápido, y nada sale hasta que lo jugué, lo corregí y me gustó.',
      split: [
        ['Lo que hago yo', 'Ideas, diseño de juego, dirección de arte, pruebas y cada decisión final.'],
        ['Donde ayuda la IA', 'Código y primeros borradores de modelos y arte, que después rehago.'],
      ],
    },
    support: {
      title: ['Soporte', 'Legal'],
      cards: {
        privacy: ['Política de privacidad', 'Qué guarda Clawpon y qué no.'],
        terms: ['Términos del servicio', 'Las reglas para jugar.'],
        delete: ['Borrar mis datos', 'Borra tu progreso o tus correos.'],
        contact: ['Contacto y soporte', 'Reporta un error o haz una pregunta.'],
      },
    },
    footer: { rights: 'BlockyRaven', privacy: 'Privacidad', terms: 'Términos', support: 'Soporte', email: 'Escríbeme' },
    legal: { updated: 'Última actualización', back: 'Volver al inicio' },
  },
} as const;

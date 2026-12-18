/*
 * Every UI image slot in one place.
 *
 * To add a photo: put the files in public/images/ named after the slot
 * (e.g. how-1.avif, how-1.webp, how-1@800.webp ...), set ready: true, and
 * add a credit line to public/images/CREDITS.md. Until then the slot shows a
 * labelled placeholder saying where its image goes.
 */
export const imageSlots = {
  // Hero (marketing, dark). Optional: currently drawn with canvas + CSS.
  'hero-aurora': {
    size: '2400×1600',
    ratio: '3 / 2',
    where: 'Home › Hero background',
    brief: 'Glowing light arc over a planet’s edge, cyan to white, on midnight navy',
    ready: false,
  },
  // How it works collage (2×2)
  'how-1': {
    size: '1200×1200',
    ratio: '1 / 1',
    where: 'Home › How it works › collage 1 of 4',
    brief: 'Person working on a laptop, bright saturated colour',
    ready: false,
  },
  'how-2': {
    size: '1200×1200',
    ratio: '1 / 1',
    where: 'Home › How it works › collage 2 of 4',
    brief: 'Abstract light and space',
    ready: false,
  },
  'how-3': {
    size: '1200×1200',
    ratio: '1 / 1',
    where: 'Home › How it works › collage 3 of 4',
    brief: 'Colourful objects on a desk',
    ready: false,
  },
  'how-4': {
    size: '1200×1200',
    ratio: '1 / 1',
    where: 'Home › How it works › collage 4 of 4',
    brief: 'Small team reviewing a screen together',
    ready: false,
  },
  // Feature cards (case-study style)
  'feature-approval': {
    size: '1600×1200',
    ratio: '4 / 3',
    where: 'Home › Features › Approval lane',
    brief: 'Hand holding a phone, about to tap; warm saturated light',
    ready: false,
  },
  'feature-merchants': {
    size: '1600×1200',
    ratio: '4 / 3',
    where: 'Home › Features › Merchant lanes',
    brief: 'Colourful lanes or paths, abstract',
    ready: false,
  },
  'feature-crews': {
    size: '1600×1200',
    ratio: '4 / 3',
    where: 'Home › Features › Crew budgets',
    brief: 'Group of people collaborating at laptops',
    ready: false,
  },
  'feature-retries': {
    size: '1600×1200',
    ratio: '4 / 3',
    where: 'Home › Features › Safe retries',
    brief: 'Calm repeating pattern / loop, vivid colour',
    ready: false,
  },
  'feature-audit': {
    size: '1600×1200',
    ratio: '4 / 3',
    where: 'Home › Features › Audit and alerts',
    brief: 'Person reading data on a screen, dramatic light',
    ready: false,
  },
  'feature-everywhere': {
    size: '1600×1200',
    ratio: '4 / 3',
    where: 'Home › Features › Works everywhere',
    brief: 'Several devices on a bright surface',
    ready: false,
  },
  // Avatars (hero social proof). Use generated or licensed faces, region-neutral.
  'avatar-1': {
    size: '96×96',
    ratio: '1 / 1',
    where: 'Home › Hero › avatar 1',
    brief: 'Portrait',
    ready: false,
  },
  'avatar-2': {
    size: '96×96',
    ratio: '1 / 1',
    where: 'Home › Hero › avatar 2',
    brief: 'Portrait',
    ready: false,
  },
  'avatar-3': {
    size: '96×96',
    ratio: '1 / 1',
    where: 'Home › Hero › avatar 3',
    brief: 'Portrait',
    ready: false,
  },
  'avatar-4': {
    size: '96×96',
    ratio: '1 / 1',
    where: 'Home › Hero › avatar 4',
    brief: 'Portrait',
    ready: false,
  },
  // Dashboard
  'connect-aurora': {
    size: '2400×1600',
    ratio: '3 / 2',
    where: 'Dashboard › Connect background',
    brief: 'Same aurora/arc as the hero, darker crop',
    ready: false,
  },
};

export const slotPath = (slot, ext = 'webp') => `/images/${slot}.${ext}`;

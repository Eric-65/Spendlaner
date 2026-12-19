/*
 * Every UI image slot in one place.
 *
 * To add a photo: export public/images/<slot>-<width>.{avif,webp} for each
 * width in `widths`, set ready: true, and add a credit line to
 * public/images/CREDITS.md. Until then the slot shows a labelled placeholder
 * saying where its image goes.
 */
export const imageSlots = {
  // Hero (marketing, dark). Optional: currently drawn with canvas + CSS.
  'hero-aurora': {
    size: '2576×1288',
    ratio: '2 / 1',
    where: 'Home › Hero background',
    brief: 'Sunrise over a planet’s edge with a blue rim, on a starfield',
    widths: [768, 1280, 1920, 2576],
    ready: true,
  },
  // How it works collage (2×2)
  'how-1': {
    size: '1200×1200',
    ratio: '1 / 1',
    where: 'Home › How it works › collage 1 of 4',
    brief: 'Smiling woman in a red beanie in front of a colourful pop-art wall',
    widths: [600, 1200],
    ready: true,
  },
  'how-2': {
    size: '1200×1200',
    ratio: '1 / 1',
    where: 'Home › How it works › collage 2 of 4',
    brief: 'Open laptop glowing with vivid colour',
    widths: [600, 1200],
    ready: true,
  },
  'how-3': {
    size: '1200×1200',
    ratio: '1 / 1',
    where: 'Home › How it works › collage 3 of 4',
    brief: 'Hand tapping a phone, dark background, red sleeve',
    widths: [600, 1200],
    ready: true,
  },
  'how-4': {
    size: '1200×1200',
    ratio: '1 / 1',
    where: 'Home › How it works › collage 4 of 4',
    brief: 'Three people at a sunny table with a laptop and notebooks',
    widths: [600, 1200],
    ready: true,
  },
  // Feature cards (case-study style)
  'feature-approval': {
    size: '1600×1200',
    ratio: '4 / 3',
    where: 'Home › Features › Approval lane',
    brief: 'Hand holding a phone, thumb on the home button',
    widths: [800, 1600],
    ready: true,
  },
  'feature-merchants': {
    size: '800×600',
    ratio: '4 / 3',
    where: 'Home › Features › Merchant lanes',
    brief: 'Light trails on roads at night',
    widths: [800],
    ready: true,
  },
  'feature-crews': {
    size: '1600×1200',
    ratio: '4 / 3',
    where: 'Home › Features › Crew budgets',
    brief: 'Team around a table with notebooks and sticky notes, from above',
    widths: [800, 1600],
    ready: true,
  },
  'feature-retries': {
    size: '1600×1200',
    ratio: '4 / 3',
    where: 'Home › Features › Safe retries',
    brief: 'Woman with a guitar walking into a spiralling metal tunnel of light',
    widths: [800, 1600],
    ready: true,
  },
  'feature-audit': {
    size: '1600×1200',
    ratio: '4 / 3',
    where: 'Home › Features › Audit and alerts',
    brief: 'Tablet showing charts on a desk beside a coffee cup',
    widths: [800, 1600],
    ready: true,
  },
  'feature-everywhere': {
    size: '1600×1200',
    ratio: '4 / 3',
    where: 'Home › Features › Works everywhere',
    brief: 'Laptop, phone and tablet on a wooden desk',
    widths: [800, 1600],
    ready: true,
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
    size: '2268×1631',
    ratio: '2268 / 1631',
    where: 'Dashboard › Connect background',
    brief: 'Galaxy over a planet’s horizon with a glow at the edge',
    widths: [768, 1280, 1920, 2268],
    ready: true,
  },
};

export const slotPath = (slot, ext = 'webp', width) =>
  width ? `/images/${slot}-${width}.${ext}` : `/images/${slot}.${ext}`;

/** srcset string for a ready slot, e.g. "/images/x-768.avif 768w, ...". */
export const slotSrcSet = (slot, ext) =>
  (imageSlots[slot]?.widths ?? []).map((w) => `${slotPath(slot, ext, w)} ${w}w`).join(', ');

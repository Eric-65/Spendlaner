# UI image slots

Every image the UI uses, and where it goes. Empty slots show a labelled placeholder in the app.

To fill a slot: export `<slot>-<width>.avif` and `<slot>-<width>.webp` here for each width listed for it in `src/lib/imageSlots.js` (add a `widths` array if it has none), set `ready: true`, and credit the image in `CREDITS.md`.

| Slot                 | Status | Where it appears                     | Size      | What it shows                                                       |
| -------------------- | ------ | ------------------------------------ | --------- | ------------------------------------------------------------------- |
| `hero-aurora`        | done   | Home › Hero background               | 2576×1288 | Sunrise over a planet’s edge with a blue rim, on a starfield        |
| `how-1`              | done   | Home › How it works › collage 1 of 4 | 1200×1200 | Smiling woman in a red beanie in front of a colourful pop-art wall  |
| `how-2`              | done   | Home › How it works › collage 2 of 4 | 1200×1200 | Open laptop glowing with vivid colour                               |
| `how-3`              | done   | Home › How it works › collage 3 of 4 | 1200×1200 | Hand tapping a phone, dark background, red sleeve                   |
| `how-4`              | done   | Home › How it works › collage 4 of 4 | 1200×1200 | Three people at a sunny table with a laptop and notebooks           |
| `feature-approval`   | done   | Home › Features › Approval lane      | 1600×1200 | Hand holding a phone, thumb on the home button                      |
| `feature-merchants`  | done   | Home › Features › Merchant lanes     | 800×600   | Light trails on roads at night                                      |
| `feature-crews`      | done   | Home › Features › Crew budgets       | 1600×1200 | Team around a table with notebooks and sticky notes, from above     |
| `feature-retries`    | done   | Home › Features › Safe retries       | 1600×1200 | Woman with a guitar walking into a spiralling metal tunnel of light |
| `feature-audit`      | done   | Home › Features › Audit and alerts   | 1600×1200 | Tablet showing charts on a desk beside a coffee cup                 |
| `feature-everywhere` | done   | Home › Features › Works everywhere   | 1600×1200 | Laptop, phone and tablet on a wooden desk                           |
| `avatar-1`           | empty  | Home › Hero › avatar 1               | 96×96     | Portrait                                                            |
| `avatar-2`           | empty  | Home › Hero › avatar 2               | 96×96     | Portrait                                                            |
| `avatar-3`           | empty  | Home › Hero › avatar 3               | 96×96     | Portrait                                                            |
| `avatar-4`           | empty  | Home › Hero › avatar 4               | 96×96     | Portrait                                                            |
| `connect-aurora`     | done   | Dashboard › Connect background       | 2268×1631 | Galaxy over a planet’s horizon with a glow at the edge              |

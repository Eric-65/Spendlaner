# UI image slots

Every image the UI uses, and where it goes. Empty slots show a labelled placeholder in the app.

To fill a slot: add `<slot>.avif` and `<slot>.webp` here, set `ready: true` for it in `src/lib/imageSlots.js`, and credit the image in `CREDITS.md`.

| Slot                 | Where it appears                     | Size      | What it should show                                                     |
| -------------------- | ------------------------------------ | --------- | ----------------------------------------------------------------------- |
| `hero-aurora`        | Home › Hero background               | 2400×1600 | Glowing light arc over a planet’s edge, cyan to white, on midnight navy |
| `how-1`              | Home › How it works › collage 1 of 4 | 1200×1200 | Person working on a laptop, bright saturated colour                     |
| `how-2`              | Home › How it works › collage 2 of 4 | 1200×1200 | Abstract light and space                                                |
| `how-3`              | Home › How it works › collage 3 of 4 | 1200×1200 | Colourful objects on a desk                                             |
| `how-4`              | Home › How it works › collage 4 of 4 | 1200×1200 | Small team reviewing a screen together                                  |
| `feature-approval`   | Home › Features › Approval lane      | 1600×1200 | Hand holding a phone, about to tap; warm saturated light                |
| `feature-merchants`  | Home › Features › Merchant lanes     | 1600×1200 | Colourful lanes or paths, abstract                                      |
| `feature-crews`      | Home › Features › Crew budgets       | 1600×1200 | Group of people collaborating at laptops                                |
| `feature-retries`    | Home › Features › Safe retries       | 1600×1200 | Calm repeating pattern / loop, vivid colour                             |
| `feature-audit`      | Home › Features › Audit and alerts   | 1600×1200 | Person reading data on a screen, dramatic light                         |
| `feature-everywhere` | Home › Features › Works everywhere   | 1600×1200 | Several devices on a bright surface                                     |
| `avatar-1`           | Home › Hero › avatar 1               | 96×96     | Portrait                                                                |
| `avatar-2`           | Home › Hero › avatar 2               | 96×96     | Portrait                                                                |
| `avatar-3`           | Home › Hero › avatar 3               | 96×96     | Portrait                                                                |
| `avatar-4`           | Home › Hero › avatar 4               | 96×96     | Portrait                                                                |
| `connect-aurora`     | Dashboard › Connect background       | 2400×1600 | Same aurora/arc as the hero, darker crop                                |

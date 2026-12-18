# UI image slots

Every image the UI uses, and where it goes. Empty slots show a labelled placeholder in the app.

To fill a slot: export `<slot>-<width>.avif` and `<slot>-<width>.webp` here for each width listed for it in `src/lib/imageSlots.js` (add a `widths` array if it has none), set `ready: true`, and credit the image in `CREDITS.md`.

| Slot                 | Status | Where it appears                     | Size      | What it shows                                                |
| -------------------- | ------ | ------------------------------------ | --------- | ------------------------------------------------------------ |
| `hero-aurora`        | done   | Home › Hero background               | 2576×1288 | Sunrise over a planet’s edge with a blue rim, on a starfield |
| `how-1`              | empty  | Home › How it works › collage 1 of 4 | 1200×1200 | Person working on a laptop, bright saturated colour          |
| `how-2`              | empty  | Home › How it works › collage 2 of 4 | 1200×1200 | Abstract light and space                                     |
| `how-3`              | empty  | Home › How it works › collage 3 of 4 | 1200×1200 | Colourful objects on a desk                                  |
| `how-4`              | empty  | Home › How it works › collage 4 of 4 | 1200×1200 | Small team reviewing a screen together                       |
| `feature-approval`   | empty  | Home › Features › Approval lane      | 1600×1200 | Hand holding a phone, about to tap; warm saturated light     |
| `feature-merchants`  | empty  | Home › Features › Merchant lanes     | 1600×1200 | Colourful lanes or paths, abstract                           |
| `feature-crews`      | empty  | Home › Features › Crew budgets       | 1600×1200 | Group of people collaborating at laptops                     |
| `feature-retries`    | empty  | Home › Features › Safe retries       | 1600×1200 | Calm repeating pattern / loop, vivid colour                  |
| `feature-audit`      | empty  | Home › Features › Audit and alerts   | 1600×1200 | Person reading data on a screen, dramatic light              |
| `feature-everywhere` | empty  | Home › Features › Works everywhere   | 1600×1200 | Several devices on a bright surface                          |
| `avatar-1`           | empty  | Home › Hero › avatar 1               | 96×96     | Portrait                                                     |
| `avatar-2`           | empty  | Home › Hero › avatar 2               | 96×96     | Portrait                                                     |
| `avatar-3`           | empty  | Home › Hero › avatar 3               | 96×96     | Portrait                                                     |
| `avatar-4`           | empty  | Home › Hero › avatar 4               | 96×96     | Portrait                                                     |
| `connect-aurora`     | done   | Dashboard › Connect background       | 2268×1631 | Galaxy over a planet’s horizon with a glow at the edge       |

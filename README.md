# Meal Plan

A small iOS home-screen web app (plain HTML/CSS/JS, no build step) with a weekly dinner rotation,
a shopping list ordered along your store route, and offline support.

In **Lijst**, tap **Foto ↗** to view the exact pack on the retailer's website. On iPhone and iPad,
**AH-app ↗** asks the installed Albert Heijn app to open the same product ID. Use the web link
if the phone does not open the app. Tap the product row to check it off.

## Files

| Path | Purpose |
|---|---|
| `data/products.json` | Product database: Dutch/English name, pack size, prices, AH URL, nutrition per 100 g, micronutrients |
| `data/meals.json` | Breakfast, morning snack, lunch, afternoon snack, rotating dinner and dessert with amounts and prep notes |
| `data/aisles.json` | Default store route (aisle order) |
| `js/calc.js`, `js/prompt.js` | Pure logic, covered by `test/tests.mjs` |
| `js/views/*.js` | The three screens: Lijst, Vandaag, Instellingen |
| `sw.js` | Service worker: precaches a single matching version of the app and data |

## Run locally

```
python -m http.server 8080
```
Open <http://localhost:8080/>. Shopping/route tests: `node test/tests.mjs`, or open <http://localhost:8080/test/test.html>.
Nutrition-report regression tests: `node --test test/nutrition.mjs`.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this folder to its default branch.
2. Repository → Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Open `https://<user>.github.io/<repo>/` in Safari on the iPhone → Share → "Zet op beginscherm".

All paths are relative, so the app works at any sub-path.

## Tools (research and checks, not part of the app)

| Command | Purpose |
|---|---|
| `node tools/analyse.mjs` | Scheduled day totals, averages before and after fresh-pack remainders, approximate micronutrients, packs and cost. Exits 1 on macro-band or fresh-remainder failure. |
| `node tools/analyse.mjs --json` | Structured report including the schedule and missing nutrient data. `--days N` accepts 1–31. `--start-day N` is 1 for Monday through 7 for Sunday. Defaults to seven days from Monday. Invalid arguments exit 2. |
| `node tools/ah.mjs search <query>` / `detail <id>` | Albert Heijn mobile API: prices, pack sizes, label nutrition. |
| `node tools/usda.mjs search <query>` / `food <id>` | USDA FoodData Central (demo key, low rate limit). |

The current portions and cooking instructions are in [docs/meal-plan.md](docs/meal-plan.md).
The [September nutrition audit](docs/nutrition-audit-2026-09-20.md) describes the previous menu and label checks for ingredients carried over.
Project orientation and current decisions are in [docs/codex-notes.md](docs/codex-notes.md).

## Editing data

- Edit the JSON in `data/`. Every product needs `nutrition` with the eight keys
  `kcal, protein, carbs, sugars, fat, satFat, fibre, salt` (per 100 g / 100 ml). `micros` is a free-form
  object with keys like `iron_mg`, `vitB12_ug` on the same per-100 g/ml basis; it may be `{}`.
  Omit unknown micronutrients rather than assigning zero. Sodium is derived from label salt by the report;
  do not maintain a separate generic-food sodium value. Oils use converted per-100 g values and are weighed.
- Ingredient `amount` is in the product's `unit` (`g`, `ml` or `st`), per serving.
- `diner.rotation` lists seven keys from Monday through Sunday. Each key points to one recipe in
  `diner.recipes`. Vandaag defaults to the device's weekday. The shopping list starts at **Startdag**
  and counts the selected number of consecutive days, wrapping to Monday after Sunday.
- Keep each meal's `ingredients` array in cooking order: first use in preparation/cooking, with finishing
  ingredients last. A general gather/chop-everything step does not determine order. List an ingredient used
  more than once at its first use, with its total amount. Vandaag preserves this order; shopping uses aisle order.
- Optional `measure: { "label": "el", "per": 15 }` lets ingredient amounts be given in a kitchen measure (teen, tl,
  el, wafels, plakje, snuf) while the pack stays in g/ml; `per` is how many pack units one measure is. The app shows
  the measure in Vandaag and converts to packs for the list.
- Optional `packLabel` shows labels such as `blik (105 g)` while pack arithmetic uses the stored size and unit.
- Extra data-only fields the app ignores but `tools/analyse.mjs` uses: `fresh: true` marks a product that must be
  used up within the shopping period (≤ 30 g/ml per product remainder goes into a final portion), and
  `gramsPerUnit` gives the edible grams of one piece for `unit: "st"` products so per-100 g nutrition can be applied.
- The remainder policy is checked for seven days and contributes to the report's average intake. It does not
  establish storage safety or exact edible yield after trimming. The app still shows standard meal portions.
- The app validates on load and shows the offending id if something is wrong.
- **After any change to app files or data, bump `CACHE` in `sw.js`** (e.g. `mealplan-v2`) so phones
  pick up the new version. The app's Settings screen also has "Controleer op update".

## In-app route changes

Aisles can be reordered, renamed, added and deleted on the phone, and products can be moved between
aisles. These live only on the device. Settings → "Kopieer prompt voor Claude" produces a text describing
the changes; paste it into a Claude session to update the repo JSON, then tap
"Wis lokale route-wijzigingen" so the device follows the repo again.

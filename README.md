# Meal Plan

A small iOS home-screen web app (plain HTML/CSS/JS, no build step) with a fixed daily
meal plan, a generated shopping list ordered along your store route, and offline support.

## Files

| Path | Purpose |
|---|---|
| `data/products.json` | Product database: Dutch/English name, pack size, prices, AH URL, nutrition per 100 g, micronutrients |
| `data/meals.json` | The five daily slots (`ontbijt`, `lunch`, `diner`, `snack1`, `snack2`) with ingredient amounts per serving and prep notes |
| `data/aisles.json` | Default store route (aisle order) |
| `js/calc.js`, `js/prompt.js` | Pure logic, covered by `test/tests.mjs` |
| `js/views/*.js` | The three screens: Lijst, Vandaag, Instellingen |
| `sw.js` | Service worker: precache + stale-while-revalidate |

## Run locally

```
python -m http.server 8080
```
Open <http://localhost:8080/>. Tests: `node test/tests.mjs`, or open <http://localhost:8080/test/test.html>.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this folder to its default branch.
2. Repository → Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Open `https://<user>.github.io/<repo>/` in Safari on the iPhone → Share → "Zet op beginscherm".

All paths are relative, so the app works at any sub-path.

## Tools (research and checks, not part of the app)

| Command | Purpose |
|---|---|
| `node tools/analyse.mjs` | Macros per meal and per day against the bands, micronutrients vs reference values, packs, cost and zero-waste ledger. Exits 1 on any FAIL. |
| `node tools/ah.mjs search <query>` / `detail <id>` | Albert Heijn mobile API: prices, pack sizes, label nutrition. |
| `node tools/usda.mjs search <query>` / `food <id>` | USDA FoodData Central (demo key, low rate limit). |

The written plan with sources, cost and micronutrient suggestions is in `docs/meal-plan.md`.

## Editing data

- Edit the JSON in `data/`. Every product needs `nutrition` with the eight keys
  `kcal, protein, carbs, sugars, fat, satFat, fibre, salt` (per 100 g / 100 ml). `micros` is a free-form
  object with keys like `iron_mg`, `vitB12_ug` (per 100 g); it may be `{}`.
- Ingredient `amount` is in the product's `unit` (`g`, `ml` or `st`), per serving.
- Optional `measure: { "label": "el", "per": 15 }` lets ingredient amounts be given in a kitchen measure (teen, tl,
  el, wafels, plakje, snuf) while the pack stays in g/ml; `per` is how many pack units one measure is. The app shows
  the measure in Vandaag and converts to packs for the list.
- Extra data-only fields the app ignores but `tools/analyse.mjs` uses: `fresh: true` marks a product that must be
  used up within the shopping period (zero-waste check, ≤ 30 g/week remainder goes into the last portion), and
  `gramsPerUnit` gives the edible grams of one piece for `unit: "st"` products so per-100 g nutrition can be applied.
- The app validates on load and shows the offending id if something is wrong.
- **After any change to app files or data, bump `CACHE` in `sw.js`** (e.g. `mealplan-v2`) so phones
  pick up the new version. The app's Settings screen also has "Controleer op update".

## In-app route changes

Aisles can be reordered, renamed, added and deleted on the phone, and products can be moved between
aisles. These live only on the device. Settings → "Kopieer prompt voor Claude" produces a text describing
the changes; paste it into a Claude session to update the repo JSON, then tap
"Wis lokale route-wijzigingen" so the device follows the repo again.

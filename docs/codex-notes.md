# Codex project notes

Updated 6 December 2026. Version 0.5.0 replaces the September fixed menu with the weekly rotation in [meal-plan.md](meal-plan.md). The September audit remains historical context and a source for carried-over food records.

## Sources and precedence

- Read the current README, all application modules, stylesheet, manifest/service worker, meal and product data, tests, research/analysis tools, written meal plan, and recent Git history.
- Read Claude's `MEMORY.md`, `meal-plan-orientation.md`, and `meal-plan-next-steps.md` in `C:/Users/Roland/.claude/projects/C--Users-Roland-Desktop-Claude-Meal-Plan/memory/`.
- Claude records a rebuild from scratch on 8 September 2026. `_backup-2026-09-08/` contains the superseded single-file app and old brief. Do not carry its Week A/Week B design, timers, targets, or older food rules into this app.
- Use current code/data and freshly calculated results for implemented behavior. Claude's memories preserve the decisions, but some figures predate subsequent changes. The later redesign commit deliberately restored visual styling inspired by the earlier app; it did not restore the earlier feature set.

## Purpose and agreed plan

- Small Dutch-language phone web app, intended to be installed on the iPhone home screen and usable offline after initial loading/caching.
- The plan is described in Claude's notes as Peter's: male, 27, 81 kg at the time, training and cutting. Do not assume those historical details identify the current user or remain current.
- Six eating occasions: oats, midmorning banana, potato/broccoli/lentil lunch, wholemeal bread with cottage cheese, dinner and skyr dessert. Dinner uses chicken Mon/Thu, tofu Tue/Wed/Fri/Sat, and a whole tin of salmon Sun. The start of the shopping window is selectable and defaults to the current local weekday.
- Recorded priorities: enjoyable food, simple fresh cooking, few dishes, potatoes preferred over rice, no spinach, and avoiding fresh-food waste. Frozen/pantry products can carry over. Available equipment includes an air fryer, microwave/oven and gas hob. MyProtein Impact Whey vanilla was already owned.
- Current cooking approach: one microwave bowl at lunch and on salmon night. Chicken and tofu use one pan plus that bowl, with the frozen vegetables cooking in parallel. The 500 g organic tofu SKU replaces a discontinued pack with matching macros.
- User reported hunger after breakfast, excess fullness from lunch/snack and a huge dinner. Requested roughly 100 kcal/day less, more breakfast and less dinner; explicitly approved removing dinner potatoes and asked for stronger flavour plus a sceptical nutrition audit. Cronometer entries were not exact matches, so do not calibrate the database to their 2,187 kcal / 184 P / 189 C / 65 F report.
- In December the user reported a weight of about 80 kg and irregular adherence, wanted a little room for extras and meals around 10–20 minutes, and approved tinned oily fish. They explicitly asked to overwrite the active plan. The base daily average is 2,005 kcal and 144.4 g protein. Including small fresh-pack remainders gives 2,016 kcal, 145.6 g protein, 50.1 g fat and 49.6 g fibre. Calories are a plan estimate and do not establish an individual deficit.

## What the three screens do

### Lijst / Boodschappen

- Defaults to seven shopping days; minus/plus controls allow 1–31 days.
- Resolves each day in the selected window, sums its ingredients in package units and rounds up to whole packs. Each seven-day window uses 300 g diced chicken, 1,000 g tofu, one salmon tin, seven lentil tins and 15 bread slices.
- Groups products in store-route order: Groente & Fruit, Vlees, Zuivel, Houdbaar, Diepvries by default. Within an aisle, original product order is retained except that checked items move below unchecked items.
- Each product shows Dutch/English names, total amount needed, pack quantity and calculated price. Header/progress bar show checked-item progress; aisle subtotals and a grand total are displayed.
- Tapping an item toggles its checkbox. Free-text extras can be added, checked and removed; they appear under Overig and have no price. Products assigned to a missing aisle also fall into Overig.
- Nieuwe week asks for confirmation, then clears checkmarks and extras. It preserves the day count and route settings.
- No inventory or pantry-stock deduction exists. Checking an item does not subtract its price from the total. The list always calculates the full pack requirement from the stored plan, including ingredients already owned.

### Vandaag

- Defaults to the device's weekday. The menu picker previews other days and opens their dinner card. Ingredient arrays are kept in first-use order, with finishes last and repeated ingredients listed once. `perServing()` and Vandaag preserve that order.
- The initially expanded card follows local time. Date-change checks on resume and while open keep the weekday current.
- The shopping-day selector does not change meal portions. There is no food log, meal completion tracker, timer, macro dashboard or in-app recipe editor.

### Instellingen

- Reorder aisles using arrows, rename/add/delete aisles, and move products between them. Deleting an occupied aisle requires choosing another aisle; the final occupied aisle cannot be deleted.
- Route changes are saved on the device. A complete local aisle list takes precedence over the repository's default route.
- Kopieer prompt voor Claude describes the differences for a person to paste into an assistant session. There is no direct Claude integration, server synchronization or automatic repository write.
- After applying those changes to repository JSON, Wis lokale route-wijzigingen returns the device to the repository route. It does not reset shopping checkmarks/extras.
- Shows app version/data-load time and offers Controleer op update.

## Files and data flow

- Plain HTML/CSS/native JavaScript modules; no framework, package dependencies, build step or backend.
- `index.html` provides the header, view container and bottom tabs. `js/main.js` loads the data, connects navigation and renders the selected screen.
- `data/products.json`: stable product IDs, pack size/unit, optional pack label, stored price, aisle ID, URL, label nutrition and source notes. Superseded products stay available in the catalog to preserve local route settings.
- `data/meals.json`: six daily slots, with `diner.rotation` keys for Monday through Sunday pointing to `diner.recipes`. `mealsForDay()` is shared by the meal view, shopping arithmetic and the analysis tool.
- `data/aisles.json`: five default aisles in route order.
- `js/data.js` fetches all three files and validates IDs/references, nutrition fields, measures and meal shape before the app renders. It displays load/data errors.
- `js/calc.js`: pure shopping arithmetic, pack rounding, measure conversion, per-serving ingredient resolution, route handling and route-difference calculation. `js/prompt.js` formats route changes into copyable text.
- `js/state.js`: saves day count, start-day preference, checkmarks, extras, local route/product assignments and active tab under localStorage key `mealplan.v1`. State is per browser/device, with no account or cloud backup.
- `js/views/`: list, today and settings. `js/dom.js`: DOM construction and Dutch quantity/euro formatting.
- `css/app.css`: responsive mobile layout with light/dark themes, warm neutral colours, blue accents, blurred fixed/sticky bars, checkboxes and numbered recipe steps.
- `sw.js`: keeps the app and data together in a versioned offline cache. Current cache is `mealplan-v8`. Settings reports version `0.5.0`.
- `manifest.webmanifest` and `icons/` provide installation metadata/icons; `icons/make-icons.py` generates the two PNG icons.

## Quantity, nutrition and cost conventions

- Without `measure`, ingredient amounts use the product's pack unit (`g`, `ml`, `st`). With `measure: {label, per}`, the amount is a count of that kitchen measure; multiply by `per` to obtain pack units. For example 1 garlic clove = 5 g, 1 tablespoon soy sauce = 15 ml, 2 rice cakes = 18 g.
- Both oils are deliberately weighed in grams, with package sizes converted from bottle volume. Preserve this decision when changing recipes.
- Nutrition is stored per 100 g/100 ml. For products sold by piece, the analysis uses `gramsPerUnit` (pepper 150 g edible; banana 120 g edible).
- `fresh` and `gramsPerUnit` support the separate analysis tool; the app itself does not display nutrition or enforce the fresh-food rule.
- The seven-day plan accepts up to 30 g/ml of fresh remainder per product, to be added manually to the final portion; piece items require no remainder. The app does not calculate special day-seven portions. Other shopping horizons are selectable but are not guaranteed to satisfy this rule.
- `tools/analyse.mjs` shares shopping calculations; reports meal/standard-day totals and averages including accepted fresh remainders. `--json` exposes values and missing-product coverage; `--days` accepts 1–31. Exit 1 covers macro bands and fresh leftovers; exit 2 covers invalid arguments. Success does not certify nutritional completeness. Missing micros stay unknown; partial sums are qualified, sodium derives from label salt, EPA/DHA displays in mg. ALA reference uses July 2026 guidance (0.5% energy); selenium UL is 255 µg; total vitamin A RAE is not checked against a retinol-only UL.
- `tools/ah.mjs` and `tools/usda.mjs` are separate research helpers. The app does not run them or refresh prices/nutrition live. Most recorded AH sourcing is dated 8 September 2026; some figures are estimates/proxies.
- The analysis defaults to Monday. `--start-day 1..7` uses Monday through Sunday. `schedule` in JSON reports each day, `day` is the standard daily average over the selected period, and `average` includes eligible fresh remainders.
- Full seven-day pack purchase from zero stock is EUR 112.66 at stored prices, including historical whey pricing. This is a calculation from the product catalog, independent of actual local prices and stock at home.

## Historical notes and outstanding checks

- Historical baseline was 2,200.27 kcal from Git data. Same old portions with corrected labels give 2,189.17; the new recipe is 97.20 kcal lower. Prefer recalculation to Claude's older 2,204/2,199 kcal summaries.
- User confirmed physical whey label per 100 g: 379 kcal, protein 72 g, carbs 8.9 g, sugars 5.1 g, fat 5.9 g, saturates 3.6 g, salt 0.44 g. Calcium remains unknown; removed unsupported 400 mg/100 g. Fibre unlisted/modelled zero. Historical whey pack/price, banana price and edible pepper/banana/cake weights remain estimates.
- See [nutrition-audit-2026-09-20.md](nutrition-audit-2026-09-20.md) for 24-product review and primary sources. Most label macros match. Micronutrients remain generic/incomplete and not adjusted for cooking. Main follow-ups: vitamin D eligibility, iodine sources, omega-3 and calcium confirmation; no automatic supplements or dietary additions. Removed blanket deficiency/adequacy claims from the old plan.
- The September flavour method used drained edamame and separate browning. The December recipes keep ginger, garlic and chilli with soy sauce, lemon and off-heat sesame oil on chicken/tofu nights.
- User asked whether quark and skyr can be consolidated; comparison provided, but no dairy substitution selected/applied. Both work in these cold meals. Exact labels: quark 50 kcal/8.5 g protein/0 g fat per 100 g, EUR 1.69/kg; skyr 62 kcal/11 g protein/0.2 g fat, EUR 2.99/kg; both 4 g carbs and 139 mg calcium. Straight 140 g substitution changes the day by 16.8 kcal and 3.5 g protein. If consolidating later, use 142 g at each of the two meals: 1,988 g/week from two 1 kg tubs, 12 g remainder to finish. Keeping 140 g in both would leave 40 g for one product, exceeding the existing 30 g rule. All-quark at 142 g/meal: about 2,077 kcal/183 g protein standard day; all-skyr: about 2,111 kcal/190 g protein. Prices/labels rechecked 20 September 2026 on the existing AH product URLs. Prefer taste/cost over assuming skyr is inherently better.
- No remote is configured in this local Git repository. Branch is `main`; latest reviewed commit is `fb17c0b` (visual redesign). Claude recorded deployment as pending. No live deployment was verified in this review.

## Future work and verification

- Edit the repository JSON for recipe/product/default-route changes. Keep product and aisle references valid, and update the written plan when its figures change.
- Bump `CACHE` in `sw.js` after runtime app/data changes so installed phones refresh. Keep displayed app version intentional. This revision changes cached meal/product data.
- Serve locally with `python -m http.server 8080`; open `http://localhost:8080/`. GitHub Pages deployment instructions are in README.md.
- Verification commands: `node test/tests.mjs` (32 calculation and routing tests), `node --test test/nutrition.mjs` (8 report regressions), `node tools/analyse.mjs` and direct JSON validation. Run after changes rather than relying on this note.
- Tests cover calculations/reporting and prompt generation, not full browser interaction or iPhone offline/update behavior. Current nutrition sources were browsed; browser/device behavior and a live deployment were not verified.

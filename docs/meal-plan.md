# Meal plan v1 — 8 September 2026

Fixed daily plan for Peter (27, male, 81 kg, training several times a week, cutting). Same five meals every day.
All numbers below come from `data/products.json` and `data/meals.json` via `node tools/analyse.mjs`; sources and
cross-checks are in each product's `notes`.

## Targets and result

| | Target | Band | Plan |
|---|---|---|---|
| Energy | 2180 kcal | 2120–2240 | **2199 kcal** |
| Protein | 190 g (35%) | 180–200 | **185 g** (34%) |
| Fat | 61 g (25%) | 55–65 | **61 g** (25%) |
| Carbs | ~218 g (40%) | remainder | **204 g** (37%; fibre carries the other 4%) |
| Fibre | ≥ 30 g | | **40 g** |
| Salt | < 6 g | | 3.1 g from ingredients (soy sauce 1.4 g), before any table salt |

Energy computed two ways: sum of label kcal = 2199; protein×4 + fat×9 + carbs×4 + fibre×2 = 2185 (−0.6%).

## The day

| Meal | What | kcal | P | F | C | Fibre |
|---|---|---|---|---|---|---|
| Ontbijt | Overnight oats: 50 g havermout, 140 g magere kwark, 15 g whey, 100 g zomerfruit (diepvries) | 387 | 32 | 5 | 49 | 10 |
| Lunch | 170 g kipfilet, 200 g aardappel, 200 g broccoli (diepvries), 14 g olijfolie (weighed), 1 teen knoflook, 1 el citroensap, 1 tl paprikapoeder, 1 tl oregano | 573 | 53 | 17 | 44 | 11 |
| Diner | 220 g kipdijfilet, 225 g aardappel, 140 g ui (1 grote), 1 rode paprika, 75 g edamame (diepvries), 1 el sojasaus, 9 g sesamolie (weighed), 1 teen knoflook, 1 plakje gember, snuf chili | 839 | 60 | 33 | 65 | 16 |
| Snack hartig | 110 g hüttenkäse op 2 rijstwafels | 165 | 15 | 5 | 16 | 1 |
| Snack zoet | 140 g skyr, 10 g whey, 1 banaan | 236 | 25 | 1 | 30 | 2 |

Measures: el = eetlepel (15 ml), tl = theelepel (~2 g paprikapoeder / ~1 g oregano), teen = clove (~5 g),
plakje = a 5 g slice of ginger. Weighed on the scale: proteins, potatoes, onion, dairy, oats, whey **and both oils**.
Oil is 9 kcal per gram, so a heaped spoon instead of 14 g would add ~40 kcal a day unnoticed; 14 g ≈ 15 ml, 9 g ≈ 10 ml.

Dairy volume: 140 + 140 + 110 = 390 g/day in three sittings. Chicken: 390 g raw/day. Potatoes: 425 g raw/day.

## Weekly shopping (7 days)

Fresh items are bought in whole packs that the week consumes completely. Portions are round numbers; a pack
divided by 7 is not, so **the remainder (at most 30 g, a spoonful) goes into the last portion of the week.**
Frozen and pantry packs roll over.

| Product (AH) | Pack | Packs | Need | Remainder | € |
|---|---|---|---|---|---|
| Scharrel kipfilet 3 stuks | 600 g | 2 | 1190 g | 10 g | 16.58 |
| Scharrel kipdijfilet | 770 g | 2 | 1540 g | 0 | 17.70 |
| Iets kruimige aardappelen | 3 kg | 1 | 2975 g | 25 g | 3.85 |
| Gele uien | 1 kg | 1 | 980 g | 20 g | 1.09 |
| Paprika rood (los) | 1 st | 7 | 7 | 0 | 7.63 |
| Banaan (los) | 1 st | 7 | 7 | 0 | ~2.10 |
| De Zaanse Hoeve magere kwark | 1 kg | 1 | 980 g | 20 g | 1.69 |
| AH Skyr IJslandse stijl | 1 kg | 1 | 980 g | 20 g | 2.99 |
| Danone Hüttenkäse | 400 g | 2 | 770 g | 30 g | 7.58 |
| **Fresh subtotal** | | | | | **61.21** |
| Zomerfruit, broccoliroosjes, edamame (diepvries) | | | | roll over | 11.43 amortised |
| Rijstwafels, havermout, whey, oliën, sojasaus, citroensap, knoflook, gember, kruiden | | | | roll over | ~13.00 amortised |
| **Steady-state weekly cost** | | | | | **~€86 (€12.25/day)** |

First shop is ~€131 because every pantry and frozen pack is bought at once (whey alone is €30 and lasts 6 weeks).

Lemon: half a fresh lemon a day left half a lemon per week, so the plan uses bottled AH citroensap (250 ml, 1 el a
day, 16 days per bottle, keeps in the fridge). Garlic: 2 bulbs ≈ 16 cloves, 2 a day, so one net lasts 8 days and
the rest keeps for weeks.

Cheapest protein: kwark €0.20 per 10 g protein; kipfilet €0.55; kipdijfilet €0.61; hüttenkäse €0.79.

### Where the money goes and what could change it

- Red peppers loose at €1.09 are the priciest vegetable (€7.63/week). AH Paprika mix (3 for €1.99) is 40% cheaper
  but three-packs do not divide into 7 days. If a 6-pepper week is acceptable (one dinner without), that saves ~€3.65.
- Chicken breast in 800 g packs is €12.06/kg vs €13.82/kg for 600 g, but 800 g does not combine into a 7-day amount
  as a single product. Buying 800 g + 300 g (€14.14 for 1100 g, 157 g/day) is cheaper but the app models one pack size.

## Keeping fresh food fresh

Peter cooks daily. Raw chicken keeps 2–3 days in the fridge, so either shop twice (Mon: 1 pack of each, Thu: the
second pack) or cook two dinner portions ahead on day 3 and day 6. Kwark and skyr keep 7 days after opening;
hüttenkäse tubs are opened one at a time (each lasts 3.5 days). Potatoes and onions keep 2+ weeks in the dark.

## Micronutrients (per day, men 25–50 reference values, Gezondheidsraad 2018 / Voedingscentrum)

| Nutrient | Plan | Reference | % |
|---|---|---|---|
| Vitamin A (RAE) | 466 µg | 800 µg | 58% ⚠ |
| Vitamin D | 0 µg | 10 µg | 0% ⚠ |
| Vitamin E | 10.4 mg | 13 mg | 80% |
| Vitamin K | 245 µg | 70 µg | 350% |
| Vitamin C | 450 mg | 75 mg | 600% |
| B1 / B2 / B3 / B6 | 1.5 / 2.6 / 40 / 5.5 mg | 0.9 / 1.6 / 14.6 / 1.5 mg | 160–365% |
| Folate | 640 µg | 300 µg | 213% |
| B12 | 4.1 µg | 2.8 µg | 148% |
| Calcium | 954 mg | 950 mg | 100% |
| Iron | 13.7 mg | 11 mg | 125% |
| Iodine | 73 µg | 150 µg | 49% ⚠ |
| Potassium | 5.6 g | 3.5 g | 160% |
| Magnesium | 495 mg | 350 mg | 141% |
| Zinc | 13.6 mg | 9 mg | 151% |
| Selenium | 147 µg | 70 µg | 210% |
| Copper | 1.6 mg | 0.9 mg | 180% |
| Phosphorus | 2.1 g | 550 mg | 385% (no upper limit set for healthy adults) |
| Omega-3 ALA | 0.65 g | 2.4 g | 27% ⚠ |
| Omega-3 EPA+DHA | 0 g | 0.2 g | 0% ⚠ |
| Sodium | 1.4 g | max 2.4 g | before table salt |

(Exact values print with `node tools/analyse.mjs`.)

### Suggestions (not applied — they would change cost, packs or macros)

1. **Vitamin D: take a 10 µg supplement daily.** The plan has no fish, eggs or fortified spread, so dietary D is zero.
   In the Netherlands most people are short between October and March anyway. ~€0.03/day.
2. **EPA+DHA: fish-oil or algae-oil capsule (250 mg/day)**, or accept one dinner a week with mackerel/salmon instead
   of kipdij. The capsule keeps the plan identical every day.
3. **ALA: 1 el gebroken lijnzaad (10 g) in the overnight oats** gives 2.3 g ALA (target met). It adds 50 kcal and 4 g
   fat; to stay in band drop havermout from 50 g to 40 g. Costs ~€0.05/day.
4. **Iodine: cook with JOZO gejodeerd zout** (≈25 µg iodine per gram). 2 g/day in the lunch and dinner seasoning adds
   ~50 µg and brings the plan to ~125 µg; it also uses salt you would add anyway. Alternative: a 150 µg tablet.
5. **Vitamin A: one carrot (80 g) a day** would add ~670 µg RAE and close the gap. Carrots keep 3 weeks and cost ~€0.10;
   raw with the savoury snack, or grated into the stir-fry. The current 58% is β-carotene from pepper and broccoli;
   there is no clinical deficiency risk at this level short-term, but it is the one real gap in the vegetables.
6. Vitamin E at 82% needs nothing; a handful of nuts would fix it but would cost fat budget.

## Things Peter should verify himself

- **Whey label**: values are from the MyProtein vanilla label as reported by a third party (403 kcal, 80 g P, 7.3 g F,
  6.2 g C per 100 g). Compare with the tub; whey is 25 g/day so a 5% difference moves protein by ~1 g.
- **Banana price**: AH lists "Bananen tros" at €1.49 with no weight; the plan assumes ~€0.30 per banana.
- **Pepper edible weight**: 150 g per pepper assumed. Weigh one after removing stem and seeds.
- **Hüttenkäse**: 2 × 400 g at €3.79 is the most expensive protein in the plan; if the savoury snack could become
  110 g skyr with salt/pepper on rice cakes instead, weekly cost drops ~€6 and dairy volume is unchanged.

## Label anomalies found and how they were handled

| Product | Anomaly | Handling |
|---|---|---|
| AH kipfilet | 1.6 g fibre per 100 g on the label | Set to 0; meat has no fibre |
| AH kipdijfilet | 8.7 g fat vs USDA skinless thigh 4.1 g | Label kept (the product actually sold); it is why dinner carries 34 g fat |
| Asian Choice edamame | 0 g fat on the label | Rejected; AH Terra used (6.1 g, matches USDA 4.7 g) |
| AH sesamolie | Nutrition table identical to AH olive oil | Immaterial at 9 g; USDA sesame oil agrees on totals |
| AH oregano | Label reads like fresh herb (89 kcal) | Immaterial at 1 tl |
| AH olive/sesame oil "per 100 g" | 91 g fat per 100 g is a per-100 ml figure | Converted to true per-100 g values (900 kcal, 100 g fat) and weighed in grams |
| voedingswaardetabel.nl kipfilet | 2.5 µg vitamin D per 100 g | Rejected (USDA and NEVO proper: 0); USDA used for chicken micros |

## Sources

- Prices, pack sizes, URLs and label nutrition: Albert Heijn mobile API, 8 Sep 2026 (`tools/ah.mjs`).
- Micronutrients: USDA FoodData Central SR Legacy / Foundation via nutritionvalue.org (per 100 g); NEVO via
  voedingswaardetabel.nl for kwark; iodine from the NICE (BE) iodine table; Gezondheidsraad 2018 reference values via
  Voedingscentrum tables for vitamins and minerals; omega-3 targets from Gezondheidsraad (ALA ~1 En%, EPA+DHA 200 mg).
- Whey: MyProtein Impact Whey vanilla label as listed on fatsecret.nl (to be confirmed on the tub).

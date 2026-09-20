# Nutrition audit — 20 September 2026

## Scope and conclusion

Review of all five meals and 24 product records, quantity conversions, calorie/macronutrient arithmetic, micronutrient assumptions, shopping remainders and previous written advice. Retailer/manufacturer pages were checked where available; the user's physical whey label takes precedence. This is a calculation audit, not a measurement of intake or nutritional status.

The old calorie total was broadly plausible. **The more consequential defects were in micronutrient certainty and reporting:** unsupported whey calcium, missing values treated as zero, sodium from mismatched generic foods, rounded-away EPA/DHA, and outdated or misapplied reference limits. These have been corrected or explicitly qualified. Generic micronutrient proxies have not been presented as newly verified laboratory data.

## Calories: corrections versus portion changes

| Basis | Standard-day energy |
|---|---:|
| Original repository data at commit `fb17c0b` | 2,200.27 kcal |
| Original portions with corrected current product data | 2,189.17 kcal |
| Revised portions and seasoning with those same product data | 2,091.97 kcal |
| Revised seven-day average including small fresh-pack remainders | 2,104.13 kcal |

Label corrections reduce the original estimate by 11.10 kcal/day: chicken breast 114 → 111 kcal/100 g accounts for 5.10 kcal, and whey 403 → 379 accounts for 6 kcal at 25 g/day. The portion/recipe revision then removes **97.20 kcal/day**. Corrections to potato fibre/micronutrients do not change label kcal. The sesame-oil saturated-fat conversion was reverified and retained.

The user's Cronometer estimate, 2,187 kcal, is close to the corrected old estimate. That agreement could be coincidental: foods, brands, raw/cooked entries and portion conventions were not matched exactly. It does not establish actual intake to the nearest calorie.

Current nominal totals: **186.134 g protein, 183.685 g carbohydrate, 57.472 g fat, 40.412 g fibre, 62.127 g sugars, 17.132 g saturates, 4.548 g salt**. Seven-day averages: **187.657 g protein, 184.705 g carbohydrate, 57.659 g fat, 40.546 g fibre, 4.589 g salt**.

Protein × 4 + carbs × 4 + fat × 9 + fibre × 2 gives **2,077.35 kcal**, 0.7% below the label sum. This alone does not establish an error: EU energy factors also include organic acids and alcohol, relevant to lemon juice and fermented soy sauce, and labels round values. US total carbohydrate can include fibre, unlike EU label carbohydrate; check Cronometer's display before comparing carbohydrate columns or adding fibre energy again. [EU energy factors](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A32011R1169), [Cronometer carbohydrate settings](https://support.cronometer.com/hc/en-us/articles/360060130052-Tracking-Carbohydrates).

## Product checks

Values below are **kcal / protein / carbs / fat per 100 g**, except liquids explicitly marked per 100 ml. The database also records sugars, saturates, fibre and salt. Matching a published label supports the estimate; the actual pack should prevail if different.

| Product and source | Values retained or corrected | Finding |
|---|---|---|
| [AH chicken breast](https://www.ah.nl/producten/product/wi533079/ah-scharrel-kipfilet-3-stuks) | 111 / 25 / 0 / 1.2 | Corrected from 114 kcal. Current page lists zero fibre. Raw weights required. |
| [AH chicken thigh](https://www.ah.nl/producten/product/wi531848/ah-scharrel-kipdijfilet) | 155 / 19 / 0 / 8.7 | Actual label fat retained rather than leaner generic thigh. Implausible label fibre of 0.5 g modelled as zero for plain meat. |
| [AH potatoes, 1 kg](https://www.ah.nl/producten/product/wi111388/ah-iets-kruimige-aardappelen) | 88 / 2 / 19 / 0 | Purchase changed from 3 kg to 1 kg. Fibre 1.8 → 2 g; label supplies vitamin C 14 mg, B6 0.3 mg and potassium 450 mg. |
| [AH onions](https://www.ah.nl/producten/product/wi4083/ah-gele-uien) | 38 / 1.3 / 6.3 / 0.2 | Matches. Edible yield after peeling is not modelled. |
| [Red pepper](https://www.ah.nl/producten/product/wi4117/ah-paprika-rood), [mix proxy](https://www.ah.nl/producten/product/wi41194/ah-paprika-mix) | 24 / 0.8 / 3.8 / 0.1 | Single-pepper page lacks a table; mixed-pepper proxy retained. 150 g edible is assumed. |
| [AH banana](https://www.ah.nl/producten/product/wi197393/ah-bananen-tros) | 91 / 1.1 / 20 / 0.3 | Matches. 120 g edible and €0.30/piece remain assumptions. |
| [AH berry mix](https://www.ah.nl/producten/product/wi376520/ah-zakje-met-zomerfruit) | 69 / 1 / 13 / 0.3 | Label retained. Only 5% raspberry; generic raspberry micronutrients are a weak proxy. |
| [AH broccoli](https://www.ah.nl/producten/product/wi226367/ah-broccoliroosjes) | 29 / 3 / 1.8 / 0.4 | Label retained; generic raw micros do not measure the cooked product. |
| [AH edamame](https://www.ah.nl/producten/product/wi514806/ah-gepelde-edamame-boontjes) | 138 / 12 / 5.6 / 6.1 | Actual label retained. Generic USDA 109 kcal differs by 27%, not rounding. Missing fatty acids must not imply zero ALA. |
| [De Zaanse Hoeve quark](https://www.ah.nl/producten/product/wi458995/de-zaanse-hoeve-magere-kwark) | 50 / 8.5 / 4 / 0 | Label and calcium 139 mg retained. Other micros remain proxies. |
| [AH skyr](https://www.ah.nl/producten/product/wi620846/ah-skyr-ijslandse-stijl) | 62 / 11 / 4 / 0.2 | Label and calcium 139 mg retained; other micros use generic Greek yoghurt and estimated iodine. |
| [Danone cottage cheese](https://www.ah.nl/producten/product/wi67552) | 88 / 12 / 1.6 / 3.7 | Nutrition table retained, including salt 0.77 g; differs from marketing fat figure. Unlisted fibre modelled zero. |
| [AH rice cakes](https://www.ah.nl/producten/product/wi412903/ah-rijstwafels-naturel) | 377 / 9.2 / 77 / 2.6 | Matches. Approximate 9 g/cake needs weighing for more accuracy. |
| [AH fine oats, 1 kg](https://www.ah.nl/producten/product/wi569985/ah-volkoren-havermout-fijne-vlokken) | 375 / 14 / 59 / 7 | Exact 1 kg product matches, including 1.3 g saturates. Other oat products can differ. |
| User's whey tub; [manufacturer comparison](https://nl.myprotein.com/p/sports-nutrition/impact-whey-protein/10530943/) | **379 / 72 / 8.9 / 5.9** | User confirmed sugars 5.1, saturates 3.6, salt 0.44. Fibre unlisted/modelled zero. Removed unsupported calcium 400 mg/100 g. Historical owned 1 kg/€29.99 cost assumption differs from current manufacturer pack. |
| [AH olive oil](https://www.ah.nl/producten/product/wi54443) | 819 / 0 / 0 / 91 **per 100 ml** | Approximate density 0.91 g/ml gives 900 kcal/100 g and 455 g/bottle. Present label explicitly states ml; it is not a mislabelled g table. |
| [AH sesame oil](https://www.ah.nl/producten/product/wi496224/ah-sesamolie) | 828 / 0 / 0 / 92 **per 100 ml** | Approximate density 0.92 gives 900 kcal/100 g, 230 g/bottle, saturates 15.2 g/100 g. Current olive and sesame tables differ. |
| [AH soy sauce](https://www.ah.nl/producten/product/wi496227/ah-sojasaus) | 87 / 9.7 / 7.4 / 0 **per 100 ml** | Retained. Salt 9 g/100 ml means 2.7 g in 30 ml. Fermentation alcohol can contribute energy. |
| [AH garlic](https://www.ah.nl/producten/product/wi4160/ah-knoflook) | 158 / 6.4 / 31 / 0.5 | Matches. 5 g/clove and 80 g usable/net are estimates; weekly usage now 105 g. |
| [AH ginger](https://www.ah.nl/producten/product/wi104818/ah-biologisch-gember) | 82 / 1.8 / 16 / 0.8 | Matches. Revised 10 g/day; no micronutrient data recorded. |
| [AH lemon juice](https://www.ah.nl/producten/product/wi398477/ah-biologisch-citroensap) | 27 / 0.4 / 2 / 0.03 **per 100 ml** | Matches, including salt 10 mg = 0.01 g. Vitamin C proxy unverified for processed juice. |
| [AH paprika powder](https://www.ah.nl/producten/product/wi197977/ah-paprika-mild-gemalen) | 319 / 14 / 19 / 13 | Matches. Micronutrients unrecorded despite possible vitamin A contribution. |
| [AH oregano](https://www.ah.nl/producten/product/wi404122/ah-oregano) | 89 / 2.8 / 12 / 2.5 | Suspiciously low for dried oregano. Retained published figure; about 2 kcal/day uncertainty against a typical dried-herb value at 1 g/day. Actual jar deserves checking. |
| [Verstegen chilli](https://verstegen.nl/products/chilivlokken-glazen-strooier-28-g) | 318 / 12 / 30 / 17 | Supplier confirms pure chilli; accessible pages provide no usable nutrition table. USDA cayenne proxy retained provisionally. Entire 0.5 g serving is only 1.6 kcal in the model. |

## Measurement and shopping limitations

- Use raw chicken/potato entries for raw weights. Cooking changes water content; 170 g cooked chicken is not equivalent to 170 g raw. The calculation assumes measured ingredients, oil and sauce are consumed.
- Kitchen measures and fruit sizes vary. A 5 g oil overpour adds about 45 kcal; a banana 30 g larger than assumed adds about 27 kcal. These are sensitivity examples, not measured errors in the user's cooking.
- The seven-day fresh model leaves 10 g breast, 20 g potato, 20 g onion, 20 g quark, 20 g skyr and 30 g cottage cheese. Eating these adds **85.1 kcal/week**, or **12.16 kcal/day** on average. Pantry/frozen leftovers are not assumed eaten.
- Gross onion weight includes skins. Divide the usable bag across seven dinners; 140 g/day and the theoretical 20 g remainder are approximations. The code has no edible-yield factor. Potato skin is retained; pepper/banana edible mass is estimated separately.
- The fresh-pack rule is designed for seven days. Other selectable shopping horizons may leave more than 30 g; the analysis reports those failures.
- Prices are stored estimates, not a live feed. The full-pack shop is €129.45; approximately €85.15/week spreads pantry/frozen cost over consumption. The app does not subtract owned whey or pantry stock.

## Micronutrients: corrections and uncertainty

The report now distinguishes recorded, incomplete and wholly unknown values. Missing values stay unknown; numeric sums with missing entries are labelled incomplete. Proxies can under- or overestimate actual intake, so these sums are **not proven lower bounds**. Coverage measures data availability, not verification. No tracked micronutrient has values for all 24 products.

| Item | Recorded standard-day estimate | Finding |
|---|---:|---|
| Calcium | 855 mg; 868 mg with weekly remainders | Old 954 mg included 100 mg/day unsupported whey calcium. Whey calcium is unknown, so meeting the 950 mg reference is unconfirmed. Quark/skyr label calcium is supported. |
| Vitamin D | Recorded subset totals 0 µg | Only 11/24 products recorded. Does not prove zero intake, deficiency or a universal supplement requirement. The meal pattern has few substantial dietary sources. |
| Iodine | About 71 µg | Only 6/24 products recorded, mostly broad dairy/chicken estimates. No fish or bread with iodised baker's salt in this plan. Worth reviewing food sources, not diagnosing deficiency. |
| ALA | About 0.64 g | Missing in 15 products, including edamame. Old 2.4 g reference outdated: current Dutch adult reference is 0.5% energy, about **1.16 g** at 2,090 kcal. |
| EPA + DHA | **31.7 mg** | Existing chicken contributions rounded to zero in the old gram display. Now shown in mg. Reference remains 200 mg/day; estimate incomplete. |
| Vitamin A | About 467 µg RAE | Generic vegetable proxies and missing spice data limit interpretation. Removed claims of no deficiency risk and this being the only real vegetable gap. |
| Vitamin E | About 10.4 mg | Below 13 mg reference, but incomplete food sums versus adequate intakes do not establish deficiency or justify saying it needs no attention. |
| Sodium | **1,819 mg** | Consistently derived from label salt: salt g × 400. Removed conflicting generic sodium entries. Excludes extra seasoning salt. |
| Selenium | About 163 µg | Adult upper level corrected from 300 to **255 µg/day**. Proxy-based total is below it; actual composition varies. |
| Vitamin A upper level | Not evaluated from total RAE | The 3,000 µg adult upper level applies to preformed retinol, not total vitamin A including carotenoids. Retinol is not separately tracked; the misleading check is removed. |

Other recorded estimates: B1 1.48 mg, B2 2.71 mg, B3 37.65 mg, B6 4.73 mg, folate 618 µg, B12 4.19 µg, vitamin C 396 mg, vitamin K 236 µg, iron 13.66 mg, potassium 4.63 g, magnesium 499 mg, zinc 14.71 mg, copper 1.50 mg and phosphorus 2.17 g. All are incomplete composition sums. B3 is niacin, not full niacin equivalents including tryptophan.

References retain the project's historical adult-male profile, not a newly confirmed personal assessment. Vitamin/mineral comparisons use Dutch guidance, with the July 2026 fatty-acid update. Upper levels are not target intakes; only selected supported limits are checked. [Reference framework](https://www.voedingscentrum.nl/encyclopedie/voedingsnormen.aspx), [vitamins/minerals factsheet](https://www.voedingscentrum.nl/Assets/Uploads/voedingscentrum/Documents/Professionals/vitamines%20en%20mineralen/Factsheet%20vitamines%20en%20mineralen2024.pdf), [July 2026 update](https://mobiel.voedingscentrum.nl/nl/nieuws/nieuwe-aanbevelingen-vetten-koolhydraten-vezels.aspx), [upper levels](https://www.voedingscentrum.nl/bovengrenzen).

Raw-food vitamin totals ignore retention during cooking, thawing and storage. Substituting cooked values per 100 g without matching yield creates another error; proper cooked-dish estimates need both yield and retention assumptions. [USDA retention factors](https://agdatacommons.nal.usda.gov/articles/dataset/USDA_Table_of_Nutrient_Retention_Factors_Release_6_2007_/24660888).

## Useful follow-up

1. **Vitamin D:** apply actual age, skin-tone, sun-exposure and other Dutch eligibility guidance. The old blanket instruction to take 10 µg because the food table said zero was not justified. [Vitamin D guidance](https://www.voedingscentrum.nl/vitamineD).
2. **Iodine:** review reliable sources within the wider diet. If salt is already used, an iodised version can supply iodine, but count that salt; do not automatically add the old suggested 2 g/day on top of about 4.55 g. Iodine concentrations vary by product. [Iodine sources](https://www.voedingscentrum.nl/nl/service/vraag-en-antwoord/gezonde-voeding-en-voedingsstoffen/hoe-krijg-ik-voldoende-jodium-binnen-.aspx), [salt guidance](https://www.voedingscentrum.nl/encyclopedie/zout-en-natrium.aspx).
3. **Omega-3:** fish/algae sources and an ALA-rich food are possible follow-up changes, but seeds/oils add calories and need a deliberate substitution. They are not included in this revision. [Omega-3 guidance](https://www.voedingscentrum.nl/encyclopedie/omega-3).
4. **Calcium and portions:** manufacturer calcium information for the actual whey, plus one weighed peeled banana, trimmed pepper and pair of rice cakes, would improve precision more than chasing tiny spice servings.

The old fixed chicken shopping schedule and unconditional seven-day opened-dairy claims were also too strong. The revised [meal plan](meal-plan.md) contains corrected storage guidance based on packages and Voedingscentrum. Pack arithmetic never establishes food safety.

## Reproduce the calculation

- `node tools/analyse.mjs`: meal totals, standard-day and remainder-adjusted averages, micronutrient coverage and seven-day shopping ledger.
- `node tools/analyse.mjs --json`: same results, including products with missing nutrient values.
- `node tools/analyse.mjs --days N`: accepts integers 1–31. Exit 1 means macro-band or fresh-remainder failure; exit 2 means invalid arguments. Success does not certify nutritional completeness.
- `node test/tests.mjs`: existing shopping/route tests. `node --test test/nutrition.mjs`: independent fixtures for sodium, unknown versus zero, fresh versus pantry remainders, EPA/DHA units, upper levels, macro/micro separation and day validation.

The nutrition revision introduced offline cache `mealplan-v6` and version `0.4.0`. A subsequent ingredient-order-only update uses `mealplan-v7` and `0.4.1`; quantities and nutrition are unchanged. Calculation checks do not constitute browser/device or live deployment verification.

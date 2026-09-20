# Meal plan project — working brief

**Owner:** Peter · **Last updated:** 20 August 2026 · **Status:** Week A complete (v5), Week B complete (v3), delivered as an app (`index.html`)

> **If you read one thing:** this round is about *cooking*, not nutrition. Two rules were added. **Week A's lunch is now
> one protein — chicken, seven days a week** (the twice-weekly tin of sardines is gone), and **every meal in both weeks
> is now written for an air fryer, cooked fresh on the day, in under 30 minutes with one pan** (§2B). No macro target
> moved: Week A is 2165 kcal at 39/36/25 and Week B is untouched at 2090 kcal. **One thing did move, and it is the
> price of the fish: omega-3 EPA+DHA in Week A drops from 135 % of the reference to about 15 %** (§8, D23). That needs
> a capsule, not a recipe.
>
> **Since then (20 Aug 2026):** none of that moved. The plan was rebuilt as **`index.html`**, a single-file app for
> the phone — four tabs, a Week A / Week B toggle, the meal you are cooking picked by the clock, and a step timer
> that runs the `0:00 / 0:03 / 0:08` labels for you. See **§9A** and **D28–D31**.

This document exists so that you — or a future session — can pick this up cold. It records what was
asked for, what was decided and *why*, what the plan currently is, and what is still open. The
companion deliverable is **`index.html`** — a single-file mobile web app with four tabs (Cook, Week, Shop, Info)
and a Week A / Week B toggle, meant to be hosted on GitHub Pages and added to the iOS home screen. See **§9A**.
`mealplan.html`, the earlier long scrolling page, is **superseded** and kept only for reference.
**If the brief and the app ever disagree, the app is authoritative** — but check the "built" date on both.

---

## 1. The brief

| Parameter | Requirement |
|---|---|
| Subject | Male, 27 y, 80 kg, 175 cm, ~21 % body fat (self-measured, acknowledged imprecise) |
| Energy | 2050–2500 kcal/day, **erring towards the lower end** |
| Macros | Week A: 40 % protein / 35 % carbohydrate / 25 % fat. Week B: shifted, but still high protein |
| Fibre | ≥ 30 g/day, both weeks |
| Meals | At least 4/day: breakfast, lunch, snack, dinner |
| Micronutrients | Explicitly in scope — "much attention to micronutrients" |
| Variety | Low variety and repetition explicitly fine |
| Constraints | Week A budget-focused, Week B capped at ~€90/week |
| No food waste | Hard constraint in both weeks — every ingredient used up |
| Shopping | Albert Heijn, Netherlands |
| Dislikes | **No spinach** (oxalate grit on the teeth). **No rucola.** No whey stirred into soft dairy (see D7). |
| Protein per meal | **One protein per meal slot per week.** No mixing chicken and fish across a week's lunches (D23). |
| Kitchen | **≤30 min per meal including prep. Air fryer, 1 pan, a few bowls.** See §2B. |
| Storage | **No ingredient may leave a part-portion or spoil before it is used** — see §2A. Added Aug 2026. |

### Where the two weeks land

| | Week A (v5) | Week B (v3) |
|---|---|---|
| Energy | 2165 kcal | 2090 kcal |
| Protein | 205 g (39 %) · 2.56 g/kg | 172 g (34 %) · 2.15 g/kg |
| Carbohydrate | 185 g (36 %) | 181 g (36 %) |
| Fat | 58 g (25 %) | 67 g (30 %) |
| Fibre | 45 g | 40 g |
| Vitamin D | 12 % of RI | 90 % of RI |
| Omega-3 EPA+DHA | **15 % of RI — supplement** | 341 % of RI |
| Sodium | 755 mg (before seasoning) | 1686 mg |
| Groceries | €71.98/week | €81.38/week |
| Whey powder | 55 g/day | none |
| Longest meal | 27 min (lunch) | 25 min (dinner) |
| Cooking vessels in a day | air fryer + 1 saucepan | air fryer + 1 small pan |

Every day of both weeks is now identical. Week A no longer has fish days.

---

## 2. Conventions — read this before changing any number

These matter more than they look. Getting them wrong makes the plan appear to miss its targets when
it does not.

1. **Carbohydrate means *available* carbohydrate — fibre excluded.** This is the EU/Dutch label
   convention and matches what is printed on Albert Heijn packaging. Energy counts fibre at 2 kcal/g.
2. **The macro split is computed on protein/carb/fat energy only** (4/4/9 kcal per gram), normalised
   to 100 %. Fibre's contribution sits outside that split.
3. **If your tracking app folds fibre into carbohydrate at 4 kcal/g** (the US convention, which
   MyFitnessPal often uses), the same food reads several points higher in carbohydrate.
   Pick one convention and stay inside it, or you will chase a discrepancy that is not real.
4. **All weights are as-purchased and raw.** Chicken, pork, potatoes and rice weighed uncooked;
   **lentils are dry weight** (50 g dry ≈ 130 g cooked); frozen vegetables weighed frozen; banana peeled;
   canned fish drained.
5. **Reference intakes are EFSA / Dutch Voedingscentrum figures for a man aged 19–30.** One is
   contested: see the vitamin D note in §8.
6. **Week A's per-100 g macro values are frozen at the v2 appendix figures** so that every number
   you already had still reproduces exactly. Everything new — all of Week B, plus green beans — uses
   the Albert Heijn product label. This is deliberate; see §9.

---

## 2A. The storage rule

Added in this round, and it now constrains the plan as hard as the no-food-waste rule does.

> **Every ingredient must be either (a) bought and used whole in one meal or one batch, or (b) measured out of
> something that keeps — dry, frozen, tinned-and-used-whole, or resealable. Nothing sits in the fridge half-used.**

The trigger was a list of specific complaints: rucola wilting, avocado browning, a tin of beans that covers 1¾ days,
and "2/3 pepper — what do I do with the leftover 1/3". All four are now designed out.

**What this rule removed**

| Was | Now | Why |
|---|---|---|
| Canned chickpeas (Week A), canned black beans (Week B) | **Dry green lentils** / **frozen edamame** | A 400 g tin drains to 252–265 g and covers 1¾ days, so it always went back in the fridge open |
| Fresh red peppers, 100 g/day out of a ~160 g pepper | **Ardo frozen pepper strips, 1 kg** | The "other third" problem. Also €2.24/week cheaper |
| Tomato purée, 140 g tin | **AH tomato purée, 200 g resealable tube** | 25 g/day is 5½ days per tin. AH's own tin says *"niet in geopend blik"* |
| Fresh lemons | **AH Citroensap 200 ml bottle** | A cut lemon dries out in days |
| Rucola, 85 g bag over 7 days | *removed* | Disliked, and slime by day five |
| Avocado, 650 g net | *removed* | Browns within hours of cutting; a net ripens all at once |
| Half an onion per dinner | **One whole onion** | Cut onion keeps badly and taints the fridge |
| 90 g of banana per jar | **Five whole bananas a week**, split across a batch of jars | Batched items can share whole units; a single jar cannot |
| Winterpeen, cut ad hoc | **AH Wortelen 500 g, all chopped Sunday, kept in water** | The stub problem. Batons in water stay crisp a week |
| Capers | *removed* | Dropped for sodium rather than storage, but it is one fewer jar |

**What is still fresh, and what you do about it**

- **Meat is the only real perishable left, and it gets frozen on shopping day.** Week A: portion the kipdijfilet into
  175 g bags and the kipfilet into 170 g ones. Week B: freeze one 450 g pack of varkenshaas and one 200 g pack of
  smoked salmon immediately, move them to the fridge on Wednesday. Nothing opened then sits more than ~3 days.
  **Week A no longer contains any fish, tinned or otherwise** (D23).
- **Bagels**: freeze five of the eight on the day you buy them. They toast from frozen.
- **Milk**: Week A opens one litre and uses 875 ml. Week B opens a second carton mid-week — if you don't get
  through it, buy a single litre and top up.
- **Cherry tomatoes** are whole fruit and keep about a week; there is no cut face.
- **Dairy tubs** (skyr, kwark, cream cheese) all keep comfortably past seven days once opened.

---

## 2B. The kitchen rule

Added this round, and like the storage rule it now constrains the plan rather than decorating it.

> **No meal takes more than 30 minutes from standing up to sitting down, prep included. The only appliances are an
> air fryer and a microwave. No meal uses more than one pan. Across a whole day: one saucepan, the air fryer twice,
> and a handful of bowls.**

The trigger was how the plan is actually being cooked, which is not how v4 was written. In practice: breakfast is
assembled the night before, lunch is cooked in about ten minutes while the rice boils, the snack is mixed fresh in the
afternoon, and dinner is done per portion in the air fryer in about twenty minutes. v4 was written around an oven, a
frying pan and two batch-cooking sessions a week. That gap is now closed — **every method in §4 and §5 has been
rewritten for the air fryer, cooked fresh on the day**.

**What this rule changed**

| Was | Now | Why |
|---|---|---|
| Lunch batch-cooked Sunday (4 portions) and Wednesday (3) | **Cooked fresh each day, 27 min** | Matches how it is actually being done; no containers, nothing reheated |
| Dinner: oven at 200 °C 30 min **plus** a frying pan **plus** a steamer | **One air-fryer basket + one microwave bowl, 25 min** | Three vessels became two, and 35 minutes became 25 |
| Week B lunch: oven-roast sweet potato + frying pan | **One air-fryer basket, 26 min** | Same |
| Week B dinner: oven tray + steamer | **One air-fryer basket + one microwave bowl, 25 min** | Same |
| Boiled egg cooked separately for the lunch bowl | **Dropped into the lentil pan for its last 8 minutes** | One fewer pan, no extra time |
| Tomato purée stirred into the pan of chicken | **Stirred into the drained lentils and rice in the warm pan** | The residual heat cooks it out and it saucifies the base — one fewer step, nothing to scrape off the basket |

**What is still done ahead, and why that is allowed**

Three things stay batched, because they cannot be portioned any other way, not because they save time:

1. **Breakfast jars** — 10 minutes, twice a week. A jar takes 85 g of banana and a banana is ~115 g, so the fruit only
   divides across a batch (§2A). This is what you already do.
2. **Chopping the week's carrots** — 5 minutes on Sunday, into a lidded box of water. A 500 g bag does not divide into
   seven whole carrots reliably, and batons in water stay crisp all week.
3. **Portioning and freezing the meat** on shopping day — 5 minutes, and it is a storage job, not a cooking one.

Everything else is cooked the day it is eaten. **Total ahead-of-time work: about 20 minutes on Sunday and 10 on
Wednesday**, against 55 and 25 in v4.

**Optional, if you want lunch under 20 minutes:** boil seven eggs in one go on Sunday. They keep a week in the shell,
and it takes the egg step out of every weekday lunch. This is the only shortcut in the plan that trades freshness for
time, and it is genuinely optional.

---

## 3. Decision log

Each of these was a real fork. If you revisit the plan, these are the assumptions to challenge first.
D1–D8 are from the original build; D9–D16 are new in this round.

**D1 — Hold protein at 40 % in Week A, source it realistically.**
You explicitly rejected brute-forcing the gap ("I don't want to eat 500 g of kwark"). *Consequence:*
this is the expensive constraint. 205 g is 2.56 g/kg body weight, well above the ~1.6–2.2 g/kg where
muscle-retention benefits plateau. **This is the first dial to turn if you want the plan cheaper.**
Week B is effectively the experiment that tests it — see D12.

**D2 — No dietary restrictions.** All protein sources are in play: dairy, eggs, fish, poultry, soy, legumes.

**D3 — Identical meals every day, with named weeks.** Zero decision fatigue, simplest shopping. **As of D23 this is
now literally true in both weeks** — Week A's two fish days were the last exception.

**D4 — No food waste within a week.** A hard design constraint. It is the reason Week A's chicken breast portion is
170 g rather than a round 175 or 180 — seven lunches then land on two 600 g packs with 10 g spare.

**D5 — Two Week A lunches a week swap chicken for a tin of oily fish.** The only intervention that
fixed omega-3 EPA+DHA in Week A. **Superseded by D23 — you asked for one protein per lunch, and this is what went.**
D5's reasoning was correct and the consequence is exactly what it predicted: see D24.

**D6 — Deliverable is an HTML page plus a costed shopping list.** No spreadsheet was built.
As of v5 each meal also carries a **time and kit** line, because how long a meal takes turned out to be as much of a
constraint as what is in it (§2B).

**D7 — The snack was rebuilt after v1** because whey stirred into cottage cheese "just becomes slop".
Two rules came out of that and now apply to *both* weeks: **crunchy things go on top, never stirred in**,
and **powder never goes into soft dairy**. Week B's snack follows the same shape with different contents.

**D8 — Breakfast left untouched pending a trial.** Still open — see §11.

---

**D9 — Spinach out, frozen green beans in.**
You described the classic oxalate mouthfeel — oxalic acid binds calcium during chewing and the
calcium-oxalate crystals are what coat your teeth. So the replacement had to be low-oxalate: chard and
beet greens were ruled out immediately on those grounds. **Kale was not** — it is the textbook
low-oxalate substitute for spinach (~2 mg per cup against spinach's ~650) and would have carried most of
what spinach was carrying. It lost on texture and price, not chemistry, and it is the obvious thing to
revisit if you ever want the vitamin A and K back. You chose neutral texture over maximum
micronutrients, so green beans it is, at the same 100 g. (Green beans are not oxalate-free either,
just far lower.)
AH BASIC gebroken sperziebonen, €0.75 per 450 g, is less than half what the spinach cost.
*Consequence:* green beans also survive batch-cooking and reheating far better than spinach, which
went grey and slimy in a Sunday-cooked box. This is a texture upgrade as well as a fix.

**D10 — Almonds 10 g → 18 g, for vitamin E margin.**
Vitamin E is the one micronutrient the swap meaningfully touched. Frozen spinach carries ~2.9 mg/100 g;
green beans return 0.4. At 10 g of almonds Week A lands at **99 % of the 13 mg reference** — exactly on
the line, no margin at all, and the first thing to go amber if any of the underlying figures is 10 % out.
At 18 g it reads **111 %**. Almonds are the most vitamin-E-dense thing already in the plan
(25.6 mg/100 g) and they add crunch to a snack that was rebuilt around crunch, so this is cheap margin
rather than a rescue. It costs €0.42/week. *Rejected alternatives:* 5 g sunflower seeds would have been
more calorie-efficient (35 mg/100 g) but adds an ingredient; more olive oil is too calorie-expensive per
mg; more red pepper costs €3/week.

**D11 — Chickpeas 137 g → 151 g: a correction, not a preference.**
The v2 plan assumed a 400 g AH tin drains to 240 g. **It drains to 265 g** — AH prints
*uitlekgewicht 265 g* on the Terra kikkererwten tin, and their own €/kg confirms it. Four tins are
1060 g, not 960 g, so the old "exactly seven lunches" claim was quietly leaving ~100 g in the fridge
every week. 151 g/day restores the zero-waste promise.

**D12 — Week B trades ~30 g of protein for indulgence, on purpose.**
Week B runs 172 g/day (2.15 g/kg bodyweight, 34 % of energy), not 202 g. Holding 40 % while buying salmon
twice a day and staying under €90 is arithmetically impossible — the search space was enumerated and
there is no feasible solution. So the question is whether 172 g is enough, and the honest answer needs the
right yardstick.

At ~21 % body fat your fat-free mass is ~63 kg. The literature that actually applies here is on
resistance-trained people **in an energy deficit**, which is what both weeks are (Mifflin–St Jeor puts
maintenance near 2400–2700; these weeks run 300–650 kcal below it). That literature — Helms et al.'s
systematic review, and Phillips & Van Loon — lands on roughly **2.3–3.1 g/kg FFM**, or 1.8–2.7 g/kg
bodyweight.

- **Week B: 2.72 g/kg FFM** — middle of the range.
- **Week A: 3.25 g/kg FFM** — the very top of it, or just past.

It is tempting to reach for Morton et al.'s 1.62 g/kg breakpoint here and call anything above ~2.2 g/kg
wasted — but that is a meta-regression of *hypertrophy in energy balance*, which is a different question,
and 2.2 is the upper bound of a confidence interval around a point estimate, not the top of a plateau.
On the yardstick that applies, Week A is at the top of the recommended cutting range and Week B is in the
middle of it.
Both are defensible; Week A's last 30 g is the most expensive protein you buy.
Fat sits at 30 % because smoked salmon, cream cheese, almonds and dark chocolate are what "indulgent" means —
down from 33 % in v1, since the avocado and the oily fillet have both gone.
**If you feel the same on Week B as on Week A, that settles D1 and saves you €8–10/week.**

**D13 — Week B uses the farmed ASC salmon fillet, not the cheaper wild one.**
AH's frozen *wilde zalmfilet* is €10.36/kg against €19.56/kg for the farmed ASC fillet, which looks like
€9/week. It is not, for three reasons:

1. It is pink salmon (*Oncorhynchus gorbuscha*) at **99 kcal and 2.5 g fat per 100 g** against the farmed
   fillet's 179 kcal and 11 g. Swapping gram-for-gram drops the day to ~1965 kcal — **below the 2050 floor
   in §1**.
2. Protein per 100 g is **19 g against 20 g**, so protein goes slightly *down*, not up — the protein
   *share* rises only because total energy falls, which is not the same thing.
3. Holding calories means eating ~257 g/day, at which point the saving is **under €1/week**.

On top of that the bags are ice-glazed ("spoel het ijs eraf" on AH's own preparation notes) with no stated
glazing percentage, so 675 g on the bag is not 675 g of fish and the zero-waste arithmetic stops being
exact. It is still worth one experiment — see §11 — but it is not free money.

**D14 — Week B carries no whey protein at all.**
Dropping it frees €8.47/week, which is most of what the smoked salmon costs. It also means every gram
of protein in Week B is food, which makes the week a cleaner test of D1.

**D15 — 200 ml of milk is load-bearing in Week B, not decoration.**
Week B has far less dairy than Week A (no kwark, no milk in oats, no whey). Without the milk,
calcium lands at ~95 % and iodine at ~105 %. 200 ml of halfvolle melk adds 232 mg calcium and 30 µg
iodine for 92 kcal and €0.26. It is written into the plan as a latte or a glass with breakfast.
**If you do not drink milky coffee, drink it cold — do not just drop it.**

**D16 — Capers are in the numbers but flagged optional.**
3 g contributes 70 mg of sodium and almost nothing else. Week B's sodium is its tight number
(see §8), so this is the first thing to cut if you want headroom.

**D17 — Dry lentils replace tinned chickpeas in Week A.**
50 g of dry green lentils is almost exactly nutritionally interchangeable with the 151 g of drained chickpeas it
replaces (11.6 g protein vs 11.0, 9.9 g fibre vs 9.8, 24 g carbohydrate vs 23) for 28 fewer calories and 3 g less fat.
It is also **€2.56/week cheaper** and, decisively, it comes out of a bag you can close. *Consequence:* folate roughly
doubles (479 µg/100 g in dry lentils against 42 in canned chickpeas) and **iodine falls to 103 %** — canned chickpeas
were carrying ~12 µg/day. Watch that one. Lentils go in the pan with the rice and take about the same 25 minutes.

**D18 — Frozen pepper strips replace fresh peppers in both weeks.**
Ardo Paprika reepjes, 1 kg, €2.99. This is the direct answer to "what do I do with the other third", and it happens to
be less than half the price of fresh (€2.99/kg vs €6.19). *Consequence:* the mix is 40 % red / 40 % green / 20 % yellow,
so vitamin A from peppers drops from 157 µg/100 g to ~72 and vitamin C from 128 mg to ~120. Week A's vitamin A falls
from 135 % to 124 %; both weeks still clear 100 % comfortably. **AH has no own-brand frozen paprika** — this is the only
frozen option they stock, and it is branded.

**D19 — Week B's dinner moves from salmon fillet to pork tenderloin.**
You asked for the salmon to come down and the dinner protein to change. AH Varkenshaas is **€12.50/kg against
€19.56/kg for the frozen ASC salmon fillet**, and at 103 kcal / 22 g protein per 100 g against the salmon's 179 / 20 it
is far more protein per calorie. So the swap **saves €7.57 a week and raises protein from 163 g to 172 g at the same
time**, while pulling the fat share from 33 % down to 30 %.
*Rejected alternatives:* rundertartaar (€19.95/kg, and 9.8 g fat/100 g), biefstuk (every cut is over €27/kg),
kalkoenfilet (€19.96/kg, and AH sells no plain fillet), rundergehakt (cheapest at €10.79/kg but 16 g fat/100 g and it
does not roast on a tray). Magere hamlap at €10.85/kg was the only thing cheaper than varkenshaas and it is a worse cut.

**D20 — The vitamin D win is the price of D19, and it is a real loss.**
The old Week B cleared vitamin D at 237 % because you ate salmon twice a day. Without the fillet it reads
**90 %** — better than Week A's 25 % but no longer over the line. Two eggs at breakfast instead of one
recovers about a fifth of the gap and is why the breakfast changed. **Practical upshot: take the 10 µg tablet from
October to March on both weeks.** This was a considered trade, not an oversight.

**D21 — Frozen edamame replaces tinned black beans in Week B.**
Frozen, so it scoops; 12 g protein and 6.2 g fibre per 100 g; and it keeps Week B's lunch distinct from Week A's now
that both weeks would otherwise be lentil bowls. It is the more expensive choice (€5.53/kg against €3.98 for dry
lentils, about €3.40/week) and that was accepted deliberately — Week B is the indulgent week.

**D22 — Week B's snack moves from walnuts to almonds.**
Almonds carry 25.6 mg of vitamin E per 100 g against walnuts' 0.7. With the avocado gone, Week B's vitamin E would
have landed at 86 %; almonds put it at 123 %. Walnuts' advantage was ALA, which does not count toward the EPA+DHA
reference anyway (conversion is under 8 %), and the breakfast smoked salmon already delivers 341 % of it.
It also means both weeks buy the same bag of nuts.

**D23 — Week A's lunch is chicken every day; the sardine swap is gone.**
You did not want a week whose lunches are chicken on five days and fish on two. Given a single protein, chicken is the
one that stays: it is what the bowl was designed around, it is what the dinner already is, and a tin of sardines seven
days a week would put ~3.5 g of salt a day into the plan. Chicken breast is set to **170 g rather than 180 g**, so that
seven lunches need 1190 g and that lands on two 600 g AH packs with 10 g spare — the old 180 g would have needed a third
pack for 60 g of chicken. The week gets *simpler and slightly cheaper* (€71.98 against €72.04): the two tins come off the
list, and the extra chicken almost exactly replaces their cost.
**This is not a free change, and D5 was right about why.** The tins were the only EPA+DHA in Week A and one of only two
meaningful sources of vitamin D. See D24.

**D24 — Week A now needs an omega-3 capsule, and that is the honest fix.**
Removing the sardines takes **EPA+DHA from 338 mg/day (135 % of the 250 mg reference) to about 37 mg (15 %)**, and
**vitamin D from 2.5 µg (25 %) to 1.2 µg (12 %)**. Nothing else left in Week A moves either number: chicken, eggs and
dairy carry traces, and the 15 g of chia at breakfast is ALA, which does **not** count toward an EPA+DHA reference
because human conversion runs under 8 %.
*Rejected alternatives:* moving the fish to dinner two nights a week (you asked for one protein, and it just moves the
problem to the meal you actually enjoy cooking); one tin a week at dinner (restores only ~150 mg/day, still under the
reference, and reintroduces the thing you wanted gone); more chia (does not count). So: **a fish-oil or algae capsule
delivering 250–500 mg of combined EPA+DHA, about €0.10–0.15 a day.** It sits alongside the vitamin D tablet and is not
in the grocery total, the same way whey is handled separately. **Week B needs neither — it reads 341 %.**

**D25 — Iodine is fixed with iodised salt, and it is now free.**
Iodine falls from 155 µg (103 %) to **147 µg (98 %)** — the sardines were carrying ~9 µg/day of it. But the same change
takes sodium down from 872 mg to **755 mg**, and Dutch household salt is iodised at ~25 µg of iodine per gram.
**Half a gram to a gram of gejodeerd zout a day puts iodine at 107–115 % and sodium at 950–1150 mg**, still barely half
the WHO ceiling of 2000 mg. This was always true — the plan just never counted it. It is now written in as an
instruction rather than left as a footnote. **Week B does not get this and must not: it is at 1686 mg already.**

**D26 — Everything is air-fried and cooked fresh; the batch-cooking is gone.**
See §2B. No ingredient or quantity changed for this — only methods, and the ahead-of-time schedule. The one thing that
had to be re-thought is **Week B's sweet potato**: 160 g is part of a potato, so the fresh route is *buy small ones,
roughly 160–200 g each, one a day*. If the shelf only has big ones, roast the week's supply in two air-fryer loads
(Sunday and Wednesday) and reheat 160 g in the basket for 4 minutes — that is the v2 behaviour, kept as the fallback.

**D27 — The dinner and lunch vegetables split between the basket and the microwave, on purpose.**
Frozen broccoli and green beans go in a covered bowl in the microwave rather than into the air fryer with everything
else. Two reasons: the basket is already carrying 350–500 g, and frozen brassica in an air fryer dries out at the edges
before the middle thaws. The microwave costs one bowl and zero attention, and it runs in parallel with the last five
minutes of the basket. **Week A's lunch is the exception** — green beans go into the basket for the last five minutes
there, because the microwave slot is free and the pan is busy with lentils.

**D28 — The week is a manual toggle, not a date calculation (20 Aug 2026).**
The obvious design is to derive A or B from the ISO week number and alternate automatically. **Rejected.** The
alternation is only correct if the weeks run unbroken from a known anchor, and the real schedule will not: a week
gets repeated because the freezer still has chicken in it, or skipped over a trip. When it desyncs it does so
*silently* — the app says Week B, you shop for Week B, and it is wrong, with no signal that anything happened.
A manual toggle can only be wrong while you are looking straight at it. Cost: one tap every seven days.
The choice is stored, so the app reopens on whichever week was last set.

**D29 — The app is organised around *what you are doing*, not around the document (20 Aug 2026).**
Four tabs, and the split follows the three distinct moments this plan is actually used in:
**Cook** (one meal, standing at the counter), **Week** (the overview, for review and planning), **Shop** (the list,
in the aisle), **Info** (micronutrients, supplements, comparison, caveats — read once a month at most, so it is out
of the way). The Cook tab **auto-selects the meal by the clock** on Peter's own bands — 09–15 lunch, 15–17 snack,
17–20 dinner, 20–09 breakfast — and re-checks when the app is brought to the foreground, unless a timer is running.
Always overridable in one tap. **Breakfast owns the 20:00–08:00 band deliberately**: Week A's breakfast is assembled
the night before (§4), so late evening is exactly when you need it.
Cook also carries a **step timer** for the four meals whose steps carry clock labels — lunch and dinner in both
weeks. It highlights the step whose label has arrived,
greys out the finished ones and beeps on each change. That is what the `0:00 / 0:03 / 0:08` labels in §4 and §5 were
always for; the app just runs them.

**D30 — One file, and the price of that is guaranteed offline (20 Aug 2026).**
Peter asked for a single `index.html` so the whole app can be downloaded and edited in one place. Everything the
app needs is inlined — CSS, JS, the home-screen icon as a `data:` URI, and all plan content as one `DATA` object at
the top of the script. There are **zero external requests**. The one thing this costs is a service worker, which
must be served from its own same-origin file and therefore cannot be inlined, so **there is no guaranteed offline
mode**. iOS will usually serve the page from cache anyway, but "usually" is not "in a supermarket basement".
Full-screen, the home-screen name and the icon all work without it. **If offline turns out to matter, the fix is
`sw.js` + `manifest.json` — two more files, no change to `index.html` beyond two lines in the `<head>`.**

**D31 — All plan content lives in one `DATA` object, and nothing is duplicated in markup.**
The old page had both weeks written out twice as static HTML, which is why a single number change meant editing
several places. The app renders every view from `DATA.A` / `DATA.B`. **To change the plan, edit `DATA` and nothing
else.** Ingredient rows are `[name, note, amount, kcal, P, C, F, fibre]` and method steps are `[clock label, text]` —
a step with an empty clock label is simply numbered and gets no timer.

---

**D32 — The shopping list is ordered by the walk through the store, not by category (25 Aug 2026).**
Peter's complaint after using the app: he shops by walking entrance-to-exit and picking things up in passing,
and a list grouped as *Zuivel / Vlees / Groente / Diepvries / Voorraadkast* made him criss-cross the shop.
Two options were considered and one rejected. **Rejected: a zone editor inside the app** — drag-to-reorder,
assign-item-to-category screens. It is a lot of UI for a list of 37 products that changes about never, and
Peter called it clunky before it was even proposed. **Chosen: it is a data change, not a feature.** The Shop
tab never knew what a "category" was — it renders `shop` as an ordered array and prints it in order. So the
fix is to re-cut the data into the physical route.

Two new objects sit above `DATA`:

- **`ZONES`** — the route, in order. Reorder this array and the whole list reorders.
- **`ZONE_OF`** — product name → zone, 37 entries. **Shared by both weeks**, so the nine products that appear
  in Week A *and* Week B (chicken, eggs, milk, almonds, olive oil, garlic, broccoli, green beans, pepper strips)
  are placed once, not twice.

Shop rows lost their section wrapper and are now flat `[name, quantity, note, weekly price, first-shop price]`.
Zone subtotals and the "n left" counts are **computed**, not written down, so they cannot drift the way the old
hand-written section totals did. A product missing from `ZONE_OF` falls into a trailing **"Not sorted yet"**
group rather than vanishing from the list.

**Peter's route, as given:** veggies › fruit › tins › oils › beef › pork › chicken › seafood › cheese › bread ›
herbs & seasoning › world foods › eggs › milk › oats & cereal › dairy › chocolate › nuts & seeds › frozen.
Empty zones are skipped, so Beef never renders and Fruit only appears on Week A. Five placements were guesses
on the first pass and were corrected by Peter: smoked salmon is in **seafood** (between chicken and cheese);
**whey and chia sit with the oats**, not the nuts; **lemon juice is in world foods**; **green lentils are with
the tins**; and **brown rice is with the spices and seasonings, along with the tomato purée**.

If the hand-mapped order ever drifts, the agreed escape hatch is a *"save my tick order"* button (~20 lines) —
shop normally, tap once, the list reorders to the order you actually walked. **Not an editor.** Not built yet.

**This is also the shape the UK plan will need.** A second person at a second shop is a different `ZONES` and a
different `ZONE_OF` over the same rendering code.

---

## 4. Week A (v5) — the plan

Changes from v4 are marked. Everything unmarked is unchanged. **Every day is identical now** — there are no fish days.

### Breakfast — protein overnight oats
*Unchanged.* Made in batches of four jars (Sunday) and three (Wednesday), the night before. No cooking.
Five whole bananas a week: three into the four-jar batch, two into the three-jar batch. A batch can share whole fruit;
a single jar cannot.

| Ingredient | Amount | kcal | Protein | Carbs | Fat | Fibre |
|---|---:|---:|---:|---:|---:|---:|
| Oats (havermout) | 40 g | 146 | 5.2 | 23.6 | 2.8 | 4.0 |
| Chia seeds | 15 g | 69 | 2.5 | 1.2 | 4.7 | 5.1 |
| Whey protein | 30 g | 112 | 23.4 | 1.8 | 1.5 | 0.1 |
| Magere kwark 0% | 140 g | 71 | 13.3 | 5.2 | 0.3 | 0.0 |
| Banana (peeled) | 85 g | 76 | 0.9 | 17.2 | 0.3 | 2.2 |
| Blueberries (frozen) | 45 g | 23 | 0.2 | 4.1 | 0.3 | 1.2 |
| Semi-skimmed milk | 125 ml | 58 | 4.4 | 5.9 | 1.9 | 0.0 |
| **Total** | | **555** | **49.9** | **58.9** | **11.7** | **12.7** |

**Time and kit:** 10 minutes for a batch of four, the night before. One jar per day, one spoon. No heat.
*Method:* stir oats, chia, whey, kwark and milk with ~120 ml water in a jar; top with sliced banana
and frozen blueberries. The berries thaw overnight.

### Lunch — chicken & lentil bowl (**7×/week**)
*The fish swap is gone (D23). Chicken breast 180 g → **170 g**, so seven lunches need 1190 g and land on two 600 g packs.
Cooked **fresh each day** now, not batched (§2B).*

| Ingredient | Amount | kcal | Protein | Carbs | Fat | Fibre |
|---|---:|---:|---:|---:|---:|---:|
| Brown rice (dry) | 25 g | 89 | 2.0 | 18.4 | 0.7 | 0.9 |
| Green lentils (dry) | 50 g | 153 | 10.5 | 21.5 | 0.8 | 9.0 |
| Chicken breast (raw) | 170 g | 180 | 38.2 | 0.0 | 3.1 | 0.0 |
| Egg | 50 g | 72 | 6.3 | 0.3 | 4.8 | 0.0 |
| Pepper strips (frozen) | 100 g | 29 | 1.0 | 4.7 | 0.3 | 1.6 |
| Green beans (frozen) | 100 g | 35 | 2.0 | 4.5 | 0.1 | 4.0 |
| Tomato puree (tube) | 25 g | 29 | 1.1 | 5.2 | 0.1 | 0.9 |
| Olive oil | 5 g | 44 | 0.0 | 0.0 | 5.0 | 0.0 |
| **Total** | | **631** | **61.2** | **54.7** | **14.8** | **16.4** |

**Time and kit: 27 minutes on the clock, about 8 of them hands-on. One saucepan, one sieve, the air-fryer basket,
one bowl.**

*Method, in order:*

1. **0:00** — kettle on. Rinse the lentils and the rice into a small saucepan, cover with the boiling water (plenty of
   it, pasta-style, not measured), and set it to simmer. **~25 minutes** — the lentils and the brown rice want almost
   exactly the same time, which is the whole reason they share a pan.
2. **0:03** — dice the chicken, toss it in a bowl with the oil, crushed garlic and the spices (paprika, cumin, chilli,
   black pepper — season hard, there is no salt in this bowl unless you add it).
3. **0:08** — chicken and the frozen pepper strips into the air fryer, **200 °C for 14 minutes**, shake once at halfway.
4. **0:19** — lower the egg, still in its shell, straight into the simmering lentil pan. Eight minutes gives a firm yolk.
5. **0:22** — frozen green beans into the basket for the last five minutes.
6. **0:27** — drain the pan through a sieve, egg out and under the cold tap. Tip the lentils and rice back into the
   warm pan and **stir the tomato purée through them** with a splash of water — the residual heat takes the raw edge
   off it and it turns the base saucy. Into a bowl, chicken and vegetables on top, egg halved over that.

**Faster version:** boil seven eggs on Sunday and skip step 4 — lunch drops to about 20 minutes of clock and 6 of work.
**Everything in this bowl except the chicken and the egg comes out of a bag or a tube**, so the only chopping is the
chicken.

### Snack — skyr, muesli & berries
*Unchanged.* Almonds at 18 g for vitamin E margin (D10); muesli 16 g.

| Ingredient | Amount | kcal | Protein | Carbs | Fat | Fibre |
|---|---:|---:|---:|---:|---:|---:|
| Skyr naturel 0% | 250 g | 150 | 25.0 | 10.0 | 0.5 | 0.0 |
| Krokante muesli | 16 g | 67 | 1.6 | 10.9 | 1.6 | 1.1 |
| Blueberries (frozen) | 40 g | 20 | 0.2 | 3.6 | 0.3 | 1.1 |
| Almonds | 18 g | 104 | 3.8 | 1.6 | 9.0 | 2.2 |
| Whey protein | 25 g | 94 | 19.5 | 1.5 | 1.2 | 0.1 |
| **Total** | | **435** | **50.1** | **27.7** | **12.6** | **4.6** |

**Time and kit:** 2 minutes. One bowl and a shaker. No heat.
*Method:* skyr into a bowl; muesli and almonds scattered **on top** so they stay crunchy; frozen
blueberries over that. The whey goes in a shaker with water **as a drink on the side**, deliberately
not stirred into the skyr.

### Dinner — chicken thigh, potatoes & broccoli
*Quantities unchanged. Method rewritten for the air fryer (D26): the oven, the frying pan and the steamer are all gone,
and it is 25 minutes rather than 35.*

| Ingredient | Amount | kcal | Protein | Carbs | Fat | Fibre |
|---|---:|---:|---:|---:|---:|---:|
| Chicken thigh fillet (raw) | 175 g | 262 | 34.1 | 0.0 | 13.7 | 0.0 |
| Potatoes (raw) | 150 g | 116 | 3.1 | 23.1 | 0.1 | 3.1 |
| Broccoli (frozen) | 150 g | 51 | 4.2 | 6.0 | 0.6 | 3.9 |
| Carrot | 70 g | 29 | 0.7 | 4.8 | 0.2 | 2.0 |
| Onion | 110 g | 44 | 1.2 | 8.4 | 0.1 | 1.9 |
| Olive oil | 4 g | 35 | 0.0 | 0.0 | 4.0 | 0.0 |
| Garlic | 5 g | 7 | 0.3 | 1.5 | 0.0 | 0.1 |
| **Total** | | **545** | **43.6** | **43.8** | **18.6** | **11.0** |

**Time and kit: 25 minutes on the clock, about 8 of them hands-on. One air-fryer basket, one microwaveable bowl,
a board and a knife.**

*Method, in order:*

1. **0:00** — potatoes into 2 cm cubes (skin on), the whole onion into eight wedges, and the carrot batons out of the
   Sunday box. Toss the lot with the oil, salt and pepper.
2. **0:05** — into the air fryer, **200 °C for 8 minutes**.
3. **0:13** — rub the chicken thigh with the crushed garlic and paprika, shake the basket, lay the thigh on top and give
   it **14 minutes more at 200 °C**. No turning needed; shake the vegetables once if you think of it.
4. **0:22** — frozen broccoli into a bowl with a splash of water, covered, **5 minutes in the microwave**. It finishes
   with the basket.
5. **0:27** — onto a plate. Done.

**If your basket is small** (3.5 L or under), 500 g of food is a squeeze: run the vegetables for their 8 minutes, tip
them into the serving bowl, and cook the thigh alone for 14. It rests perfectly well while the vegetables sit.
**Chop the whole 500 g bag of carrots on Sunday** and keep the batons in a lidded box of water in the fridge — they stay
crisp all week, and you never have half a carrot going rubbery in the drawer. Change the water on Wednesday.

### Week A daily and weekly totals

Every day is identical. There is no weekly averaging left to do.

| | Energy | Protein | Carbs | Fat | Fibre | Split |
|---|---:|---:|---:|---:|---:|---|
| **Every day** | **2165 kcal** | **204.8 g** | **185.0 g** | **57.7 g** | **44.6 g** | **39.4 / 35.6 / 25.0** |

*For comparison, v4 averaged 2177 kcal and 202.3 g of protein across five chicken lunches and two fish ones. Protein is
up 2.5 g/day and energy down 12, because seven 170 g chicken lunches carry more protein than five 180 g ones plus two
tins.*

### The day, as a timetable

| When | Meal | Clock | Hands-on | Kit |
|---|---|---:|---:|---|
| Night before | Breakfast jar | 10 min per **batch of four** | 10 min | jar, spoon |
| Midday | Chicken & lentil bowl | 27 min | 8 min | saucepan, sieve, air fryer, bowl |
| Afternoon | Skyr, muesli & berries | 2 min | 2 min | bowl, shaker |
| Evening | Chicken thigh, potatoes & broccoli | 25 min | 8 min | air fryer, microwave bowl |

**One saucepan and two air-fryer runs a day.** Nothing else goes on the hob.

---

## 5. Week B (v3) — the plan

Four fixed meals, identical every day, no swap days. **No ingredient or quantity changed this round — every number in
this section is exactly as it was in v2.** What changed is the methods: the oven is gone, both cooked meals are
air-fryer jobs, and neither is batched (§2B, D26).

### Breakfast — smoked salmon bagel with eggs

| Ingredient | Amount | kcal | Protein | Carbs | Fat | Fibre |
|---|---:|---:|---:|---:|---:|---:|
| Sesame bagel | 85 g | 268 | 7.7 | 51.0 | 3.0 | 2.9 |
| Cream cheese (roomkaas) | 25 g | 73 | 1.7 | 0.7 | 7.0 | 0.0 |
| Smoked salmon | 50 g | 92 | 10.5 | 0.0 | 5.5 | 0.0 |
| Egg | 110 g | 157 | 13.9 | 0.8 | 10.4 | 0.0 |
| Cherry tomatoes | 70 g | 22 | 0.6 | 2.8 | 0.6 | 1.3 |
| Lemon juice (bottled) | 5 g | 1 | 0.0 | 0.1 | 0.0 | 0.0 |
| Semi-skimmed milk | 200 ml | 92 | 7.0 | 9.4 | 3.0 | 0.0 |
| **Total** | | **704** | **41.5** | **64.8** | **29.5** | **4.2** |

**Time and kit: 10 minutes, all of it hands-on. Toaster, one small pan, one plate.**
*Method:* eggs into a small pan of boiling water first — **6½ minutes soft-boiled** — and the bagel, halved, into the
toaster alongside. Cream cheese on both halves, smoked salmon over that, halved cherry tomatoes, a squeeze of lemon,
plenty of black pepper, dill if you have it. **The milk is a latte or a big coffee and it is not decoration** — see D15.
*If you would rather not have a pan out in the morning:* boil all fourteen eggs in one go on Sunday and eat them cold
and peeled. That drops breakfast to five minutes and no pan at all, at the cost of a hot egg.

### Lunch — chicken, edamame & sweet potato bowl
*Cooked fresh each day now, in the air fryer. The oven and the frying pan are both gone.*

| Ingredient | Amount | kcal | Protein | Carbs | Fat | Fibre |
|---|---:|---:|---:|---:|---:|---:|
| Chicken breast (raw) | 160 g | 170 | 36.0 | 0.0 | 2.9 | 0.0 |
| Edamame (frozen) | 128 g | 177 | 15.4 | 7.2 | 7.8 | 7.9 |
| Sweet potato (raw) | 160 g | 154 | 1.9 | 33.6 | 0.5 | 3.8 |
| Pepper strips (frozen) | 100 g | 29 | 1.0 | 4.7 | 0.3 | 1.6 |
| Olive oil | 4 g | 35 | 0.0 | 0.0 | 4.0 | 0.0 |
| Garlic | 5 g | 7 | 0.3 | 1.5 | 0.0 | 0.1 |
| **Total** | | **572** | **54.6** | **47.0** | **15.5** | **13.5** |

**Time and kit: 26 minutes on the clock, about 7 of them hands-on. One air-fryer basket, one bowl, a board and a knife.**

*Method, in order:*

1. **0:00** — sweet potato into 2 cm cubes, tossed with half the oil, smoked paprika and cumin. Into the air fryer,
   **200 °C for 10 minutes**.
2. **0:05** — dice the chicken while that runs; toss it with the rest of the oil, the crushed garlic and the same spices.
3. **0:12** — shake the basket, add the chicken and the frozen pepper strips, **14 minutes more at 200 °C**, shaking once.
4. **0:22** — frozen edamame straight from the bag into the basket for the last four minutes, so they stay bright.
5. **0:26** — into a bowl. Season hard — chipotle, lime, coriander. **Add no salt:** see §8.

**On the sweet potato and the storage rule.** 160 g is part of a potato, not a whole one. **Buy small ones — roughly
160–200 g each, seven of them** — and use one a day; that is the fresh route and it is why the shopping line says
~1120 g bought loose. **If the shelf only has big ones**, fall back to the v2 behaviour: cube and air-fry the week's
supply in two loads (Sunday ~640 g, Wednesday ~480 g, 200 °C for 18 minutes each), keep them in a box, and reheat 160 g
in the basket for the last 4 minutes with the edamame instead of starting at step 1. That version is 16 minutes a day.

### Snack — skyr, berries, almonds & dark chocolate

| Ingredient | Amount | kcal | Protein | Carbs | Fat | Fibre |
|---|---:|---:|---:|---:|---:|---:|
| AH Skyr 0% | 285 g | 177 | 31.4 | 11.4 | 0.6 | 0.0 |
| Berry mix (frozen) | 80 g | 55 | 0.8 | 10.4 | 0.2 | 4.2 |
| Almonds | 18 g | 104 | 3.8 | 1.6 | 9.0 | 2.2 |
| Dark chocolate 70% | 10 g | 54 | 0.9 | 3.1 | 3.9 | 1.4 |
| **Total** | | **390** | **36.9** | **26.5** | **13.7** | **7.8** |

**Time and kit:** 2 minutes. One bowl. No heat.
*Method:* skyr into a bowl; frozen berries straight from the bag; almonds roughly chopped and the chocolate broken up,
both scattered **on top**. Same rule as Week A — nothing stirred into the dairy (D7).

### Dinner — pork tenderloin, krieltjes & greens
*Quantities unchanged. Air fryer instead of an oven tray and a steamer; 25 minutes rather than 30.*

| Ingredient | Amount | kcal | Protein | Carbs | Fat | Fibre |
|---|---:|---:|---:|---:|---:|---:|
| Pork tenderloin (raw) | 128 g | 132 | 28.2 | 0.0 | 2.2 | 0.0 |
| Baby potatoes (krieltjes) | 160 g | 128 | 2.9 | 27.2 | 0.0 | 3.5 |
| Green beans (frozen) | 160 g | 56 | 3.2 | 7.2 | 0.2 | 6.4 |
| Broccoli (frozen) | 160 g | 54 | 4.5 | 6.4 | 0.6 | 4.2 |
| Olive oil | 5 g | 44 | 0.0 | 0.0 | 5.0 | 0.0 |
| Garlic | 5 g | 7 | 0.3 | 1.5 | 0.0 | 0.1 |
| Lemon juice (bottled) | 8 g | 2 | 0.0 | 0.2 | 0.0 | 0.0 |
| **Total** | | **424** | **39.1** | **42.5** | **8.0** | **14.2** |

**Time and kit: 25 minutes on the clock plus a 5-minute rest, about 7 hands-on. One air-fryer basket, one
microwaveable bowl, one plate.**

*Method, in order:*

1. **0:00** — krieltjes halved, tossed with the oil and crushed garlic. Air fryer, **200 °C for 10 minutes**.
2. **0:04** — rub the varkenshaas with mustard, smoked paprika or fennel seed while the potatoes start.
3. **0:10** — shake the basket, lay the pork on top, **13 minutes more at 200 °C**. **Take it out at 62 °C** — a cheap
   probe thermometer is the one gadget worth owning for this — and **rest it 5 minutes**. It should still be faintly pink.
4. **0:18** — green beans and broccoli from frozen into a bowl with a splash of water, covered, **7 minutes in the
   microwave**. 320 g of frozen vegetable is a lot for a microwave; stir it once at halfway.
5. **0:25** — slice the rested pork, lemon over everything.

*Storage:* a 450 g pack is two tenderloins and covers three and a half dinners. **Buy two packs, freeze one on
shopping day and move it to the fridge on Wednesday** — that way no raw meat sits in the fridge more than three days.

### Week B daily totals

| | Energy | Protein | Carbs | Fat | Fibre | Split |
|---|---:|---:|---:|---:|---:|---|
| **Every day** | **2090 kcal** | **172.0 g** | **180.8 g** | **66.6 g** | **39.8 g** | **34.2 / 36.0 / 29.8** |

### The day, as a timetable

| When | Meal | Clock | Hands-on | Kit |
|---|---|---:|---:|---|
| Morning | Smoked salmon bagel with eggs | 10 min | 10 min | toaster, small pan |
| Midday | Chicken, edamame & sweet potato bowl | 26 min | 7 min | air fryer, bowl |
| Afternoon | Skyr, berries, almonds & chocolate | 2 min | 2 min | bowl |
| Evening | Pork tenderloin, krieltjes & greens | 25 min + 5 rest | 7 min | air fryer, microwave bowl |

**One small pan and two air-fryer runs a day.** Week B is about 8 minutes a day more work than Week A, and all of it is
at breakfast.

---

## 6. Shopping and cost — Week A

**€71.98 per week** in food actually consumed (€63.51 excluding whey), or **€10.28 a day**.
The first shop is **€111.01** because pantry items come in multi-week packs.

| Section | Product | Buy | Weekly need | Per week | First shop |
|---|---|---|---:|---:|---:|
| Zuivel & eieren | Arla Skyr naturel 0% XL 1 kg | 2 x 1 kg | 1750 g | EUR 6.98 | EUR 7.98 |
| Zuivel & eieren | AH Magere kwark 500 g | 2 x 500 g | 980 g | EUR 2.92 | EUR 2.98 |
| Zuivel & eieren | AH Scharreleieren 12 stuks | 1 pack of 12 | 350 g | EUR 2.19 | EUR 3.75 |
| Zuivel & eieren | AH Halfvolle melk 1 L | 1 x 1 kg | 875 g | EUR 1.13 | EUR 1.29 |
| Vlees | AH Scharrel kipdijfilet (EUR 11.49/kg) | 1 x 770 g + 1 x 480 g | 1225 g | EUR 14.08 | EUR 14.73 |
| Vlees | AH Kipfilet (EUR 11.32/kg) | **2 x 600 g** | **1190 g** | **EUR 13.47** | **EUR 13.58** |
| Groente & fruit | AH Kruimige aardappelen 1 kg | 2 x 1 kg | 1050 g | EUR 1.35 | EUR 2.58 |
| Groente & fruit | AH Bananen tros | 1 x 840 g | 595 g | EUR 1.27 | EUR 1.79 |
| Groente & fruit | AH Wortelen 500 g | 1 x 500 g | 490 g | EUR 1.26 | EUR 1.29 |
| Groente & fruit | AH Gele uien 1 kg (~9 onions) | 1 x 1 kg | 770 g | EUR 0.99 | EUR 1.29 |
| Groente & fruit | AH Knoflook 2 bollen | 1 x 100 g | 35 g | EUR 0.30 | EUR 0.85 |
| Diepvries | AH Blauwe bessen 1 kg | 1 x 1 kg | 595 g | EUR 3.54 | EUR 5.95 |
| Diepvries | AH Broccoliroosjes 450 g | 3 x 450 g | 1050 g | EUR 3.48 | EUR 4.47 |
| Diepvries | Ardo Paprika reepjes 1 kg diepvries | 1 x 1 kg | 700 g | EUR 2.09 | EUR 2.99 |
| Diepvries | AH BASIC Gebroken sperziebonen 450 g | 2 x 450 g | 700 g | EUR 1.17 | EUR 1.50 |
| Voorraadkast | Whey protein (not AH - online, ~EUR 22/kg) | your usual tub | 385 g | EUR 8.47 | EUR 22.00 |
| Voorraadkast | AH Chiazaad 125 g | 1 x 125 g | 105 g | EUR 1.67 | EUR 1.99 |
| Voorraadkast | AH Terra Ongebrande amandelen 500 g | 1 x 500 g | 126 g | EUR 1.51 | EUR 5.99 |
| Voorraadkast | AH Terra Biologisch groene linzen 500 g | 1 x 500 g | 350 g | EUR 1.39 | EUR 1.99 |
| Voorraadkast | AH Tomatenpuree 200 g (hersluitbare tube) | 1 x 200 g | 175 g | EUR 1.04 | EUR 1.19 |
| Voorraadkast | AH Olijfolie extra vierge 500 ml | 1 x 458 g | 63 g | EUR 0.73 | EUR 5.49 |
| Voorraadkast | AH Volkoren havermout 500 g | 1 x 500 g | 280 g | EUR 0.42 | EUR 0.75 |
| Voorraadkast | AH Zilvervliesrijst 1 kg | 1 x 1 kg | 175 g | EUR 0.25 | EUR 1.45 |
| Voorraadkast | AH Krokante muesli naturel 1 kg | 1 x 1 kg | 112 g | EUR 0.23 | EUR 2.05 |
| Voorraadkast | **Gejodeerd keukenzout 500 g (Jozo or AH)** | 1 x 500 g | ~14 g | **EUR 0.03** | **EUR 1.09** |
| | **Total** | | | **EUR 71.98** | **EUR 111.01** |

**Not on this list, and not in the total: two supplements.** A 10 µg vitamin D tablet October to March (~€3 for six
months) and, new this round, **an omega-3 capsule every day, year-round** (~€0.10–0.15/day). Both are Etos/Kruidvat
items, not AH ones, and they are handled the way the whey is — priced separately so the grocery figure stays a
grocery figure. See D24 and §8.

### What changed on the list

| Change | Per week | First shop |
|---|---:|---:|
| Sardines/mackerel, 2 tins — **removed** (D23) | −€3.38 | −€3.38 |
| Kipfilet 900 g → **1190 g** (7 chicken lunches instead of 5) | +€3.28 | +€2.30 |
| **Iodised salt** added as a line, because it is now doing a job (D25) | +€0.03 | +€1.09 |
| **Net** | **−€0.06** | **+€0.01** |

That is the whole cost story: **removing the fish paid for the extra chicken almost exactly.** €72.04 becomes €71.98.

### Zero-waste and zero-leftover arithmetic — Week A

- **Chicken breast:** 1190 g against two 600 g packs. **10 g spare** — the tightest line on the list, and the reason
  the portion is 170 g and not 180. At 180 g you would need 1260 g, which is a third pack for 60 g of chicken.
- **Lentils:** weighed out of a 500 g bag, 350 g a week. The bag lasts 1.4 weeks and closes.
- **Pepper strips:** 700 g out of a 1 kg frozen bag. No half peppers, ever.
- **Tomato purée:** 175 g out of a 200 g resealable tube.
- **Bananas:** five whole ones — three into the Sunday four-jar batch, two into the Wednesday three-jar batch.
- **Onions:** one whole onion per dinner, seven out of a 1 kg net; the rest keep in the cupboard for weeks.
- **Carrots:** one 500 g bag, all of it chopped on Sunday and kept in water.
- **Eggs:** 7 out of a box of 12; the other 5 carry into next week.
- **Skyr:** 2 × 1 kg tubs = 8 portions for 7 days. The spare is a serving, not a scraping.
- **Kwark:** 2 × 500 g tubs = 1000 g against 980 g needed.
- **Kipdijfilet** leaves 25 g, which goes in the freezer with the portioned bags.
- Everything else is frozen, dry, or a root vegetable that keeps for weeks.

**There is now nothing tinned in Week A at all.** The sardines were the last tin.

### On the chicken lines

AH does not sell kipfilet or kipdijfilet loose — they come in fixed packs (kipfilet 300 g and 600 g, kipdijfilet ~480 g
and 770 g), so the portions are set so that the weekly need lands on whole packs. **Kipfilet is now two 600 g packs with
10 g spare; kipdijfilet is 770 g + 480 g with 25 g spare.** The *first shop* column is the real till price of whole
packs; the *per week* column is only what you eat.

---

## 7. Shopping and cost — Week B

**€81.38 per week**, or **€11.63 a day**. First shop **€104.25**.

| Section | Product | Buy | Weekly need | Per week | First shop |
|---|---|---|---:|---:|---:|
| Bakkerij | AH Sesam bagels 4 st | 2 x 340 g | 595 g | EUR 3.48 | EUR 3.98 |
| Zuivel & eieren | AH Skyr IJslandse stijl 1 kg | 2 x 1 kg | 1995 g | EUR 5.97 | EUR 5.98 |
| Zuivel & eieren | AH Scharreleieren 12 stuks | 2 pack of 12 | 770 g | EUR 4.38 | EUR 7.50 |
| Zuivel & eieren | AH Verse roomkaas naturel 200 g | 1 x 200 g | 175 g | EUR 2.27 | EUR 2.59 |
| Zuivel & eieren | AH Halfvolle melk 1 L | 2 x 1 kg | 1400 g | EUR 1.81 | EUR 2.58 |
| Vlees & vis | AH Kipfilet (EUR 11.32/kg) | 2 x 600 g | 1120 g | EUR 12.67 | EUR 13.58 |
| Vlees & vis | AH Varkenshaas 2 st (450 g) | 2 x 450 g | 896 g | EUR 11.95 | EUR 12.00 |
| Vlees & vis | Olav's Gerookte zalmfilet 200 g | 2 x 200 g | 350 g | EUR 10.48 | EUR 11.98 |
| Groente & fruit | AH Oranje zoete aardappel (EUR 3.39/kg) | ~1120 g | 1120 g | EUR 3.80 | EUR 3.80 |
| Groente & fruit | AH Krieltjes 500 g | 3 x 500 g | 1120 g | EUR 2.44 | EUR 3.27 |
| Groente & fruit | AH Cherrytomaten 250 g | 2 x 250 g | 490 g | EUR 2.14 | EUR 2.18 |
| Groente & fruit | AH Knoflook 2 bollen | 1 x 100 g | 70 g | EUR 0.60 | EUR 0.85 |
| Diepvries | AH Terra Gepelde edamame boontjes 450 g | 2 x 450 g | 896 g | EUR 4.96 | EUR 4.98 |
| Diepvries | AH Broccoliroosjes 450 g | 3 x 450 g | 1120 g | EUR 3.71 | EUR 4.47 |
| Diepvries | AH Zakje met zomerfruit 1 kg | 1 x 1 kg | 560 g | EUR 3.11 | EUR 5.55 |
| Diepvries | Ardo Paprika reepjes 1 kg diepvries | 1 x 1 kg | 700 g | EUR 2.09 | EUR 2.99 |
| Diepvries | AH BASIC Gebroken sperziebonen 450 g | 3 x 450 g | 1120 g | EUR 1.87 | EUR 2.25 |
| Voorraadkast | AH Terra Ongebrande amandelen 500 g | 1 x 500 g | 126 g | EUR 1.51 | EUR 5.99 |
| Voorraadkast | AH Reep extra puur 72% 100 g | 1 x 100 g | 70 g | EUR 1.11 | EUR 1.59 |
| Voorraadkast | AH Olijfolie extra vierge 500 ml | 1 x 458 g | 63 g | EUR 0.76 | EUR 5.49 |
| Voorraadkast | AH Citroensap 200 ml | 1 x 200 g | 91 g | EUR 0.30 | EUR 0.65 |
| | **Total** | | | **EUR 81.38** | **EUR 104.25** |

### Zero-waste and zero-leftover arithmetic — Week B

- **Edamame:** 2 × 450 g frozen bags = 900 g against 896 g needed. Scoop and reseal.
- **Varkenshaas:** 2 × 450 g packs = 900 g against 896 g. Freeze one pack on shopping day.
- **Skyr:** 2 × 1 kg = 2000 g against 1995 g.
- **Smoked salmon:** 2 × 200 g = 400 g against 350 g. The 50 g over is one spare breakfast's worth.
- **Cherry tomatoes:** 2 × 250 g = 500 g against 490 g — whole fruit, no cut face.
- **Bagels:** 2 packs = 8, you eat 7. Freeze five on shopping day; the eighth carries over.
- **Sweet potato:** bought loose, ~1.1 kg. **Pick seven small ones, 160–200 g each — one a day.** If the shelf only
  has big ones, cube and air-fry the week's supply in two loads instead (see §5).
- **Pepper strips, green beans, broccoli, berries:** all frozen, all measured out of the bag.
- **Chicken:** 2 × 600 g packs against 1120 g needed; the 80 g goes in the freezer.
- **Lemon juice:** 91 ml out of a 200 ml bottle that lasts a month.
- Everything else is pantry or keeps for weeks.

**Nothing on this list needs babysitting.** The three fresh-and-perishable lines — chicken, varkenshaas and smoked
salmon — are all frozen on shopping day and moved down on Wednesday, so nothing opened sits more than about three
days. That was not true of the v1 list, which relied on rucola, cut avocado and an opened tin of beans.

### Where the €81.38 goes

Three proteins are €35.10 of it — smoked salmon €10.48, chicken €12.67,
pork €11.95 — which is 43 % of the week. Everything else is already on the cheapest
credible line: AH BASIC green beans, AH own-brand skyr at €2.99/kg rather than Arla's €3.99, Ardo frozen pepper strips
at €2.99/kg rather than €6.19 for fresh, AH Terra edamame and almonds, and Olav's smoked salmon at €29.95/kg rather
than AH's €39.95.

**If you want it under €75:** drop the smoked salmon to every other day and put a second egg in its place on the off
days — about €5, and it barely moves the protein. Switching the edamame to dry lentils saves another €3.40 but makes
Week B's lunch a near-copy of Week A's.

**A note on the bagels.** The AH Excellent Meergranen bagel used in v1 has been delisted; AH now stocks only Sesam
(€1.99) and Naturel (€1.39). Sesam is the better of the two here — more fibre (3.4 g vs 2.5) and noticeably less salt
(0.88 g/100 g vs 1.4) — but it is still well below the meergranen's 7.2 g, which is why the frozen vegetables at
dinner went up to 160 g each.

---

## 8. Micronutrients

**Both weeks are daily figures now** — Week A's fish days are gone (D23), so every day of both weeks is identical and
there is nothing left to average.

| Nutrient | Week A | % RI | Week B | % RI | Reference intake |
|---|---:|---:|---:|---:|---|
| Calcium | 1397.6 | 147 % | 1201.7 | 126 % | 950 mg |
| Iron | 16.3 | 148 % | 17.1 | 155 % | 11 mg |
| Magnesium | 570.0 | 163 % | 527.8 | 151 % | 350 mg |
| Potassium | 5263.0 | 150 % | 5539.2 | 158 % | 3500 mg |
| Zinc | 15.2 | 162 % | 14.4 | 153 % | 9.4 mg |
| Selenium | 165.7 | 237 % | 179.0 | 256 % | 70 ug |
| Iodine | 147.3 | 98 % | 189.2 | 126 % | 150 ug |
| Vitamin A | 921.8 | 123 % | 1664.3 | 222 % | 750 ug RAE |
| Vitamin C | 283.5 | 258 % | 326.1 | 296 % | 110 mg |
| Vitamin D | 1.2 | 12 % | 9.0 | 90 % | 10 ug |
| Vitamin E | 14.0 | 108 % | 16.0 | 123 % | 13 mg |
| Vitamin K | 219.9 | 314 % | 276.4 | 395 % | 70 ug |
| Thiamin (B1) | 2.0 | 182 % | 2.7 | 249 % | 1.1 mg |
| Riboflavin (B2) | 3.5 | 217 % | 3.5 | 218 % | 1.6 mg |
| Niacin (B3) | 87.8 | 549 % | 73.0 | 456 % | 16 mg NE |
| Vitamin B6 | 4.5 | 265 % | 4.7 | 276 % | 1.7 mg |
| Folate | 646.6 | 196 % | 827.9 | 251 % | 330 ug |
| Vitamin B12 | 5.7 | 142 % | 6.0 | 149 % | 4 ug |
| Choline | 657.7 | 164 % | 873.9 | 218 % | 400 mg |
| Omega-3 EPA+DHA | **37.2** | **15 %** | 853.3 | 341 % | 250 mg |
| Sodium | 755 | — | 1686 | — | < 2000 mg (WHO ceiling) |

Both columns are now daily figures — Week A has no fish days left to average over.

**How the Week A column was produced, and how much to trust it.** The v4 figures were kept and the sardine-to-chicken
swap applied as a per-nutrient delta, using USDA values for canned sardines in oil (drained, with bone) and raw
chicken breast. That is the *opposite* of what §9 says to do when a whole basis changes — but this is a single
one-ingredient substitution, not a rebase, and both weeks still sit on the same underlying database. **Treat the moved
rows as good to about ±10 %**, which is the same honesty the rest of this table already carries. The rows that moved
by more than a rounding error are calcium (−107 mg, the sardine bones), B12 (−2.4 µg), selenium, iodine, vitamin D and
omega-3; niacin and B6 went *up*, because chicken carries more of both than sardines do.

### What to actually do about this

**Week A: omega-3 EPA+DHA, 15 % — this is the real cost of dropping the fish, and it needs a capsule.**
338 mg/day becomes about 37. Nothing left in the week supplies EPA or DHA in any quantity: chicken and eggs carry
traces, dairy essentially none. **The 15 g of chia at breakfast is not a substitute** — chia is ALA, and the reference
here is specifically EPA+DHA, which humans convert ALA into at under 8 %. So: **a fish-oil or algae capsule giving
250–500 mg of combined EPA+DHA a day, every day, about €0.10–0.15.** Algae oil costs more and is the option if you
want it without the fish burps. This is the single most consequential line in this section — everything else on the
list is a margin, this one is a reference not met. **Week B needs none of this: it reads 341 % from the smoked salmon.**

**Week A: iodine, 98 % — and iodised salt fixes it for a cent (D25).**
The sardines were carrying ~9 µg/day. What replaced them is sodium headroom: Week A now sits at **755 mg before you
season anything**, against a 2000 mg ceiling. Dutch gejodeerd keukenzout carries ~25 µg of iodine per gram.
**Half a gram to a gram a day — a pinch at dinner and a pinch in the lunch bowl — puts iodine at 107–115 % and sodium
at 950–1150 mg.** Buy the iodised box, not sea salt or fleur de sel, which mostly are not iodised.
**Do not do this on Week B**, which is at 1686 mg already and covers iodine at 126 % from the fish and dairy.

**Week A: vitamin D, 12 % — halved, and now clearly a winter tablet rather than a maybe.**
The sardines were 1.3 µg of the old 2.5. The Netherlands sits at 52°N, where skin synthesis is effectively zero
**October to March**; in that window a 10 µg (400 IU) tablet is worth taking, ~€3 for six months at Etos or Kruidvat.
April to September, if you get outside at all, your skin still covers this. The reference itself is contested — the
Gezondheidsraad says 10 µg, EFSA's adequate intake is 15. **Week B reads 90 %, so the tablet applies to both weeks in
winter; Week A is now the weaker of the two by a wide margin.**

**Week A: calcium 147 % and B12 142 %, both down but neither in trouble.** Sardine bones were ~107 mg/day of calcium
and the fish ~2.4 µg/day of B12. Skyr, kwark and milk carry the rest comfortably.

**Week A: vitamin E, 108 %** — the 18 g of almonds (D10) is still what keeps this over the line.

**Week B: sodium, 1686 mg** against the WHO ceiling of 2000 mg. Two ingredients account for ~900 mg: smoked salmon
(2.98 g salt/100 g on Olav's label) and the bagel. **So: add no salt anywhere in Week B.** If you want real headroom,
AH's own gerookte zalm is 2.5 g salt/100 g instead of Olav's 2.98 — about 95 mg/day less, for €4 more a week.

**Week B: vitamin D, 90 %** — the cost of D19/D20, and unchanged this round.

**Both weeks: zinc and iron are less comfortable than the percentages suggest.** EFSA's zinc reference is not a
single number — it runs from 9.4 mg/day at low phytate intake to **16.3 mg at high**. Both weeks are legume-,
wholegrain- and nut-heavy, realistically 800–1500 mg of phytate a day, so the applicable reference is nearer the
top of that range. Read Week A's 15.2 mg and Week B's 14.4 mg as *adequate*, not *abundant*.
The same logic applies to iron: it is almost entirely non-haem here, alongside a lot of calcium, both of which
inhibit absorption. Neither is a problem for a healthy man with no losses; neither has the headroom the bars imply.

**Both weeks: iodine is the least reliable figure in the whole table** — almost no food database carries it. Week A's
98 % is now an instruction (season with iodised salt) rather than a worry.

### The two supplements, in one place

| | What | When | Cost | Why |
|---|---|---|---|---|
| **Omega-3** | Fish-oil or algae capsule, 250–500 mg EPA+DHA | **Week A only, every day, year-round** | ~€0.10–0.15/day | The sardines are gone (D23/D24). Week B is at 341 % without one. |
| **Vitamin D** | 10 µg (400 IU) tablet | **Both weeks, October to March** | ~€3 per six months | 52°N, no skin synthesis in winter. Week A is at 12 %, Week B at 90 %. |

---

## 9. Data provenance and corrections

Nutrient values come from AH product labels, NEVO and USDA FoodData Central. Prices were read from
live ah.nl product pages on **19 August 2026**.

**Two things about this round you need to know before you trust a number:**

1. **The v2 calculation scripts were not in the project folder,** so the micronutrient database behind §8
   had to be rebuilt from USDA FoodData Central, NEVO, AH labels and the NICE iodine table.
   The obvious move — protect Week A's published numbers by applying the spinach-for-green-beans change as a
   *delta* against the old totals — was tried and rejected. It produces a Week A column and a Week B column
   on **different bases**, sitting in the same table. Most visibly, v2's niacin figure was preformed niacin
   while the rebuilt database is niacin *equivalents*: on the delta basis Week A read 274 % against Week B's
   486 %, when in fact Week A has slightly *more* niacin than Week B. **Both weeks are now computed from one
   database.** If you ever rebuild this, do not mix bases to protect continuity — say the numbers moved.

   The cost of that is that several Week A figures move against the version you already had. The
   significant ones, all in the direction of being more correct:

   | Nutrient | v2 published | Now | Why |
   |---|---:|---:|---|
   | Niacin | 44.4 mg (278 %) | 82 mg NE (515 %) | v2 was preformed niacin against an NE reference |
   | Sodium | 1372 mg | 872 mg | v2's chickpea row imported 246 mg/100 g of brine AH's tins do not contain |
   | Omega-3 EPA+DHA | 458 mg (183 %) | 338 mg (135 %) | canned-fish row re-derived |
   | Folate | 507 µg (154 %) | 648 µg (196 %) | rebuilt basis, plus the spinach change |
   | Vitamin D | 3.2 µg (32 %) | 2.5 µg (25 %) | rebuilt basis |
   | Vitamin A | 1490 µg (199 %) | 927 µg (124 %) | mostly the spinach removal |

   Nothing here changes a conclusion. Vitamin D was already the one gap and still is; everything else
   still clears its reference.

2. **Week A's macro database is frozen at the v2 appendix values.** Every macro figure you already
   had reproduces exactly (this was verified meal by meal before anything was changed). New foods use
   the AH label. That means Week A and Week B occasionally use slightly different figures for the
   same food — for example Week A's chickpea row is the USDA canned-drained value inherited from v2
   (130 kcal, 6.5 g fibre) while AH's own label says 115 kcal and 4.6 g fibre. Neither is wrong;
   they are different measurement bases. It does not threaten any target — Week A clears 30 g of
   fibre by 15 g either way.

**Corrections made this round:**

| Item | Was | Corrected to | Why it mattered |
|---|---|---|---|
| Chickpeas, drained weight per 400 g tin | 240 g | **265 g** | AH prints *uitlekgewicht 265 g*; four tins are 1060 g, not 960 g. Broke the zero-waste claim. |
| Chickpeas, sodium | 246 mg/100 g (USDA, brine-packed) | **~10 mg** | AH Terra tins are packed in water, *zout 0 g*. Week A's sodium was overstated by ~370 mg/day. |
| Niacin basis | preformed niacin vs an NE reference | **all niacin equivalents** | Week A read 274 % when it is 515 % |
| Salmon vitamin A | 58 (the USDA **IU** figure) | **10 µg RAE** | A unit error sitting in the µg RAE column |
| Multigrain bagel, B-vitamins / folate / calcium | USDA *enriched* US bagel | **unenriched values** | Dutch bread flour is not fortified with folic acid or B-vitamins; Week B's folate was ~70 µg high |
| Rocket, available carbohydrate | 0 g (AH prints 0) | **2.1 g** (USDA) | Trivial at 12 g/day, but wrong |
| AH Scharrel kipdijfilet | €9.99/kg | **€11.49/kg** | Price moved; +€1.79 on price alone |
| Almonds | AH 450 g, €15.53/kg | **AH Terra 500 g, €11.98/kg** | A cheaper own-brand line exists |
| Chicken and peppers in the cost model | charged by the gram, "sold loose" | **whole packs / whole peppers** | Understated the first shop by ~€8 and hid the pack surplus |
| Eggs in the cost model | charged by the gram | **charged per egg** | Week A and Week B now both read €2.19 for 7 eggs |
| Batch-cook schedule | both fish bowls in the Wednesday batch | **one in each batch** | The old schedule could not produce 5 chicken + 2 fish |
| Week B bagel | AH Excellent Meergranen | **AH Sesam bagels** | The meergranen line is delisted — it exists on ah.nl only as a March 2024 recall notice |
| Week B dinner | frozen ASC salmon fillet | **AH Varkenshaas** | Cost, and you asked for it — see D19 |
| Both weeks, peppers | fresh red paprika | **Ardo frozen strips** | Storage rule (§2A) and −€2.24/week |
| Week A legume | AH Terra kikkererwten, tin | **AH Terra Bio groene linzen, dry** | Storage rule and −€2.56/week |
| Week B legume | AH Terra zwarte bonen, tin | **AH Terra gepelde edamame, frozen** | Storage rule |
| Tomato purée | 140 g tin | **200 g resealable tube** | Storage rule; AH's own tin says *"niet in geopend blik"* |
| Week A lunch protein | 5 × chicken + 2 × sardines | **7 × chicken** | You asked for one protein per week (D23) |
| Week A chicken breast | 180 g/lunch | **170 g/lunch** | 7 × 170 g = 1190 g lands on two 600 g packs; 180 g needed a third |
| All cooking methods | oven, frying pan, steamer, batch-cooked twice a week | **air fryer + microwave, cooked fresh daily** | The kitchen rule, §2B |
| Week A micronutrients | v4 weekly averages | **daily figures, sardine row swapped for chicken** | Applied as a delta — see the caveat in §8 |

**One method note about this round (v5).** §9 point 1 above says: *do not mix bases to protect continuity.* The Week A
micronutrient column in §8 was nonetheless produced by applying the sardine-to-chicken change as a **delta** against
the v4 totals rather than by rebuilding. This is a deliberate and much narrower exception: it is one ingredient
swapped for another *inside the same database*, not two databases in the same table, and the v2-era calculation
scripts are still not in the project folder. The USDA values used for the delta are canned sardines in oil (drained,
with bone) and raw skinless chicken breast. **The rows that moved should be read as good to about ±10 %.** If you ever
do rebuild the scripts, this is the first thing to recompute properly. The macro figures are unaffected — those were
recalculated from the appendix in full.

**Three conservatisms worth knowing about,** all cases where the AH label and the reference databases
disagree and the AH figure was used because it is what is printed on the packet you will hold:

- **Green bean fibre** is AH's 4.0 g/100 g; USDA says 2.6 and NEVO 2.0. At 100–160 g a day that is worth
  1.5–2.5 g of the fibre total in each week.
- **Lentil fibre** is the AH Terra label's 18 g/100 g dry, which sits at the generous end of the published range
  for green lentils (USDA gives 10.7). At 50 g a day that is up to 3.6 g of Week A's total.
- **The sesame bagel's B-vitamins, folate, iron and calcium** are cut back from the USDA *enriched* US bagel,
  because Dutch bread flour is not fortified with folic acid or B-vitamins.
- The old chickpea row is no longer used (D17), so the 130-vs-115 kcal discrepancy between the inherited USDA
  figure and AH's label is now moot.

Two further caveats on the database itself: the whey row is a generic profile with no specific product
behind it (it contributes ~275 mg/day of Week A's calcium, so check your tub), and the micronutrient rows
for AH Skyr and krieltjes are the generic skyr and potato rows — only their macros and sodium are AH's.

**Caveat that applies to the whole micronutrient table:** figures for whole foods swing 10–20 % with
variety, season, storage and cooking method. Read the percentages as "comfortably clear" or
"borderline", never as precise. The macro figures are much more reliable.

---

## 9A. The app — `index.html`

Added 20 August 2026. One file, ~62 KB, no build step, no dependencies, no network requests. Open it in a browser
and it works; put it in a repo and GitHub Pages serves it as-is.

**Structure.** A sticky header carries the **Week A / Week B toggle** and the day's headline figures, and stays
visible on every tab. A bottom tab bar carries the four views:

| Tab | What it is for | Contents |
|---|---|---|
| **Cook** | one meal, at the counter | meal picker (auto-set by clock, D29) · ingredients as large rows · method as timed steps · step timer |
| **Week** | review and planning | the day at a glance · all four meals (tap one to jump to Cook) · the prep schedule |
| **Shop** | the aisle | tick-off list with progress, saved per week · weekly ⇄ first-shop price toggle |
| **Info** | reference | micronutrients · supplements · A-vs-B comparison · what keeps · notes on the numbers |

**State that persists** (via `localStorage`, wrapped in `try/catch` so the app degrades to an unremembered state
rather than breaking): the selected week, the shopping ticks **per week**, and the weekly/first-shop price choice.
Ticking Week A's list does not touch Week B's.

**The step timer.** On Week A lunch and dinner and Week B lunch and dinner — the meals whose steps carry `0:00`-style
labels — a **Start** button runs a clock, highlights the step that is currently due, greys out the finished ones and
beeps (WebAudio, no audio file) each time the active step changes. Breakfast and the snack have unlabelled steps and
are simply numbered, with no timer.

**iOS home screen.** `apple-mobile-web-app-capable` gives full screen with no Safari chrome,
`apple-mobile-web-app-title` sets the name, and `apple-touch-icon` points at an inlined PNG. **Add to Home Screen
only works from Safari**, not Chrome.

**To publish:** drop `index.html` in a repo → Settings → Pages → deploy from branch, root → open the URL in Safari →
Share → Add to Home Screen.

**To change the plan:** edit the `DATA` object at the top of the `<script>` (D31). Nothing else in the file needs to
be touched to change a meal, a quantity, a price, a method step or a micronutrient row.

---

## 9B. The product registry — `products.json`

Added 25 August 2026, because the plan is costed to the cent off prices captured on a single day and had no way
to tell when that stopped being true.

**What it is.** One JSON file listing all 37 products the two weeks buy, each with its Albert Heijn product ID
and URL, the pack size, the price the plan was **costed on** (`plan_price`, 19 Aug 2026) and the price the shop
**actually showed** at the last check (`price`, with `checked`). The gap between those two fields is the entire
point: it is the signal to re-cost.

**It is not loaded by the app.** `index.html` does not fetch it and does not know it exists. It is a maintenance
artefact, so it costs the app nothing in size or load time and cannot break offline use.

**The join is the product name.** `products.json`'s `key` is character-for-character the name used in
`DATA[week].shop` and in `ZONE_OF`. If you rename a product in one place and not the other, the registry no
longer matches — that is worth a check whenever a product changes.

**How to refresh.** ah.nl product pages are readable and return title, pack size, price, unit price, availability
and whether a Bonus is running. Walk the `url` fields, compare against `plan_price`, and report the gaps. Prices
are the cheap part; **`status` and `pack` are the ones that quietly invalidate the plan** — a product going
`store-only`, being delisted, or changing pack size breaks the zero-waste arithmetic in a way a price never does.
That is what happened to the Excellent Meergranen bagel (§7).

**Whey protein is in the registry with a null URL.** It is bought online, not at AH. There is nothing to check;
update it by hand when reordering.

### First refresh — 25 August 2026 (six days after costing)

Thirty-two of thirty-six AH products were unchanged. Four moved and two flagged something other than price:

| Product | Costed at | Now | Note |
|---|---|---|---|
| AH Knoflook 2 bollen | €0.85 | **€1.45** | +71 %. The only meaningful rise. Hits both weeks. |
| AH Bananen tros | €1.79 | €1.49 | Week A only |
| Gejodeerd keukenzout 500 g | €1.09 | €0.69 | Week A only, negligible at 0.5–1 g/day |
| AH Zilvervliesrijst 1 kg | €1.45 | €1.42 | Rounding |
| AH Oranje zoete aardappel | €3.39/kg | €3.49/kg | A real rise. An earlier check read €2.54 with a 25 % Bonus — **that was wrong**, see below. |
| AH Scharreleieren 12 stuks | — | — | **Now "Alleen in de winkel"** — store-only, no longer orderable online |

**Net effect: Week A €71.96 → €71.94. Week B €81.41 → €81.95.** **Neither week needs re-costing.** Garlic rising 71 % moves a week by 21–42 cents because a bulb is a
rounding error in a €72 shop.


### On Bonus detection — why the badge is not the signal (25 Aug 2026)

Peter asked whether a weekly check could flag products that are **in de Bonus**, AH's weekly sale, and whether a
cheaper alternative on sale could be suggested. Three things were established before building anything:

1. **AH Bonus weeks run Monday to Sunday.** The current one is 24–30 August; the next week's offers become
   visible on the Thursday before. So a weekly check is the right cadence, and **Monday morning is the right slot**.
2. **The Bonus catalogue is not machine-readable.** `ah.nl/bonus` renders its offers client-side; fetching it
   returns a shell with "Geen producten gevonden" and no products. So the check **cannot browse for deals**. It can
   only price products it already knows the URL of — which means any substitution feature needs a **pre-named
   candidate list per product**, not open-ended search.
3. **The Bonus badge itself is unreliable, and this was caught the hard way.** The first registry pass reported
   the sweet potato at €2.54/kg on a 25 % Bonus. A direct re-read of the same URL minutes later showed €3.49/kg
   and no promotion at all — the promo block belonged to a *related* product in a recommendation carousel. Product
   pages also carry **no promotion validity dates**, and AH's **"Prijsfavoriet"** label is a permanent low price,
   not a Bonus, which is a second easy misread. Both other flagged movers (garlic, bananas) *were* confirmed by
   direct re-read, so the price readings are sound; it is specifically the promo attribution that is fragile.

**The conclusion: use the price, not the badge.** `plan_price` is already recorded for every product, so a
product priced below it this week is on offer — whatever AH calls it — and that signal is robust, dated, and
needs no promo parsing. A Bonus chip driven by badge-scraping would be wrong in the aisle often enough to be
worse than nothing. **This is the reason the registry stores `plan_price` alongside `price`.**

**One pack-size discrepancy worth watching:** the varkenshaas page says **ca. 480 g**, and Week B's arithmetic
assumes 450 g per pack. It is a variable-weight vacuum pack, so it will not be exactly either. That is ~60 g of
pork a week unaccounted for — not a waste problem (it freezes), but it means "used up exactly this week" in the
Week B list is optimistic.

---


### D33 — Price checks are on demand, and substitution is fenced (25 Aug 2026)

**Cadence: on demand, not scheduled.** Peter's decision. No weekly job, no notifications, no GitHub Action, and
**no Bonus chip in the app** — the app stays a static offline file with no network calls. When he asks, the check
runs against `products.json` and **reports only what moved**; quiet weeks produce nothing.

This also settles the question §9B raised: since nothing has to reach the app automatically, the whole
deploy problem disappears. `products.json` is read by a person, not by the page.

**Substitution is allowed only where it cannot break anything.** Every product now carries `swappable`.
**Ten of thirty-seven are fenced off** (`swap_blocked_because`), and the reasons are the plan's own constraints,
not taste: chicken breast and thigh (pack-size arithmetic — 170 g × 7 lands on two 600 g packs), varkenshaas,
the tomato purée tube (the storage rule, §2A), the sesame bagel (chosen on fibre and salt, not price), the
smoked salmon (sodium-capped — only swap *upward*), sweet potatoes (must be small ones), eggs (portion sizes),
and the edamame. **Never propose a swap on price alone for those.**

**What the first substitution sweep actually found: almost nothing, because the plan is already at the cheap end.**
Six safe categories were searched. Four had no cheaper qualifying option at all — frozen blueberries, frozen
broccoli, unroasted almonds and 70 %+ dark chocolate were each the cheapest thing in their category. That result
is recorded per product in `alternatives_checked` so it is not researched again.

Two real findings:

| | Now | Alternative | Effect |
|---|---|---|---|
| Olive oil | AH extra vierge 500 ml, €10.98/L | Same oil, **1 L bottle** (wi58043) €9.69/L | 12 % less, zero risk |
| | | AH **BASIC** 1 L (wi162598) €4.89/L | 55 % less, but the budget tier — a taste call |
| Skyr (Week A) | Arla XL 1 kg €3.99 | **AH Skyr IJslandse stijl** 1 kg €2.99 | **~€1.75/week** — the biggest safe saving there is |

And one rejection worth keeping, as a worked example of why the fence exists. **Asian choice Edamame 500 g at
€3.98/kg looks 28 % cheaper than AH Terra's €5.53/kg.** Its page never says *gepeld*, and its label reads
**10 g protein and 0 g fat per 100 g** against AH Terra's 12.0 g and 6.1 g. Shelled soybeans cannot be 0 g fat —
so it is either in-pod, which roughly halves the edible yield and would quietly cost Week B ~15 g of protein a
day, or the label data is wrong. **Rejected.** A price-only comparison would have taken it.

**Realistic ceiling on the whole idea: about €2/week**, and €1.75 of that is the skyr swap, which §6's shop
notes already suggested before any of this existed. Worth knowing; not worth automating.

---

## 10. Change log

**v2 → v3 (Week A).** Spinach removed on taste/texture grounds (D9); green beans in at the same 100 g.
Five knock-on changes:

1. **Chickpeas 137 → 151 g** — a zero-waste correction, not a preference (D11).
2. **Almonds 10 → 18 g** — vitamin E margin (D10).
3. **Chicken thigh 180 → 170 g** and **breast held at 180 g** — so both land on whole AH pack sizes.
4. **Dinner potato 150 → 165 g** — this closes old open question 3.
5. **Rice 30 → 25 g, banana 100 → 90 g, muesli 20 → 16 g** — paying for the added calories.

Net effect on the day: **2175.9 kcal at 39.6/35.4/24.9** against v2's 2165 kcal at 40.1/35.1/24.8 —
the same plan, marginally bigger, with green beans in it. Cost **€72.04, up €1.09**.
Separately, all Week A micronutrient figures were recomputed on the rebuilt database (§9), so several of
them differ from v2 for reasons that have nothing to do with the spinach.

**Week B v1.** Four fixed meals: a smoked-salmon bagel with egg and avocado; a chicken, black bean and sweet potato
bowl; skyr with berries, walnuts and dark chocolate; and a roast salmon fillet with krieltjes and greens.
2081 kcal, 163 g protein, 42 g fibre, €88.95/week. Cleared vitamin D at 237 %.

---

**v3 → v4 (Week A) and v1 → v2 (Week B): the storage round.**

A new hard constraint (§2A): no ingredient may leave a part-portion or spoil before it is used. Plus: no rucola,
and Week B's salmon cut back.

*Week A:* tinned chickpeas → 50 g dry green lentils (D17); fresh peppers → frozen strips (D18); tomato purée tin →
resealable tube; half an onion → a whole one; bananas specified as five whole ones split across the jar batches;
carrots as one bag chopped Sunday and kept in water. Rice holds at 25 g, thigh to 175 g, potato back to 150 g.
**2176 kcal at 39.6/35.4/24.9, €72.04 — €3.49 cheaper than v3.** Folate roughly doubles on the lentils;
iodine falls to 103 %.

*Week B:* the salmon fillet dinner becomes **roast pork tenderloin** (D19) — €7.57 off the week and protein *up*
from 163 g to 172 g, because varkenshaas is 103 kcal per 22 g of protein against the fillet's 179 per 20.
Breakfast smoked salmon 57 → 50 g; avocado, rucola and capers out; one egg → two; fresh lemons → bottled juice;
tinned black beans → frozen edamame (D21); walnuts → almonds (D22); the delisted meergranen bagel → AH Sesam, whose
lower fibre is why the frozen vegetables at dinner went to 160 g each.
**2090 kcal at 34.2/36.0/29.8, €81.38.** Fat share down from 33 % to 30 %.
**The cost: vitamin D falls from 237 % to 90 %** (D20).

---

**v4 → v5 (Week A) and v2 → v3 (Week B): the cooking round.**

Two new constraints, neither of them nutritional. **One protein per meal slot** — Week A's twice-weekly tin of
sardines is gone and lunch is chicken seven days a week (D23). And **the kitchen rule** (§2B): nothing over 30 minutes
including prep, air fryer and microwave only, one pan a meal, cooked fresh on the day.

*Week A:* chicken breast 180 → **170 g**, so seven lunches land on two 600 g packs. Lunch and dinner both rewritten for
the air fryer; the two batch-cooking sessions are gone; the boiled egg now goes into the lentil pan for its last eight
minutes and the tomato purée into the drained lentils rather than the chicken pan.
**2165 kcal at 39.4/35.6/25.0, 205 g protein, 45 g fibre, €71.98** — €0.06 cheaper, because removing the two tins paid
for the extra chicken almost exactly.
**The cost is omega-3: EPA+DHA falls from 338 mg (135 %) to ~37 mg (15 %)**, and vitamin D from 25 % to 12 % (D24).
Iodine slips to 98 % and is fixed with iodised salt, which the 755 mg sodium figure now has ample room for (D25).
Calcium 158 → 147 % and B12 202 → 142 %, neither in trouble.

*Week B:* **no ingredient or quantity changed — 2090 kcal, 172 g protein, €81.38, all identical to v2.** Lunch and
dinner rewritten for the air fryer, both cooked fresh; the sweet potato is now bought as seven small ones rather than
roasted in two batches, with the batch route kept as a documented fallback (D26).

Ahead-of-time work across the week drops from ~80 minutes to ~30, and the longest single meal from 35 minutes to 27.

---

**v5 / v3 → the app round (20 August 2026). No number in this plan changed.**

The plan was rebuilt as `index.html`, a single-file app for GitHub Pages and the iOS home screen (§9A, D28–D31).
Every figure — macros, micronutrients, prices, timings, methods — was carried over from `mealplan.html` unchanged;
the prose was condensed in places but nothing was re-derived. What changed is *access*: instead of one long page you scroll,
there are four task-shaped views, the meal you are cooking is picked by the clock, the shopping list remembers what
you have already put in the trolley, and the method steps can run themselves on a timer.
`mealplan.html` is superseded but kept in the folder.

*One fix after first review:* the meal rows on the Week tab used `space-between` across three columns, so the kcal
and protein figures drifted horizontally with the length of each meal title. The right-hand column is now
fixed-width, so all four line up.

---

## 11. Open questions and next steps

Ordered by how much they would change the plan.

1. **Buy the omega-3 capsules before you start Week A.** This is no longer an open question so much as a shopping
   errand, but it is top of the list because it is the only reference intake either week now fails on food alone.
   250–500 mg EPA+DHA/day, ~€0.10–0.15. See D24 and §8.
2. **Run Week B and see whether 172 g of protein feels any different from 205 g.** Still the real experiment.
   Both sit inside the range the deficit literature recommends (2.72 vs 3.25 g/kg FFM, against 2.3–3.1), so there is no
   strong prior that you will notice. If you don't, D1 falls and Week A can drop to ~33 % protein and about €8–10/week
   cheaper. Everything else on this list is smaller than that.
3. **Time the new lunch and the new dinner once, honestly, with a clock.** The timings in §4 and §5 are built from
   published air-fryer times and how long the ingredients actually take, not from having cooked them. The two most
   likely to slip are **Week A's lunch** (brown rice and green lentils both want ~25 minutes and the estimate assumes
   you start them with kettle water, not cold) and **Week B's dinner** (320 g of frozen vegetable is a lot for one
   microwave bowl). If either runs long, the fix in both cases is the same: boil the eggs on Sunday, or split the
   vegetables across two shorter microwave runs.
4. **Does the Week A breakfast have the same texture problem the snack had?** Still untested, and now the oldest
   unanswered question in the file. Overnight oats with kwark, whey and milk stirred in is also a soft mixed texture.
   If it fails, it needs the same treatment as the snack — likely eggs and toast, or oats eaten hot with the protein
   taken separately. **Week B's breakfast is a natural test of the alternative.**
5. **Does your air-fryer basket actually hold a Week A dinner?** It is ~505 g of food — potatoes, onion, carrot and a
   175 g thigh. Fine in a 5–6 L basket, a squeeze in a 3.5 L one. The fallback is in §4 and costs no extra time.
6. **Do you actually drink milky coffee?** 200 ml of milk is carrying 232 mg of calcium and 30 µg of iodine in
   Week B (D15). Week A's iodine is now at 98 % before salt, so this matters more than it did.
7. **Week B sodium at 1686 mg still has no room for added salt** — and note that the iodised-salt instruction in D25
   is **Week A only** for exactly this reason. Worth checking how Week B feels after a week; if the food is bland,
   the smoked salmon portion is the thing to cut, not the seasoning.
8. **Does the dry-lentil lunch actually taste as good as the chickpea one did?** Lentils go softer and hold sauce
   differently, and they now also carry the tomato purée, which they did not in v4. If the texture bothers you, dry
   chickpeas exist (AH Terra Bio, 500 g, €1.89) but need an overnight soak and 60 minutes — which the kitchen rule
   (§2B) rules out unless you batch them on Sunday.
9. **Alternate the weeks.** A/B/A/B averages the cost to ~€76.68/week and protein to ~188 g/day (2.99 g/kg FFM), and
   averages the sodium, the cooking time and the tedium. **It no longer averages the omega-3 in a useful way** — the
   capsule is a Week A item, so on an alternating schedule you take it every other week.
10. **Rebuild the calculation scripts, or accept the ±10 %.** §8's Week A column is now v4 plus a hand-applied delta.
    It is fine for deciding what to eat and not fine for defending a specific microgram figure.
11. **Re-check prices before assuming these figures hold.** Dutch grocery prices moved noticeably through 2025–26 and
    these were captured on one day in August 2026.
12. **Does the app need to work with no signal?** Right now it does not, reliably — see D30. The answer depends
    entirely on whether your Albert Heijn has reception where the freezers are. If it doesn't, add `sw.js` and
    `manifest.json`; it is a small change and it stops being a single file.
13. **Do the clock bands in D29 match how you actually eat?** 09–15 lunch, 15–17 snack, 17–20 dinner, 20–09 breakfast.
    **Breakfast was widened from 08:00 to 09:00 on 20 Aug 2026, on your first look at it** — the first correction the
    bands have taken, and a sign they are worth watching. If you find yourself overriding the picker most days, the
    bands are wrong rather than the idea.
14. **Use the step timer the first time you cook Week A's lunch, and read the clock against open question 3.**
    It now measures the thing that needs measuring, so timing the meal costs nothing but pressing Start.

---

## Appendix — nutrition database used (per 100 g, EU label convention)

Available carbohydrate; fibre listed separately; energy counts fibre at 2 kcal/g.

Only the foods actually used in the current plans are listed. Foods dropped along the way (spinach, chickpeas, black beans, avocado, rucola, walnuts, capers, fresh lemon, the meergranen bagel, the salmon fillet, and now **tinned sardines/mackerel**) are kept in the calculation scripts but not reproduced here. For reference, the sardine row was 205 kcal / 24.0 P / 0.5 C / 11.5 F / 0.0 fibre per 100 g drained.

| Food | kcal | Protein | Carbs | Fat | Fibre | Source |
|---|---:|---:|---:|---:|---:|---|
| AH Skyr 0% | 62 | 11.0 | 4.0 | 0.2 | 0.0 | AH product label, Aug 2026 |
| Almonds | 579 | 21.2 | 9.1 | 49.9 | 12.5 | v2 appendix (unchanged) |
| Baby potatoes (krieltjes) | 80 | 1.8 | 17.0 | 0.0 | 2.2 | AH product label, Aug 2026 |
| Banana (peeled) | 89 | 1.09 | 20.2 | 0.33 | 2.6 | v2 appendix (unchanged) |
| Berry mix (frozen) | 69 | 1.0 | 13.0 | 0.3 | 5.2 | AH product label, Aug 2026 |
| Blueberries (frozen) | 51 | 0.42 | 9.1 | 0.64 | 2.7 | v2 appendix (unchanged) |
| Broccoli (frozen) | 34 | 2.82 | 4.0 | 0.37 | 2.6 | v2 appendix (unchanged) |
| Brown rice (dry) | 356 | 7.9 | 73.5 | 2.9 | 3.5 | v2 appendix (unchanged) |
| Carrot | 41 | 0.93 | 6.8 | 0.24 | 2.8 | v2 appendix (unchanged) |
| Cherry tomatoes | 31 | 0.9 | 4.0 | 0.8 | 1.9 | AH product label, Aug 2026 |
| Chia seeds | 459 | 17.0 | 7.7 | 31.0 | 34.0 | v2 appendix (unchanged) |
| Chicken breast (raw) | 106 | 22.5 | 0.0 | 1.8 | 0.0 | v2 appendix (unchanged) |
| Chicken thigh fillet (raw) | 150 | 19.5 | 0.0 | 7.8 | 0.0 | v2 appendix (unchanged) |
| Cream cheese (roomkaas) | 291 | 6.9 | 2.8 | 28.0 | 0.0 | AH product label, Aug 2026 |
| Dark chocolate 70% | 539 | 8.9 | 31.0 | 39.0 | 14.0 | AH product label, Aug 2026 |
| Edamame (frozen) | 138 | 12.0 | 5.6 | 6.1 | 6.2 | AH product label, Aug 2026 (new this version) |
| Egg | 143 | 12.6 | 0.7 | 9.5 | 0.0 | v2 appendix (unchanged) |
| Garlic | 149 | 6.36 | 30.9 | 0.5 | 2.1 | v2 appendix (unchanged) |
| Green beans (frozen) | 35 | 2.0 | 4.5 | 0.1 | 4.0 | AH product label, Aug 2026 |
| Green lentils (dry) | 306 | 21.0 | 43.0 | 1.5 | 18.0 | AH product label, Aug 2026 (new this version) |
| Krokante muesli | 416 | 9.9 | 68.0 | 10.0 | 7.0 | v2 appendix (unchanged) |
| Lemon juice (bottled) | 27 | 0.4 | 2.0 | 0.03 | 0.5 | AH product label, Aug 2026 (new this version) |
| Magere kwark 0% | 51 | 9.5 | 3.7 | 0.2 | 0.0 | v2 appendix (unchanged) |
| Oats (havermout) | 366 | 13.0 | 59.0 | 7.0 | 10.0 | v2 appendix (unchanged) |
| Olive oil | 884 | 0.0 | 0.0 | 100.0 | 0.0 | v2 appendix (unchanged) |
| Onion | 40 | 1.1 | 7.6 | 0.1 | 1.7 | v2 appendix (unchanged) |
| Pepper strips (frozen) | 29 | 1.0 | 4.7 | 0.3 | 1.6 | AH product label, Aug 2026 (new this version) |
| Pork tenderloin (raw) | 103 | 22.0 | 0.0 | 1.7 | 0.0 | AH product label, Aug 2026 (new this version) |
| Potatoes (raw) | 77 | 2.05 | 15.4 | 0.09 | 2.1 | v2 appendix (unchanged) |
| Semi-skimmed milk | 46 | 3.5 | 4.7 | 1.5 | 0.0 | v2 appendix (unchanged) |
| Sesame bagel | 315 | 9.1 | 60.0 | 3.5 | 3.4 | AH product label, Aug 2026 (new this version) |
| Skyr naturel 0% | 60 | 10.0 | 4.0 | 0.2 | 0.0 | v2 appendix (unchanged) |
| Smoked salmon | 183 | 21.0 | 0.0 | 11.0 | 0.0 | AH product label, Aug 2026 |
| Sweet potato (raw) | 96 | 1.2 | 21.0 | 0.3 | 2.4 | AH product label, Aug 2026 |
| Tomato puree (tube) | 115 | 4.6 | 21.0 | 0.6 | 3.5 | AH product label, Aug 2026 (new this version) |
| Whey protein | 375 | 78.0 | 6.0 | 5.0 | 0.5 | v2 appendix (unchanged) |

Micronutrient values for these foods are held in the calculation scripts rather than reproduced here;
the per-nutrient totals in §8 are derived from them. Sources: AH product labels (August 2026),
NEVO, USDA FoodData Central, and the NICE iodine table for iodine.

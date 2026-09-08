// Research helper: USDA FoodData Central lookups for cross-checking AH labels and for micronutrients.
//   node tools/usda.mjs search "<query>" [dataType]     -> fdcId, description, dataType
//   node tools/usda.mjs food <fdcId>...                  -> selected nutrients per 100 g
// Uses the public DEMO_KEY (rate limited) unless USDA_KEY is set. Read-only; not part of the app.

const KEY = process.env.USDA_KEY || 'DEMO_KEY';
const BASE = 'https://api.nal.usda.gov/fdc/v1';

// nutrient ids -> our keys (per 100 g)
const WANT = {
  1008: 'kcal', 1003: 'protein_g', 1004: 'fat_g', 1005: 'carbs_g', 1079: 'fibre_g', 2000: 'sugars_g', 1258: 'satFat_g',
  1106: 'vitA_ug', 1114: 'vitD_ug', 1109: 'vitE_mg', 1185: 'vitK_ug', 1162: 'vitC_mg',
  1165: 'vitB1_mg', 1166: 'vitB2_mg', 1167: 'vitB3_mg', 1175: 'vitB6_mg', 1177: 'folate_ug', 1178: 'vitB12_ug',
  1087: 'calcium_mg', 1089: 'iron_mg', 1090: 'magnesium_mg', 1095: 'zinc_mg', 1092: 'potassium_mg', 1093: 'sodium_mg',
  1103: 'selenium_ug', 1100: 'iodine_ug', 1091: 'phosphorus_mg', 1098: 'copper_mg',
  1404: 'ala_g', 1278: 'epa_g', 1272: 'dha_g',
};

async function get(path) {
  const res = await fetch(`${BASE}${path}${path.includes('?') ? '&' : '?'}api_key=${KEY}`);
  if (!res.ok) throw new Error(`${path} -> ${res.status} ${await res.text()}`);
  return res.json();
}

const [cmd, ...args] = process.argv.slice(2);
if (cmd === 'search') {
  const types = args[1] || 'Foundation,SR Legacy';
  const j = await get(`/foods/search?query=${encodeURIComponent(args[0])}&dataType=${encodeURIComponent(types)}&pageSize=12`);
  for (const f of j.foods || []) console.log(String(f.fdcId).padStart(8), f.dataType.padEnd(11), f.description);
} else if (cmd === 'food') {
  for (const id of args) {
    const f = await get(`/food/${id}?format=full`);
    const out = { fdcId: f.fdcId, description: f.description, dataType: f.dataType };
    for (const n of f.foodNutrients || []) {
      const nid = n.nutrient?.id ?? n.nutrientId;
      const key = WANT[nid];
      if (!key) continue;
      const v = n.amount ?? n.value;
      if (v == null) continue;
      out[key] = Math.round(v * 1000) / 1000;
    }
    console.log(JSON.stringify(out));
  }
} else {
  console.log('usage: search "<query>" [dataTypes] | food <fdcId>...');
}

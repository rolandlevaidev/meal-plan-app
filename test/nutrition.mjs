import assert from 'node:assert/strict';
import { test } from 'node:test';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, copyFileSync, writeFileSync, rmSync, realpathSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, basename } from 'node:path';

// Hand-calculated fixture: 100g fresh + 10g pantry each day. Seven days leave
// 20g fresh to eat, but the pantry's 30g remainder must not enter intake.
function run(args = ['--json'], change = () => {}) {
  const tempRoot = realpathSync(tmpdir());
  const root = mkdtempSync(join(tempRoot, 'meal-nutrition-'));
  try {
    for (const dir of ['tools', 'js', 'data']) mkdirSync(join(root, dir));
    for (const file of ['tools/analyse.mjs', 'js/calc.js']) {
      const source = new URL(`../${file}`, import.meta.url);
      copyFileSync(source, join(root, file));
    }
    const products = [
      { id: 'fresh', nl: 'Fresh', unit: 'g', pack: 720, price: 7.2, fresh: true,
        nutrition: { kcal: 2000, protein: 180, fat: 60, carbs: 170, fibre: 30, salt: 1 },
        micros: { calcium_mg: 0, vitC_mg: 10, sodium_mg: 999, epa_g: 0.0117, dha_g: 0.02, vitA_ug: 4000, selenium_ug: 260 } },
      { id: 'pantry', nl: 'Pantry', unit: 'g', pack: 100, price: 1, fresh: false,
        nutrition: { kcal: 900, protein: 0, fat: 0, carbs: 0, fibre: 0, salt: 0 }, micros: {} },
    ];
    const meals = { ontbijt: { name: 'Fixture', ingredients: [{ product: 'fresh', amount: 100 }, { product: 'pantry', amount: 10 }] } };
    change(products, meals);
    writeFileSync(join(root, 'data/products.json'), JSON.stringify(products));
    writeFileSync(join(root, 'data/meals.json'), JSON.stringify(meals));
    return spawnSync(process.execPath, [join(root, 'tools/analyse.mjs'), ...args], { encoding: 'utf8' });
  } finally {
    assert.equal(dirname(realpathSync(root)), tempRoot);
    assert.match(basename(root), /^meal-nutrition-/);
    rmSync(root, { recursive: true, force: true });
  }
}
function report(change) {
  const result = run(['--json'], change);
  assert.ok(result.stdout.trim().startsWith('{'), `Expected JSON report, got: ${result.stdout.slice(0, 150)} ${result.stderr}`);
  return JSON.parse(result.stdout);
}
const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-8, `${actual} != ${expected}`);

test('label salt controls sodium even when a proxy disagrees', () => {
  const r = report();
  near(r.day.sodium_mg, 400);
  near(r.average.sodium_mg, 411.42857142857144);
});
test('unknown micronutrients remain distinct from recorded zero and partial sums', () => {
  const r = report();
  assert.equal(r.day.vitD_ug, null);
  assert.equal(r.day.calcium_mg, 0);
  assert.equal(r.microCoverage.vitD_ug.status, 'unknown');
  assert.equal(r.microCoverage.calcium_mg.status, 'incomplete');
  assert.deepEqual(r.microCoverage.calcium_mg.missingProducts, ['pantry']);
  assert.equal(r.day.vitC_mg, 10);
});
test('fresh remainder changes average intake, pantry rollover does not', () => {
  const r = report();
  near(r.day.kcal, 2090);
  near(r.average.kcal, 2147.142857142857);
  assert.deepEqual(r.freshLeftovers.map(p => [p.product, p.amount]), [['fresh', 20]]);
  assert.ok(r.failures.some(f => f.includes('average kcal')));
});
test('excess fresh remainder remains a failure and is not silently consumed', () => {
  const r = report(products => { products[0].pack = 800; });
  near(r.average.kcal, 2090);
  assert.deepEqual(r.freshLeftovers, []);
  assert.ok(r.failures.some(f => f.includes('fresh') && f.includes('100')));
});
test('EPA and DHA retain milligram precision in text and JSON', () => {
  near(report().day.epa_dha_mg, 31.7);
  const r = run([]);
  assert.match(r.stdout, /epa_dha_mg\s+31\.7/);
});
test('upper checks flag selenium above255 but do not treat carotenoid RAE as retinol', () => {
  const r = report();
  assert.ok(r.upperFlags.some(f => f.nutrient === 'selenium_ug'));
  assert.ok(!r.upperFlags.some(f => f.nutrient === 'vitA_ug'));
  near(r.references.ala_g, 1.1611111111111112);
});
test('micronutrient fields cannot overwrite macros', () => {
  near(report(products => { products[0].micros.kcal = 99; }).day.kcal, 2090);
});
test('invalid day arguments are rejected rather than defaulted or accepted', () => {
  for (const args of [['--days'], ['--days', '0'], ['--days', '-2'], ['--days', '1.5'], ['--days', '32'], ['--days', 'abc']]) {
    const r = run(args);
    assert.equal(r.status, 2, `${args}: ${r.stdout} ${r.stderr}`);
    assert.match(r.stderr, /1.*31/);
  }
  assert.equal(JSON.parse(run(['--json', '--days', '1']).stdout).days, 1);
  assert.equal(JSON.parse(run(['--days', '31', '--json']).stdout).days, 31);
});

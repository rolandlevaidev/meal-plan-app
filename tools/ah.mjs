// Research helper: query the Albert Heijn mobile API (anonymous token) for products and their label data.
//   node tools/ah.mjs search <query> [size]     -> id, title, size, price, unit price
//   node tools/ah.mjs detail <webshopId>...      -> full product card + nutrition table as on the label
// Read-only. Used to fill data/products.json with verified values; not part of the app.

const UA = { 'User-Agent': 'Appie/8.22.3', 'x-application': 'AHWEBSHOP' };

async function token() {
  const res = await fetch('https://api.ah.nl/mobile-auth/v1/auth/token/anonymous', {
    method: 'POST', headers: { ...UA, 'Content-Type': 'application/json' }, body: JSON.stringify({ clientId: 'appie' }),
  });
  if (!res.ok) throw new Error(`token ${res.status}`);
  return (await res.json()).access_token;
}

async function get(path, t) {
  const res = await fetch('https://api.ah.nl/mobile-services' + path, { headers: { ...UA, Authorization: `Bearer ${t}` } });
  if (!res.ok) throw new Error(`${path} -> ${res.status}`);
  return res.json();
}

function card(p) {
  return {
    id: p.webshopId, title: p.title, size: p.salesUnitSize, price: p.priceBeforeBonus ?? p.currentPrice,
    bonus: p.isBonus ? (p.bonusMechanism || 'bonus') : '', unitPrice: p.unitPriceDescription || '',
    available: p.availableOnline !== false && p.orderable !== false,
  };
}

const [cmd, ...args] = process.argv.slice(2);
const t = await token();

if (cmd === 'search') {
  const size = Number(args[1]) || 25;
  const j = await get(`/product/search/v2?query=${encodeURIComponent(args[0])}&size=${size}`, t);
  for (const p of j.products) {
    const c = card(p);
    console.log(`${String(c.id).padStart(7)}  ${c.title.padEnd(48).slice(0, 48)}  ${String(c.size).padEnd(12)}  €${String(c.price).padEnd(6)}  ${c.unitPrice.padEnd(14)} ${c.bonus}`);
  }
} else if (cmd === 'detail') {
  for (const id of args) {
    const j = await get(`/product/detail/v4/fir/${id}`, t);
    const pc = j.productCard || {};
    const ti = j.tradeItem || {};
    const headers = ti.nutritionalInformation?.nutrientHeaders || [];
    const nutrition = headers.map(h => {
      const basis = `${h.nutrientBasisQuantity?.value ?? '?'} ${h.nutrientBasisQuantity?.measurementUnitCode?.value ?? ''}`.trim();
      const rows = {};
      for (const d of h.nutrientDetail || []) {
        const code = d.nutrientTypeCode?.value;
        const q = (d.quantityContained || [])[0] || {};
        const unit = q.measurementUnitCode?.value || '';
        const key = code === 'ENER-' ? `ENER_${unit}` : code;
        rows[key] = `${q.value} ${unit}`.trim();
      }
      return { basis, rows };
    });
    const out = {
      id, title: pc.title, size: pc.salesUnitSize, price: pc.priceBeforeBonus ?? pc.currentPrice,
      unitPrice: pc.unitPriceDescription, brand: pc.brand, url: `https://www.ah.nl/producten/product/wi${id}`,
      ingredients: (ti.ingredients?.statement || ti.ingredientStatement || '').slice(0, 300),
      nutrition,
    };
    console.log(JSON.stringify(out, null, 1));
  }
} else if (cmd === 'raw') {
  const j = await get(`/product/detail/v4/fir/${args[0]}`, t);
  console.log(JSON.stringify(j, null, 1).slice(0, Number(args[1]) || 6000));
} else {
  console.log('usage: search <query> [size] | detail <id>... | raw <id> [chars]');
}

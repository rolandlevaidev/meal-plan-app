// Renders an aisleDiff into the text the user pastes to Claude so the repo JSON can be updated.

export function buildPrompt(diff, aisles) {
  if (!diff.changed) return null;
  const lines = [
    'Update the Meal Plan repo data (data/aisles.json, data/products.json) to match these in-app changes:',
    '',
  ];
  if (diff.order) {
    lines.push('Route order: ' + aisles.map((a, i) => `${i + 1}. ${a.name} (${a.id})`).join(', '));
  }
  if (diff.added.length) {
    lines.push('Aisles added: ' + diff.added.map(a => `${a.name} (id: ${a.id})`).join(', '));
  }
  if (diff.renamed.length) {
    lines.push('Aisles renamed: ' + diff.renamed.map(r => `${r.id}: "${r.from}" -> "${r.to}"`).join(', '));
  }
  if (diff.deleted.length) {
    lines.push('Aisles deleted: ' + diff.deleted.map(a => `${a.name} (${a.id})`).join(', '));
  }
  if (diff.moved.length) {
    lines.push('Products moved: ' + diff.moved.map(m => `${m.id} (${m.nl}): ${m.from} -> ${m.to}`).join(', '));
  }
  lines.push('', 'After updating, I will tap "Wis lokale route-wijzigingen" in the app.');
  return lines.join('\n');
}

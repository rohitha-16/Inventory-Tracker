export function exportCSV(items) {
  const header = ['id','name','sku','qty','location','notes'];
  const rows = items.map(i => header.map(h => JSON.stringify(i[h] ?? '')).join(','));
  const csv = [header.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'inventory.csv'; a.click();
  URL.revokeObjectURL(url);
}

export async function parseCSVFile(file) {
  const text = await file.text();
  const [headerLine, ...lines] = text.split(/\r?\n/).filter(Boolean);
  const headers = headerLine.split(',').map(h => h.trim());
  return lines.map(line => {
    const cols = line.split(',');
    const obj = {};
    headers.forEach((h, idx) => obj[h] = JSON.parse(cols[idx] ?? '""'));
    if (obj.qty) obj.qty = Number(obj.qty);
    obj.id = obj.id || `${Date.now()}-${Math.random().toString(36).slice(2,7)}`;
    return obj;
  });
}
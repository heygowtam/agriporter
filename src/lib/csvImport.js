const REQUIRED_COLUMNS = ['RFID', 'Vendor', 'Buyer', 'Product', 'Weight', 'Price'];

function parseCsvLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

export function parseLotsCsv(text, { clients, products, saleEventId }) {
  const lines = text
    .trim()
    .split(/\r?\n/)
    .filter((l) => l.trim());
  if (lines.length < 2) {
    throw new Error('CSV must include a header row and at least one data row.');
  }

  const headers = parseCsvLine(lines[0]).map((h) => h.replace(/^\uFEFF/, '').trim());
  const missing = REQUIRED_COLUMNS.filter((col) => !headers.includes(col));
  if (missing.length) {
    throw new Error(`Missing columns: ${missing.join(', ')}`);
  }

  const colIndex = Object.fromEntries(headers.map((h, i) => [h, i]));
  const clientByName = Object.fromEntries(
    clients.map((c) => [c.name.toLowerCase(), c]),
  );
  const productByName = Object.fromEntries(
    products.map((p) => [p.name.toLowerCase(), p]),
  );

  const rows = [];
  const errors = [];

  for (let i = 1; i < lines.length; i++) {
    const cells = parseCsvLine(lines[i]);
    if (cells.every((c) => !c)) continue;

    const get = (col) => cells[colIndex[col]]?.trim() ?? '';
    const vendorName = get('Vendor');
    const buyerName = get('Buyer');
    const productName = get('Product');
    const vendor = clientByName[vendorName.toLowerCase()];
    const buyer = clientByName[buyerName.toLowerCase()];
    const product = productByName[productName.toLowerCase()];
    const weight = parseFloat(get('Weight'));
    const pricePerKg = parseFloat(get('Price'));
    const rfid = parseInt(get('RFID'), 10);

    const rowNum = i + 1;
    if (!vendor) errors.push(`Row ${rowNum}: Vendor "${vendorName}" not found.`);
    if (!buyer) errors.push(`Row ${rowNum}: Buyer "${buyerName}" not found.`);
    if (!product) errors.push(`Row ${rowNum}: Product "${productName}" not found.`);
    if (Number.isNaN(rfid)) errors.push(`Row ${rowNum}: Invalid RFID.`);
    if (Number.isNaN(weight) || weight <= 0) errors.push(`Row ${rowNum}: Invalid Weight.`);
    if (Number.isNaN(pricePerKg) || pricePerKg <= 0) {
      errors.push(`Row ${rowNum}: Invalid Price.`);
    }

    if (
      !vendor ||
      !buyer ||
      !product ||
      Number.isNaN(rfid) ||
      Number.isNaN(weight) ||
      weight <= 0 ||
      Number.isNaN(pricePerKg) ||
      pricePerKg <= 0
    ) {
      continue;
    }

    rows.push({
      saleEventId,
      vendorId: vendor.id,
      buyerId: buyer.id,
      productId: product.id,
      rfid,
      weight,
      pricePerKg,
    });
  }

  if (errors.length) throw new Error(errors.join('\n'));
  if (!rows.length) throw new Error('No valid rows found in CSV.');

  return rows;
}

export function downloadCsvTemplate() {
  const content =
    'RFID,Vendor,Buyer,Product,Weight,Price\n100999,Riverdale Farms,Metro Meats Co,Angus Steer,400,4.50';
  const blob = new Blob([content], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'agriporter-lots-template.csv';
  a.click();
  URL.revokeObjectURL(url);
}

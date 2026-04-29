// app/api/mfg-purchases/route.js
import db from '../../../lib/db.server';

export async function GET() {
  const purchases = db.prepare('SELECT * FROM manufacturing_purchases ORDER BY id DESC').all();
  return Response.json(purchases);
}

export async function POST(request) {
  const body = await request.json();
  const stmt = db.prepare(`
    INSERT INTO manufacturing_purchases (supplier_id, material_id, quantity, price, date, status)
    VALUES (?, ?, ?, ?, ?, 'pending')
  `);
  const result = stmt.run(body.supplierId, body.materialId, body.quantity, body.price, new Date().toISOString().split('T')[0]);
  const newPurchase = db.prepare('SELECT * FROM manufacturing_purchases WHERE id = ?').get(result.lastInsertRowid);
  return Response.json(newPurchase, { status: 201 });
}

export async function PUT(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const purchase = db.prepare('SELECT * FROM manufacturing_purchases WHERE id = ?').get(id);
  
  if (purchase && purchase.status === 'pending') {
    db.prepare('UPDATE raw_materials SET stock = stock + ? WHERE id = ?').run(purchase.quantity, purchase.material_id);
    db.prepare('UPDATE manufacturing_purchases SET status = "received" WHERE id = ?').run(id);
  }
  return Response.json({ success: true });
}

// app/api/mfg-suppliers/route.js
import db from '../../../lib/db.server';

export async function GET() {
  const suppliers = db.prepare('SELECT * FROM manufacturing_suppliers ORDER BY id DESC').all();
  return Response.json(suppliers);
}

export async function POST(request) {
  const body = await request.json();
  const stmt = db.prepare(`
    INSERT INTO manufacturing_suppliers (name, contact, phone, address)
    VALUES (?, ?, ?, ?)
  `);
  const result = stmt.run(body.name, body.contact, body.phone, body.address);
  const newSupplier = db.prepare('SELECT * FROM manufacturing_suppliers WHERE id = ?').get(result.lastInsertRowid);
  return Response.json(newSupplier, { status: 201 });
}

export async function DELETE(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  db.prepare('DELETE FROM manufacturing_suppliers WHERE id = ?').run(id);
  return Response.json({ success: true });
}

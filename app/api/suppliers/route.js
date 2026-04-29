import db from '../../../lib/db.server';

export async function GET() {
  try {
    const suppliers = db.prepare('SELECT * FROM suppliers ORDER BY id DESC').all();
    return Response.json(suppliers);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const stmt = db.prepare('INSERT INTO suppliers (name, phone, address) VALUES (?, ?, ?)');
    const result = stmt.run(body.name, body.phone || '', body.address || '');
    const newSupplier = db.prepare('SELECT * FROM suppliers WHERE id = ?').get(result.lastInsertRowid);
    return Response.json(newSupplier, { status: 201 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

import db from '../../../lib/db.server';

export async function GET() {
  try {
    const materials = db.prepare('SELECT * FROM materials ORDER BY id DESC').all();
    return Response.json(materials);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const stmt = db.prepare('INSERT INTO materials (name, unit, price) VALUES (?, ?, ?)');
    const result = stmt.run(body.name, body.unit || 'طن', body.price || 0);
    const newMaterial = db.prepare('SELECT * FROM materials WHERE id = ?').get(result.lastInsertRowid);
    return Response.json(newMaterial, { status: 201 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

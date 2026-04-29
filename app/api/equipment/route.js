// frontend/app/api/equipment/route.js
import db from '../../../lib/db.server';

export async function GET() {
  try {
    const equipment = db.prepare('SELECT * FROM equipment ORDER BY id DESC').all();
    return Response.json(equipment);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const stmt = db.prepare(`
      INSERT INTO equipment (name, status, cost, project_id)
      VALUES (?, ?, ?, ?)
    `);
    const result = stmt.run(body.name, body.status || 'operational', body.cost || 0, body.projectId || null);
    const newEquipment = db.prepare('SELECT * FROM equipment WHERE id = ?').get(result.lastInsertRowid);
    return Response.json(newEquipment, { status: 201 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return Response.json({ error: 'ID required' }, { status: 400 });
    db.prepare('DELETE FROM equipment WHERE id = ?').run(id);
    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

// frontend/app/api/raw-materials/route.js
import db from '../../../lib/db.server';

export async function GET() {
  try {
    const materials = db.prepare('SELECT * FROM raw_materials ORDER BY id DESC').all();
    return Response.json(materials);
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    console.log('POST /api/raw-materials', body);
    
    const stmt = db.prepare(`
      INSERT INTO raw_materials (name, unit, stock, cost)
      VALUES (?, ?, ?, ?)
    `);
    const result = stmt.run(body.name, body.unit || 'كجم', body.stock || 0, body.cost || 0);
    
    const newMaterial = db.prepare('SELECT * FROM raw_materials WHERE id = ?').get(result.lastInsertRowid);
    return Response.json(newMaterial, { status: 201 });
  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}

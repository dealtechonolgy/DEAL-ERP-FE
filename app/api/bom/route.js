// frontend/app/api/bom/route.js
import db from '../../../lib/db.server';

export async function GET() {
  try {
    const bom = db.prepare(`
      SELECT b.*, p.name as product_name, r.name as material_name, r.unit
      FROM bom b
      LEFT JOIN products p ON b.product_id = p.id
      LEFT JOIN raw_materials r ON b.material_id = r.id
      ORDER BY b.product_id
    `).all();
    return Response.json(bom);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const stmt = db.prepare(`
      INSERT INTO bom (product_id, material_id, quantity, waste_percentage, notes)
      VALUES (?, ?, ?, ?, ?)
    `);
    const result = stmt.run(body.productId, body.materialId, body.quantity, body.wastePercentage || 0, body.notes);
    const newBom = db.prepare('SELECT * FROM bom WHERE id = ?').get(result.lastInsertRowid);
    return Response.json(newBom, { status: 201 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return Response.json({ error: 'ID required' }, { status: 400 });
    db.prepare('DELETE FROM bom WHERE id = ?').run(id);
    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

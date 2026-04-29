// frontend/app/api/product-bom/route.js
import db from '../../../lib/db.server';

export async function GET() {
  try {
    const bom = db.prepare('SELECT * FROM product_bom ORDER BY id DESC').all();
    return Response.json(bom);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    console.log('Adding BOM:', body);
    
    const stmt = db.prepare(`
      INSERT INTO product_bom (product_id, material_id, quantity)
      VALUES (?, ?, ?)
    `);
    const result = stmt.run(body.productId, body.materialId, body.quantity);
    
    const newBom = db.prepare('SELECT * FROM product_bom WHERE id = ?').get(result.lastInsertRowid);
    return Response.json(newBom, { status: 201 });
  } catch (error) {
    console.error('Error adding BOM:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}

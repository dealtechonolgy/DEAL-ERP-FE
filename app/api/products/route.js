// frontend/app/api/products/route.js
import db from '../../../lib/db.server';

export async function GET() {
  try {
    const products = db.prepare('SELECT * FROM products ORDER BY id DESC').all();
    return Response.json(products);
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    console.log('POST /api/products', body);
    
    const stmt = db.prepare(`
      INSERT INTO products (name, price, bom, labor)
      VALUES (?, ?, ?, ?)
    `);
    const result = stmt.run(body.name, body.price || 0, JSON.stringify(body.bom || []), JSON.stringify(body.labor || []));
    
    const newProduct = db.prepare('SELECT * FROM products WHERE id = ?').get(result.lastInsertRowid);
    return Response.json(newProduct, { status: 201 });
  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}

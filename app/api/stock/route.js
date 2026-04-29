// frontend/app/api/stock/route.js
import db from '../../../lib/db.server';

export async function GET() {
  try {
    const stock = db.prepare('SELECT * FROM stock ORDER BY id DESC').all();
    return Response.json(stock);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    console.log('POST /api/stock:', body);
    
    db.exec(`
      CREATE TABLE IF NOT EXISTS stock (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        material_id INTEGER,
        warehouse_id INTEGER,
        quantity REAL,
        reserved_quantity REAL DEFAULT 0,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    const stmt = db.prepare(`
      INSERT INTO stock (material_id, warehouse_id, quantity)
      VALUES (?, ?, ?)
    `);
    stmt.run(body.materialId, body.warehouseId, body.quantity);
    
    const newStock = db.prepare('SELECT * FROM stock ORDER BY id DESC LIMIT 1').get();
    return Response.json(newStock, { status: 201 });
  } catch (error) {
    console.error('Error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}

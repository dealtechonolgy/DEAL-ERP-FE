// frontend/app/api/purchase-orders/route.js
import db from '../../../lib/db.server';

export async function GET() {
  try {
    const orders = db.prepare('SELECT * FROM purchase_orders ORDER BY id DESC').all();
    return Response.json(orders);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    console.log('POST /api/purchase-orders:', body);
    
    db.exec(`
      CREATE TABLE IF NOT EXISTS purchase_orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_number TEXT,
        supplier_id INTEGER,
        order_date TEXT,
        status TEXT DEFAULT 'pending',
        notes TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    const stmt = db.prepare(`
      INSERT INTO purchase_orders (order_number, supplier_id, order_date, notes)
      VALUES (?, ?, ?, ?)
    `);
    stmt.run(body.orderNumber || 'PO-' + Date.now(), body.supplierId || null, body.orderDate || new Date().toISOString().split('T')[0], body.notes || '');
    
    const newOrder = db.prepare('SELECT * FROM purchase_orders ORDER BY id DESC LIMIT 1').get();
    return Response.json(newOrder, { status: 201 });
  } catch (error) {
    console.error('Error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}

// frontend/app/api/transfers/route.js
import db from '../../../lib/db.server';

export async function GET() {
  try {
    const transfers = db.prepare('SELECT * FROM transfers ORDER BY id DESC').all();
    return Response.json(transfers);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    console.log('POST /api/transfers:', body);
    
    db.exec(`
      CREATE TABLE IF NOT EXISTS transfers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        transfer_number TEXT,
        from_warehouse_id INTEGER,
        to_warehouse_id INTEGER,
        material_id INTEGER,
        quantity REAL,
        status TEXT DEFAULT 'pending',
        request_date TEXT,
        notes TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    const stmt = db.prepare(`
      INSERT INTO transfers (transfer_number, from_warehouse_id, to_warehouse_id, material_id, quantity, request_date, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run('TR-' + Date.now(), body.fromWarehouseId, body.toWarehouseId, body.materialId, body.quantity, new Date().toISOString().split('T')[0], body.notes || '');
    
    const newTransfer = db.prepare('SELECT * FROM transfers ORDER BY id DESC LIMIT 1').get();
    return Response.json(newTransfer, { status: 201 });
  } catch (error) {
    console.error('Error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}

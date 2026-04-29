// frontend/app/api/warehouses/route.js
import db from '../../../lib/db.server';

export async function GET() {
  try {
    const warehouses = db.prepare('SELECT * FROM warehouses ORDER BY id ASC').all();
    return Response.json(warehouses);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    console.log('POST /api/warehouses:', body);
    
    db.exec(`
      CREATE TABLE IF NOT EXISTS warehouses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        code TEXT,
        location TEXT,
        type TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    const stmt = db.prepare(`
      INSERT INTO warehouses (name, code, location, type)
      VALUES (?, ?, ?, ?)
    `);
    stmt.run(body.name, body.code, body.location, body.type);
    
    const newWarehouse = db.prepare('SELECT * FROM warehouses ORDER BY id DESC LIMIT 1').get();
    return Response.json(newWarehouse, { status: 201 });
  } catch (error) {
    console.error('Error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}

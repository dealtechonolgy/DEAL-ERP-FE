// frontend/app/api/work-orders/route.js
import db from '../../../lib/db.server';

export async function GET() {
  try {
    const orders = db.prepare('SELECT * FROM work_orders ORDER BY id DESC').all();
    return Response.json(orders);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    console.log('Creating work order:', body);
    
    const stmt = db.prepare(`
      INSERT INTO work_orders (product_id, product_name, quantity, date, status)
      VALUES (?, ?, ?, ?, 'pending')
    `);
    
    const result = stmt.run(
      body.productId,
      body.productName,
      body.quantity,
      new Date().toISOString().split('T')[0]
    );
    
    const newOrder = db.prepare('SELECT * FROM work_orders WHERE id = ?').get(result.lastInsertRowid);
    return Response.json(newOrder, { status: 201 });
  } catch (error) {
    console.error('Error creating work order:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const action = searchParams.get('action');
    
    if (action === 'start') {
      db.prepare('UPDATE work_orders SET status = "in-progress" WHERE id = ?').run(id);
    } else if (action === 'complete') {
      db.prepare('UPDATE work_orders SET status = "completed", completed = quantity WHERE id = ?').run(id);
    }
    
    const updated = db.prepare('SELECT * FROM work_orders WHERE id = ?').get(id);
    return Response.json(updated);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

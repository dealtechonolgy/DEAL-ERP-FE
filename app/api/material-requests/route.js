// app/api/material-requests/route.js
import db from '../../../lib/db.server';

export async function GET() {
  const requests = db.prepare('SELECT * FROM material_requests ORDER BY id DESC').all();
  return Response.json(requests);
}

export async function POST(request) {
  const body = await request.json();
  const stmt = db.prepare(`
    INSERT INTO material_requests (project_id, material_id, quantity, date, priority, notes, status)
    VALUES (?, ?, ?, ?, ?, ?, 'pending')
  `);
  const result = stmt.run(body.projectId, body.materialId, body.quantity, body.date, body.priority, body.notes);
  const newRequest = db.prepare('SELECT * FROM material_requests WHERE id = ?').get(result.lastInsertRowid);
  return Response.json(newRequest, { status: 201 });
}

export async function PUT(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const action = searchParams.get('action');
  const requestData = db.prepare('SELECT * FROM material_requests WHERE id = ?').get(id);
  
  if (action === 'approve' && requestData && requestData.status === 'pending') {
    const material = db.prepare('SELECT * FROM materials WHERE id = ?').get(requestData.material_id);
    if (material) {
      let stock = JSON.parse(material.current_stock || '{"main":0}');
      if (stock.main >= requestData.quantity) {
        stock.main -= requestData.quantity;
        stock[`project${requestData.project_id}`] = (stock[`project${requestData.project_id}`] || 0) + requestData.quantity;
        db.prepare('UPDATE materials SET current_stock = ? WHERE id = ?').run(JSON.stringify(stock), requestData.material_id);
        db.prepare('UPDATE material_requests SET status = "approved" WHERE id = ?').run(id);
      }
    }
  } else if (action === 'reject') {
    db.prepare('UPDATE material_requests SET status = "rejected" WHERE id = ?').run(id);
  }
  return Response.json({ success: true });
}

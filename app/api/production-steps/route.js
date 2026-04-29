// frontend/app/api/production-steps/route.js
import db from '../../../lib/db.server';

export async function GET() {
  try {
    const steps = db.prepare('SELECT * FROM production_steps ORDER BY id DESC').all();
    return Response.json(steps);
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    console.log('POST /api/production-steps', body);
    
    const stmt = db.prepare(`
      INSERT INTO production_steps (name, hourly_rate, hours)
      VALUES (?, ?, ?)
    `);
    const result = stmt.run(body.name, body.hourlyRate || 0, body.hours || 0.5);
    
    const newStep = db.prepare('SELECT * FROM production_steps WHERE id = ?').get(result.lastInsertRowid);
    return Response.json(newStep, { status: 201 });
  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return new Response(JSON.stringify({ error: 'ID required' }), { status: 400 });
    
    db.prepare('DELETE FROM production_steps WHERE id = ?').run(id);
    return Response.json({ success: true });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}

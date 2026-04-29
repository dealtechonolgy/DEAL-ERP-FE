import db from '../../../lib/db.server';

export async function GET() {
  try {
    const workers = db.prepare('SELECT * FROM workers ORDER BY id DESC').all();
    return Response.json(workers);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const stmt = db.prepare('INSERT INTO workers (name, role, salary) VALUES (?, ?, ?)');
    const result = stmt.run(body.name, body.role || '', body.salary || 0);
    const newWorker = db.prepare('SELECT * FROM workers WHERE id = ?').get(result.lastInsertRowid);
    return Response.json(newWorker, { status: 201 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

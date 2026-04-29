import db from '../../../lib/db.server';

export async function GET() {
  try {
    const projects = db.prepare('SELECT * FROM projects ORDER BY id DESC').all();
    return Response.json(projects);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const stmt = db.prepare('INSERT INTO projects (name, location, budget) VALUES (?, ?, ?)');
    const result = stmt.run(body.name, body.location || '', body.budget || 0);
    const newProject = db.prepare('SELECT * FROM projects WHERE id = ?').get(result.lastInsertRowid);
    return Response.json(newProject, { status: 201 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

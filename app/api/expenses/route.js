// frontend/app/api/expenses/route.js
import db from '../../../lib/db.server';

export async function GET() {
  try {
    const expenses = db.prepare('SELECT * FROM expenses ORDER BY id DESC').all();
    return Response.json(expenses);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    console.log('POST /api/expenses:', body);
    
    db.exec(`
      CREATE TABLE IF NOT EXISTS expenses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        project_id INTEGER,
        type TEXT,
        amount REAL,
        description TEXT,
        date TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    const stmt = db.prepare(`
      INSERT INTO expenses (project_id, type, amount, description, date)
      VALUES (?, ?, ?, ?, ?)
    `);
    stmt.run(body.projectId || null, body.type || 'other', body.amount || 0, body.description || '', new Date().toISOString().split('T')[0]);
    
    const newExpense = db.prepare('SELECT * FROM expenses ORDER BY id DESC LIMIT 1').get();
    return Response.json(newExpense, { status: 201 });
  } catch (error) {
    console.error('Error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}

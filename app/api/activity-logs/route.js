// frontend/app/api/activity-logs/route.js
import db from '../../../lib/db.server';

export async function GET() {
  try {
    const logs = db.prepare('SELECT * FROM activity_logs ORDER BY id DESC').all();
    return Response.json(logs);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    console.log('POST /api/activity-logs:', body);
    
    db.exec(`
      CREATE TABLE IF NOT EXISTS activity_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user TEXT,
        action TEXT,
        details TEXT,
        timestamp DATETIME,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    const stmt = db.prepare(`
      INSERT INTO activity_logs (user, action, details, timestamp)
      VALUES (?, ?, ?, ?)
    `);
    stmt.run(body.user, body.action, body.details, new Date().toLocaleString('ar-EG'));
    
    const newLog = db.prepare('SELECT * FROM activity_logs ORDER BY id DESC LIMIT 1').get();
    return Response.json(newLog, { status: 201 });
  } catch (error) {
    console.error('Error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}

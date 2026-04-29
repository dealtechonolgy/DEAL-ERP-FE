// frontend/lib/db-server.js
import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const dataDir = path.join(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'deal-erp.db');
const db = new Database(dbPath);

// تم إنشاء الجداول مسبقاً، نكتفي بتصدير اتصال قاعدة البيانات
export default db;

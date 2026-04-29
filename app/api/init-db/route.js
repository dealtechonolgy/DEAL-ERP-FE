// frontend/app/api/init-db/route.js
import db from '../../../lib/db.server';

export async function GET() {
  try {
    // إنشاء جدول المواد الخام
    db.exec(`
      CREATE TABLE IF NOT EXISTS raw_materials (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        unit TEXT DEFAULT 'كجم',
        stock REAL DEFAULT 0,
        cost REAL DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    // إنشاء جدول المنتجات
    db.exec(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        price REAL DEFAULT 0,
        bom TEXT DEFAULT '[]',
        labor TEXT DEFAULT '[]',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    // إنشاء جدول مراحل الإنتاج
    db.exec(`
      CREATE TABLE IF NOT EXISTS production_steps (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        hourly_rate REAL DEFAULT 0,
        hours REAL DEFAULT 0.5,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    // إنشاء جدول أوامر التصنيع
    db.exec(`
      CREATE TABLE IF NOT EXISTS work_orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        product_id INTEGER,
        product_name TEXT,
        quantity REAL DEFAULT 0,
        completed REAL DEFAULT 0,
        status TEXT DEFAULT 'pending',
        material_cost REAL DEFAULT 0,
        labor_cost REAL DEFAULT 0,
        total_cost REAL DEFAULT 0,
        date TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    // إنشاء جدول موردين التصنيع
    db.exec(`
      CREATE TABLE IF NOT EXISTS mfg_suppliers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        contact TEXT,
        phone TEXT,
        address TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    return Response.json({ success: true, message: 'تم إنشاء جميع الجداول بنجاح' });
  } catch (error) {
    console.error('Error creating tables:', error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}

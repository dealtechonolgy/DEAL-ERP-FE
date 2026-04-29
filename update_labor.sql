-- إضافة جدول العمالة للمنتجات
CREATE TABLE IF NOT EXISTS product_labor (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER NOT NULL,
  worker_type TEXT NOT NULL,
  hours_per_unit REAL DEFAULT 0,
  hourly_rate REAL DEFAULT 0,
  notes TEXT,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- إضافة جدول ساعات العمل الفعلية في أوامر التصنيع
CREATE TABLE IF NOT EXISTS work_order_labor (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  work_order_id INTEGER NOT NULL,
  worker_name TEXT,
  hours_worked REAL DEFAULT 0,
  hourly_rate REAL DEFAULT 0,
  date TEXT,
  FOREIGN KEY (work_order_id) REFERENCES work_orders(id) ON DELETE CASCADE
);

-- تحديث جدول work_orders بإضافة تكلفة العمالة
-- (تم إضافة عمود labor_cost في إصدارات سابقة، نتأكد من وجوده)

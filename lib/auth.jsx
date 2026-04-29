// frontend/lib/auth.js
import bcrypt from 'bcryptjs';
import db from './db';

const saltRounds = 10;

// صلاحيات المستخدمين
export const ROLES = {
  admin: {
    name: 'مدير النظام',
    permissions: ['view_all', 'edit_all', 'delete_all', 'manage_users', 'view_reports', 'export_data']
  },
  project_manager: {
    name: 'مدير مشروع',
    permissions: ['view_projects', 'edit_projects', 'view_expenses', 'add_expenses', 'view_reports']
  },
  accountant: {
    name: 'محاسب',
    permissions: ['view_expenses', 'add_expenses', 'view_reports', 'export_data']
  },
  viewer: {
    name: 'مشاهد',
    permissions: ['view_all']
  }
};

// التحقق من صلاحية المستخدم
export function hasPermission(userRole, permission) {
  const rolePermissions = ROLES[userRole]?.permissions || [];
  return rolePermissions.includes(permission) || rolePermissions.includes('view_all');
}

// التحقق من بيانات الدخول
export async function verifyUser(email, password, system) {
  const stmt = db.prepare('SELECT * FROM users WHERE email = ? AND system = ? AND is_active = 1');
  const user = stmt.get(email, system);
  
  if (user && bcrypt.compareSync(password, user.password)) {
    // تحديث آخر تسجيل دخول
    const updateStmt = db.prepare('UPDATE users SET updated_at = CURRENT_TIMESTAMP WHERE id = ?');
    updateStmt.run(user.id);
    
    return { success: true, user: { ...user, password: undefined } };
  }
  return { success: false, error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' };
}

// إنشاء مستخدم جديد
export async function createUser(name, email, password, role, system) {
  // التحقق من وجود المستخدم
  const checkStmt = db.prepare('SELECT id FROM users WHERE email = ?');
  const existing = checkStmt.get(email);
  if (existing) {
    return { success: false, error: 'البريد الإلكتروني موجود بالفعل' };
  }
  
  const hashedPassword = bcrypt.hashSync(password, saltRounds);
  const stmt = db.prepare(`
    INSERT INTO users (name, email, password, role, system)
    VALUES (?, ?, ?, ?, ?)
  `);
  
  const result = stmt.run(name, email, hashedPassword, role, system);
  return { success: true, id: result.lastInsertRowid };
}

// تحديث مستخدم
export async function updateUser(id, data) {
  const fields = [];
  const values = [];
  
  if (data.name) { fields.push('name = ?'); values.push(data.name); }
  if (data.role) { fields.push('role = ?'); values.push(data.role); }
  if (data.is_active !== undefined) { fields.push('is_active = ?'); values.push(data.is_active); }
  if (data.password) { 
    fields.push('password = ?'); 
    values.push(bcrypt.hashSync(data.password, saltRounds));
  }
  
  if (fields.length === 0) return { success: false, error: 'لا توجد بيانات للتحديث' };
  
  fields.push('updated_at = CURRENT_TIMESTAMP');
  values.push(id);
  
  const stmt = db.prepare(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`);
  const result = stmt.run(...values);
  return { success: result.changes > 0 };
}

// حذف مستخدم
export async function deleteUser(id) {
  const stmt = db.prepare('DELETE FROM users WHERE id = ? AND role != "admin"');
  const result = stmt.run(id);
  return { success: result.changes > 0 };
}

// الحصول على جميع المستخدمين
export function getUsers(system = null) {
  let query = 'SELECT id, name, email, role, system, is_active, created_at FROM users';
  const params = [];
  
  if (system) {
    query += ' WHERE system = ?';
    params.push(system);
  }
  
  query += ' ORDER BY created_at DESC';
  const stmt = db.prepare(query);
  return stmt.all(...params);
}

// الحصول على مستخدم بواسطة ID
export function getUserById(id) {
  const stmt = db.prepare('SELECT id, name, email, role, system, is_active, created_at FROM users WHERE id = ?');
  return stmt.get(id);
}
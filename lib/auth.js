// frontend/lib/auth.js
// نسخة أولية لحل مشكلة الـ import

export const ROLES = {
  admin: { name: 'مدير النظام', permissions: ['view_all', 'edit_all', 'delete_all', 'manage_users'] },
  project_manager: { name: 'مدير مشروع', permissions: ['view_projects', 'edit_projects', 'view_reports'] },
  accountant: { name: 'محاسب', permissions: ['view_expenses', 'add_expenses', 'view_reports', 'export_data'] },
  viewer: { name: 'مشاهد', permissions: ['view_all'] }
};

export function hasPermission(userRole, permission) {
  const rolePermissions = ROLES[userRole]?.permissions || [];
  return rolePermissions.includes(permission) || rolePermissions.includes('view_all');
}

export async function verifyUser(email, password, system) {
  // دالة مؤقتة - هتتطور بعدين
  return { success: false, error: 'نظام المصادقة قيد التطوير' };
}

export async function getUsers(system = null) {
  return [];
}

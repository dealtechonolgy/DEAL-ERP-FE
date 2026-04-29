// frontend/components/common/UserManagement.js
import { useState, useEffect } from 'react';
import { getUsers, createUser, updateUser, deleteUser, ROLES } from '@/lib/auth';

export function UserManagement({ darkMode, currentUser, onUserChange }) {
  const [users, setUsers] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'viewer' });
  const [message, setMessage] = useState(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  const handleAddUser = async () => {
    if (!formData.name || !formData.email || !formData.password) {
      setMessage({ type: 'error', text: 'يرجى ملء جميع الحقول' });
      return;
    }

    const result = await createUser(formData.name, formData.email, formData.password, formData.role, currentUser.system);
    if (result.success) {
      setMessage({ type: 'success', text: 'تم إضافة المستخدم بنجاح' });
      setShowAddModal(false);
      setFormData({ name: '', email: '', password: '', role: 'viewer' });
      loadUsers();
      if (onUserChange) onUserChange();
    } else {
      setMessage({ type: 'error', text: result.error });
    }
  };

  const handleToggleActive = async (user) => {
    const result = await updateUser(user.id, { is_active: user.is_active ? 0 : 1 });
    if (result.success) {
      setMessage({ type: 'success', text: `تم ${user.is_active ? 'تعطيل' : 'تفعيل'} المستخدم بنجاح` });
      loadUsers();
    }
  };

  const handleDeleteUser = async (userId) => {
    if (confirm('هل أنت متأكد من حذف هذا المستخدم؟')) {
      const result = await deleteUser(userId);
      if (result.success) {
        setMessage({ type: 'success', text: 'تم حذف المستخدم بنجاح' });
        loadUsers();
      } else {
        setMessage({ type: 'error', text: 'لا يمكن حذف هذا المستخدم' });
      }
    }
  };

  const getRoleName = (role) => ROLES[role]?.name || role;

  return (
    <div className="user-management" style={{ padding: '20px' }}>
      <style>{`
        .user-table {
          width: 100%;
          border-collapse: collapse;
        }
        .user-table th, .user-table td {
          padding: 12px;
          text-align: right;
          border-bottom: 1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'};
        }
        .user-table th {
          background: ${darkMode ? '#2d2d4a' : '#f8fafc'};
          font-weight: bold;
        }
        .badge {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
        }
        .badge-admin { background: #dbeafe; color: #1e40af; }
        .badge-manager { background: #d1fae5; color: #065f46; }
        .badge-accountant { background: #fef3c7; color: #92400e; }
        .badge-viewer { background: #f1f5f9; color: #475569; }
        .btn-icon {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 18px;
          padding: 4px 8px;
          border-radius: 8px;
          transition: all 0.2s;
        }
        .btn-icon:hover { background: ${darkMode ? '#3d3d5e' : '#f1f5f9'}; }
        .message {
          padding: 12px 16px;
          border-radius: 12px;
          margin-bottom: 20px;
          animation: slideIn 0.3s ease;
        }
        .message-success { background: #d1fae5; color: #065f46; border-right: 4px solid #10b981; }
        .message-error { background: #fee2e2; color: #dc2626; border-right: 4px solid #ef4444; }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {message && (
        <div className={`message message-${message.type}`} onClick={() => setMessage(null)} style={{ cursor: 'pointer' }}>
          {message.text}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '20px', fontWeight: 'bold' }}>👥 إدارة المستخدمين</h3>
        <button 
          onClick={() => setShowAddModal(true)}
          style={{
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '40px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          + مستخدم جديد
        </button>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="user-table">
          <thead>
            <tr>
              <th>الاسم</th>
              <th>البريد الإلكتروني</th>
              <th>الدور</th>
              <th>الحالة</th>
              <th>تاريخ التسجيل</th>
              <th>إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id} style={{ opacity: user.is_active === 0 ? 0.6 : 1 }}>
                <td><strong>{user.name}</strong></td>
                <td>{user.email}</td>
                <td>
                  <span className={`badge badge-${user.role === 'admin' ? 'admin' : user.role === 'project_manager' ? 'manager' : user.role === 'accountant' ? 'accountant' : 'viewer'}`}>
                    {getRoleName(user.role)}
                  </span>
                </td>
                <td>
                  <span style={{ color: user.is_active ? '#10b981' : '#ef4444' }}>
                    {user.is_active ? '✅ نشط' : '❌ غير نشط'}
                  </span>
                </td>
                <td>{new Date(user.created_at).toLocaleDateString('ar-EG')}</td>
                <td>
                  <button 
                    className="btn-icon" 
                    onClick={() => handleToggleActive(user)}
                    title={user.is_active ? 'تعطيل' : 'تفعيل'}
                  >
                    {user.is_active ? '🔴' : '🟢'}
                  </button>
                  {user.role !== 'admin' && (
                    <button 
                      className="btn-icon" 
                      onClick={() => handleDeleteUser(user.id)}
                      title="حذف"
                    >
                      🗑️
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.7)',
          backdropFilter: 'blur(5px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: darkMode ? '#1a1a2e' : 'white',
            borderRadius: '32px',
            padding: '32px',
            width: '90%',
            maxWidth: '500px',
            animation: 'slideIn 0.3s ease'
          }}>
            <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>👤 إضافة مستخدم جديد</h3>
            
            <input
              type="text"
              placeholder="الاسم الكامل"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '16px',
                marginBottom: '12px',
                border: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}`,
                background: darkMode ? '#2d2d4a' : 'white',
                color: darkMode ? 'white' : 'black'
              }}
            />
            
            <input
              type="email"
              placeholder="البريد الإلكتروني"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '16px',
                marginBottom: '12px',
                border: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}`,
                background: darkMode ? '#2d2d4a' : 'white',
                color: darkMode ? 'white' : 'black'
              }}
            />
            
            <input
              type="password"
              placeholder="كلمة المرور"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '16px',
                marginBottom: '12px',
                border: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}`,
                background: darkMode ? '#2d2d4a' : 'white',
                color: darkMode ? 'white' : 'black'
              }}
            />
            
            <select
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '16px',
                marginBottom: '20px',
                border: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}`,
                background: darkMode ? '#2d2d4a' : 'white',
                color: darkMode ? 'white' : 'black'
              }}
            >
              <option value="viewer">📖 مشاهد (Viewer)</option>
              <option value="accountant">💰 محاسب (Accountant)</option>
              <option value="project_manager">🏗️ مدير مشروع (Project Manager)</option>
              <option value="admin">👑 مدير النظام (Admin)</option>
            </select>
            
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={handleAddUser}
                style={{
                  flex: 1,
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '12px',
                  borderRadius: '40px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                إضافة
              </button>
              <button
                onClick={() => { setShowAddModal(false); setFormData({ name: '', email: '', password: '', role: 'viewer' }); }}
                style={{
                  flex: 1,
                  padding: '12px',
                  borderRadius: '40px',
                  border: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}`,
                  background: 'transparent',
                  cursor: 'pointer'
                }}
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
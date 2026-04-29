// frontend/components/common/Notifications.js
import { useState, useEffect } from 'react';

export function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  
  const addNotification = (message, type = 'info') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  };
  
  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };
  
  return { notifications, addNotification, removeNotification };
}

export function NotificationToast({ notifications, removeNotification }) {
  if (notifications.length === 0) return null;
  
  const getStyle = (type) => {
    switch(type) {
      case 'success': return { background: '#10b981', color: 'white' };
      case 'error': return { background: '#ef4444', color: 'white' };
      case 'warning': return { background: '#f59e0b', color: 'white' };
      default: return { background: '#3b82f6', color: 'white' };
    }
  };
  
  return (
    <div style={{ position: 'fixed', top: '20px', left: '20px', zIndex: 9999, direction: 'rtl' }}>
      {notifications.map(notif => (
        <div key={notif.id} style={{ ...getStyle(notif.type), padding: '12px 20px', borderRadius: '12px', marginBottom: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', animation: 'slideIn 0.3s ease' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span>{notif.type === 'success' ? '✅' : notif.type === 'error' ? '❌' : '⚠️'}</span>
            <span>{notif.message}</span>
            <button onClick={() => removeNotification(notif.id)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '18px' }}>×</button>
          </div>
        </div>
      ))}
    </div>
  );
}
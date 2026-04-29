// frontend/components/common/ProtectedRoute.js
import { hasPermission } from '@/lib/auth';

export function ProtectedRoute({ user, requiredPermission, children, fallback = null }) {
  if (!user) {
    return fallback || (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔒</div>
        <h3>غير مصرح بالدخول</h3>
        <p>ليس لديك صلاحية للوصول إلى هذه الصفحة</p>
      </div>
    );
  }

  if (requiredPermission && !hasPermission(user.role, requiredPermission)) {
    return fallback || (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>⛔</div>
        <h3>صلاحية محدودة</h3>
        <p>عذراً، ليس لديك الإذن لعرض هذا المحتوى</p>
        <p style={{ fontSize: '12px', color: '#666', marginTop: '8px' }}>دورك: {user.role} - الصلاحية المطلوبة: {requiredPermission}</p>
      </div>
    );
  }

  return children;
}

// HOC لحماية المكونات
export function withProtection(WrappedComponent, requiredPermission = null) {
  return function ProtectedComponent({ user, ...props }) {
    if (!user) {
      return <div style={{ textAlign: 'center', padding: '50px' }}>🔒 يرجى تسجيل الدخول</div>;
    }
    
    if (requiredPermission && !hasPermission(user.role, requiredPermission)) {
      return (
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>⛔</div>
          <h3>غير مصرح</h3>
          <p>ليس لديك صلاحية للوصول إلى هذه الصفحة</p>
        </div>
      );
    }
    
    return <WrappedComponent {...props} user={user} />;
  };
}
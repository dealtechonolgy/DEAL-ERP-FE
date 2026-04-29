// frontend/components/common/Card.js
export function Card({ children, title, darkMode, onClick, style = {} }) {
  // تحديد الألوان والحدود حسب الوضع
  const bgColor = darkMode ? '#1a1a2e' : 'white';
  const borderColor = darkMode ? '#2d2d4a' : '#e2e8f0';
  const textColor = darkMode ? 'white' : '#1e293b';
  
  return (
    <div
      onClick={onClick}
      style={{
        background: bgColor,
        borderRadius: '20px',
        padding: '20px',
        transition: 'all 0.3s ease',
        border: '1px solid ' + borderColor,
        cursor: onClick ? 'pointer' : 'default',
        ...style
      }}
      onMouseEnter={(e) => {
        if (onClick) {
          e.currentTarget.style.transform = 'translateY(-5px)';
          e.currentTarget.style.boxShadow = '0 20px 30px rgba(0,0,0,0.1)';
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {title && <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px', color: textColor }}>{title}</h3>}
      {children}
    </div>
  );
}

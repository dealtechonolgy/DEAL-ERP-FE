// frontend/components/common/Card.js
export function Card({ children, title, darkMode, onClick, style = {} }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: darkMode ? '#1a1a2e' : 'white',
        borderRadius: '20px',
        padding: '20px',
        transition: 'all 0.3s ease',
        border: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}`,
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
      {title && <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px', color: darkMode ? 'white' : '#1e293b' }}>{title}</h3>}
      {children}
    </div>
  );
}
// frontend/components/common/StatCard.js
export function StatCard({ icon, label, value, color, darkMode, onClick }) {
  const bgColor = darkMode ? '#1a1a2e' : 'white';
  const borderColor = darkMode ? '#2d2d4a' : '#e2e8f0';
  const textColor = darkMode ? '#aaa' : '#666';
  
  return (
    <div
      onClick={onClick}
      style={{
        background: bgColor,
        borderRadius: '24px',
        padding: '24px',
        transition: 'all 0.3s ease',
        border: '1px solid ' + borderColor,
        textAlign: 'center',
        cursor: onClick ? 'pointer' : 'default'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 20px 30px rgba(0,0,0,0.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <div style={{ fontSize: '36px', marginBottom: '8px' }}>{icon}</div>
      <div style={{ fontSize: '28px', fontWeight: 'bold', color: color || '#3b82f6' }}>{value}</div>
      <div style={{ color: textColor }}>{label}</div>
    </div>
  );
}

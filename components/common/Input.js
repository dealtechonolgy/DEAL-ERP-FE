// frontend/components/common/Input.js
export function Input({ type = 'text', placeholder, value, onChange, label, required = false, darkMode }) {
  const bgColor = darkMode ? '#2d2d4a' : 'white';
  const borderColor = darkMode ? '#2d2d4a' : '#e2e8f0';
  const textColor = darkMode ? 'white' : 'black';
  const labelColor = darkMode ? '#ccc' : '#333';
  
  return (
    <div style={{ marginBottom: '16px' }}>
      {label && (
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: labelColor }}>
          {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{
          width: '100%',
          padding: '14px',
          borderRadius: '16px',
          border: '1px solid ' + borderColor,
          background: bgColor,
          color: textColor,
          fontSize: '14px',
          transition: 'all 0.3s ease',
          outline: 'none'
        }}
        onFocus={(e) => {
          e.target.style.borderColor = '#667eea';
          e.target.style.boxShadow = '0 0 0 3px rgba(102,126,234,0.2)';
        }}
        onBlur={(e) => {
          e.target.style.borderColor = borderColor;
          e.target.style.boxShadow = 'none';
        }}
      />
    </div>
  );
}

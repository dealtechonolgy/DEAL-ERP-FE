// frontend/components/common/Input.js
export function Input({ type = 'text', placeholder, value, onChange, label, required = false, darkMode }) {
  return (
    <div style={{ marginBottom: '16px' }}>
      {label && (
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: darkMode ? '#ccc' : '#333' }}>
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
          border: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}`,
          background: darkMode ? '#2d2d4a' : 'white',
          color: darkMode ? 'white' : 'black',
          fontSize: '14px',
          transition: 'all 0.3s ease'
        }}
        onFocus={(e) => {
          e.target.style.borderColor = '#667eea';
          e.target.style.boxShadow = '0 0 0 3px rgba(102,126,234,0.2)';
        }}
        onBlur={(e) => {
          e.target.style.borderColor = darkMode ? '#2d2d4a' : '#e2e8f0';
          e.target.style.boxShadow = 'none';
        }}
      />
    </div>
  );
}
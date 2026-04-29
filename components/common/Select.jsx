// frontend/components/common/Select.js
export function Select({ options, value, onChange, label, placeholder, darkMode }) {
  return (
    <div style={{ marginBottom: '16px' }}>
      {label && <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: darkMode ? '#ccc' : '#333' }}>{label}</label>}
      <select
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
          cursor: 'pointer'
        }}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}
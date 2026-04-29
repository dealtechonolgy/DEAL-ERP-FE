// frontend/components/common/Select.js
export function Select({ options, value, onChange, label, placeholder, darkMode }) {
  const bgColor = darkMode ? '#2d2d4a' : 'white';
  const borderColor = darkMode ? '#2d2d4a' : '#e2e8f0';
  const textColor = darkMode ? 'white' : 'black';
  const labelColor = darkMode ? '#ccc' : '#333';

  return (
    <div style={{ marginBottom: '16px' }}>
      {label && <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: labelColor }}>{label}</label>}
      <select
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

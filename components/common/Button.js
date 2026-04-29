// frontend/components/common/Button.js
export function Button({ children, onClick, variant = 'primary', size = 'md', disabled = false, style = {} }) {
  const variants = {
    primary: { background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' },
    secondary: { background: '#64748b', color: 'white' },
    success: { background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', color: 'white' },
    danger: { background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', color: 'white' },
    warning: { background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', color: 'white' },
    outline: { background: 'transparent', border: '2px solid #667eea', color: '#667eea' }
  };
  
  const sizes = {
    sm: { padding: '6px 12px', fontSize: '12px' },
    md: { padding: '10px 20px', fontSize: '14px' },
    lg: { padding: '14px 28px', fontSize: '16px' }
  };
  
  const baseStyle = {
    border: 'none',
    borderRadius: '40px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.3s ease',
    opacity: disabled ? 0.5 : 1,
    ...variants[variant],
    ...sizes[size],
    ...style
  };
  
  return (
    <button
      onClick={disabled ? undefined : onClick}
      style={baseStyle}
      onMouseEnter={(e) => {
        if (!disabled && variant !== 'outline') {
          e.currentTarget.style.transform = 'scale(1.05)';
          e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {children}
    </button>
  );
}

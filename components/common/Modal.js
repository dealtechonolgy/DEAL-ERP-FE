// frontend/components/common/Modal.js
export function Modal({ isOpen, onClose, title, children, darkMode, maxWidth = '500px' }) {
  if (!isOpen) return null;
  
  const bgColor = darkMode ? '#1a1a2e' : 'white';
  const textColor = darkMode ? 'white' : '#1e293b';
  const closeColor = darkMode ? '#aaa' : '#666';

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.7)',
      backdropFilter: 'blur(5px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        background: bgColor,
        borderRadius: '32px',
        padding: '32px',
        width: '90%',
        maxWidth: maxWidth,
        animation: 'slideUp 0.3s ease'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: textColor }}>{title}</h3>
          <button onClick={onClose} style={{
            background: 'none',
            border: 'none',
            fontSize: '24px',
            cursor: 'pointer',
            color: closeColor
          }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

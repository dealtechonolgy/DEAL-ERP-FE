// frontend/components/construction/ActivityLogs.js
import { Card } from '../common/Card';

export function ActivityLogs({ logs, darkMode }) {
  return (
    <Card title="📜 سجل العمليات" darkMode={darkMode}>
      <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ position: 'sticky', top: 0, background: darkMode ? '#1a1a2e' : 'white' }}>
              <th style={{ padding: '12px', textAlign: 'right', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>التاريخ</th>
              <th style={{ padding: '12px', textAlign: 'right', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>المستخدم</th>
              <th style={{ padding: '12px', textAlign: 'right', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>العملية</th>
              <th style={{ padding: '12px', textAlign: 'right', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>التفاصيل</th>
             </tr>
          </thead>
          <tbody>
            {logs.map(log => (
              <tr key={log.id}>
                <td style={{ padding: '12px', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>{log.timestamp}</td>
                <td style={{ padding: '12px', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                  <span style={{ fontWeight: 'bold' }}>{log.user}</span>
                </td>
                <td style={{ padding: '12px', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                  <span style={{
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    background: log.action.includes('إضافة') ? '#d1fae5' : log.action.includes('حذف') ? '#fee2e2' : '#dbeafe',
                    color: log.action.includes('إضافة') ? '#065f46' : log.action.includes('حذف') ? '#dc2626' : '#1e40af'
                  }}>
                    {log.action}
                  </span>
                </td>
                <td style={{ padding: '12px', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>{log.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {logs.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>لا توجد سجلات لعرضها</div>
        )}
      </div>
    </Card>
  );
}
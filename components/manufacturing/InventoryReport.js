// frontend/components/manufacturing/InventoryReport.js
import { Card } from '../common/Card';
import { StatCard } from '../common/StatCard';

export function InventoryReport({ inventory, darkMode }) {
  const { materials = [], totalValue = 0, totalItems = 0, lowStock = 0 } = inventory;

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        <StatCard icon="📦" label="إجمالي الأصناف" value={totalItems} color="#f093fb" darkMode={darkMode} />
        <StatCard icon="💰" label="قيمة المخزون" value={`${(totalValue / 1000000).toFixed(2)}M`} color="#10b981" darkMode={darkMode} />
        <StatCard icon="⚠️" label="أصناف منخفضة" value={lowStock} color="#f59e0b" darkMode={darkMode} />
      </div>

      <Card title="📊 تفاصيل المخزون" darkMode={darkMode}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                <th style={{ padding: '12px', textAlign: 'right' }}>المادة</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>الوحدة</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>الكمية</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>سعر الشراء</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>القيمة الإجمالية</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>الحالة</th>
              </tr>
            </thead>
            <tbody>
              {materials.map(material => (
                <tr key={material.id} style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                  <td style={{ padding: '12px', fontWeight: 'bold' }}>{material.name}</td>
                  <td style={{ padding: '12px' }}>{material.unit || 'كجم'}</td>
                  <td style={{ padding: '12px' }}>{material.stock}</td>
                  <td style={{ padding: '12px' }}>{material.cost?.toLocaleString()} ج.م</td>
                  <td style={{ padding: '12px', fontWeight: 'bold', color: '#10b981' }}>{(material.stock * material.cost).toLocaleString()} ج.م</td>
                  <td style={{ padding: '12px' }}>
                    {material.stock < 100 ? (
                      <span style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '12px', background: '#fee2e2', color: '#dc2626' }}>⚠️ منخفض</span>
                    ) : (
                      <span style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '12px', background: '#d1fae5', color: '#065f46' }}>✅ جيد</span>
                    )}
                  </td>
                 </tr>
              ))}
            </tbody>
          </table>
          {materials.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>لا توجد مواد في المخزون</div>
          )}
        </div>
      </Card>
    </div>
  );
}
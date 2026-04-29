// frontend/components/construction/FinancialReports.js
import { Card } from '../common/Card';
import { StatCard } from '../common/StatCard';

export function FinancialReports({ projects, materialExpenses, laborExpenses, equipmentExpenses, otherExpenses, darkMode }) {
  
  const totalRevenue = projects.reduce((s, p) => s + (p.revenue || 0), 0)
  const totalMaterialCost = materialExpenses.reduce((s, e) => s + (e.total || 0), 0)
  const totalLaborCost = laborExpenses.reduce((s, e) => s + (e.total || 0), 0)
  const totalEquipmentCost = equipmentExpenses.reduce((s, e) => s + (e.total || 0), 0)
  const totalOtherCost = otherExpenses?.reduce((s, e) => s + (e.amount || 0), 0) || 0
  const totalExpenses = totalMaterialCost + totalLaborCost + totalEquipmentCost + totalOtherCost
  const netProfit = totalRevenue - totalExpenses
  const profitMargin = totalRevenue > 0 ? (netProfit / totalRevenue * 100).toFixed(1) : 0

  const projectProfits = projects.map(p => {
    const material = materialExpenses.filter(e => e.projectId === p.id).reduce((s, e) => s + (e.total || 0), 0)
    const labor = laborExpenses.filter(e => e.projectId === p.id).reduce((s, e) => s + (e.total || 0), 0)
    const equipment = equipmentExpenses.filter(e => e.projectId === p.id).reduce((s, e) => s + (e.total || 0), 0)
    const totalCost = material + labor + equipment
    const profit = (p.revenue || 0) - totalCost
    return { ...p, materialCost: material, laborCost: labor, equipmentCost: equipment, totalCost, profit }
  })

  return (
    <div>
      {/* بطاقات الإحصائيات */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        <StatCard icon="💰" label="إجمالي الإيرادات" value={`${(totalRevenue / 1000000).toFixed(2)}M`} color="#10b981" darkMode={darkMode} />
        <StatCard icon="💸" label="إجمالي المصروفات" value={`${(totalExpenses / 1000000).toFixed(2)}M`} color="#ef4444" darkMode={darkMode} />
        <StatCard icon="📈" label="صافي الربح" value={`${(netProfit / 1000000).toFixed(2)}M`} color={netProfit >= 0 ? "#10b981" : "#ef4444"} darkMode={darkMode} />
        <StatCard icon="📊" label="هامش الربح" value={`${profitMargin}%`} color="#f59e0b" darkMode={darkMode} />
      </div>

      {/* تفاصيل المصروفات */}
      <Card title="💰 تفاصيل المصروفات" darkMode={darkMode} style={{ marginBottom: '24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          <div style={{ padding: '16px', background: darkMode ? '#2d2d4a' : '#f1f5f9', borderRadius: '16px' }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>🧱</div>
            <div style={{ fontWeight: 'bold' }}>المواد</div>
            <div style={{ fontSize: '20px', color: '#3b82f6' }}>{(totalMaterialCost / 1000000).toFixed(2)}M</div>
            <div style={{ fontSize: '12px', color: '#666' }}>{((totalMaterialCost / totalExpenses) * 100).toFixed(1)}% من الإجمالي</div>
          </div>
          <div style={{ padding: '16px', background: darkMode ? '#2d2d4a' : '#f1f5f9', borderRadius: '16px' }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>👷</div>
            <div style={{ fontWeight: 'bold' }}>العمالة</div>
            <div style={{ fontSize: '20px', color: '#10b981' }}>{(totalLaborCost / 1000000).toFixed(2)}M</div>
            <div style={{ fontSize: '12px', color: '#666' }}>{((totalLaborCost / totalExpenses) * 100).toFixed(1)}% من الإجمالي</div>
          </div>
          <div style={{ padding: '16px', background: darkMode ? '#2d2d4a' : '#f1f5f9', borderRadius: '16px' }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>🚜</div>
            <div style={{ fontWeight: 'bold' }}>المعدات</div>
            <div style={{ fontSize: '20px', color: '#f59e0b' }}>{(totalEquipmentCost / 1000000).toFixed(2)}M</div>
            <div style={{ fontSize: '12px', color: '#666' }}>{((totalEquipmentCost / totalExpenses) * 100).toFixed(1)}% من الإجمالي</div>
          </div>
          <div style={{ padding: '16px', background: darkMode ? '#2d2d4a' : '#f1f5f9', borderRadius: '16px' }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>📋</div>
            <div style={{ fontWeight: 'bold' }}>أخرى</div>
            <div style={{ fontSize: '20px', color: '#ef4444' }}>{(totalOtherCost / 1000000).toFixed(2)}M</div>
            <div style={{ fontSize: '12px', color: '#666' }}>{((totalOtherCost / totalExpenses) * 100).toFixed(1)}% من الإجمالي</div>
          </div>
        </div>
      </Card>

      {/* أرباح المشاريع */}
      <Card title="📊 أرباح المشاريع" darkMode={darkMode}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                <th style={{ padding: '12px', textAlign: 'right' }}>المشروع</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>الإيرادات</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>تكلفة المواد</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>تكلفة العمالة</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>تكلفة المعدات</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>إجمالي التكاليف</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>صافي الربح</th>
               </tr>
            </thead>
            <tbody>
              {projectProfits.map(p => (
                <tr key={p.id} style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                  <td style={{ padding: '12px', fontWeight: 'bold' }}>{p.name}</td>
                  <td style={{ padding: '12px' }}>{(p.revenue / 1000000).toFixed(2)}M</td>
                  <td style={{ padding: '12px' }}>{(p.materialCost / 1000000).toFixed(2)}M</td>
                  <td style={{ padding: '12px' }}>{(p.laborCost / 1000000).toFixed(2)}M</td>
                  <td style={{ padding: '12px' }}>{(p.equipmentCost / 1000000).toFixed(2)}M</td>
                  <td style={{ padding: '12px' }}>{(p.totalCost / 1000000).toFixed(2)}M</td>
                  <td style={{ padding: '12px', color: p.profit >= 0 ? '#10b981' : '#ef4444', fontWeight: 'bold' }}>
                    {(p.profit / 1000000).toFixed(2)}M
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
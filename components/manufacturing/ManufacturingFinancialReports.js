// frontend/components/manufacturing/ManufacturingFinancialReports.js
import { useState, useEffect } from 'react';
import { Card } from '../common/Card';
import { StatCard } from '../common/StatCard';
import { Button } from '../common/Button';

export function ManufacturingFinancialReports({ darkMode }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const res = await fetch('/api/mfg-financial-reports');
      const result = await res.json();
      setData(result);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const exportToCSV = () => {
    if (!data) return;
    const headers = ['المنتج', 'سعر البيع', 'تكلفة المواد', 'تكلفة العمالة', 'تكلفة غير مباشرة', 'إجمالي التكلفة', 'صافي الربح', 'هامش الربح'];
    const rows = data.productProfitability?.map(p => [
      p.name,
      p.price,
      p.materialCost || 0,
      p.laborCost || 0,
      p.overheadCost || 0,
      p.totalCost || 0,
      p.profit || 0,
      p.profitMargin + '%'
    ]) || [];
    
    const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'manufacturing_financial_report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '40px' }}>جاري تحميل التقارير...</div>;
  }
  
  if (!data) {
    return <div style={{ textAlign: 'center', padding: '40px' }}>لا توجد بيانات لعرضها</div>;
  }

  const summary = data.summary || { inventoryValue: 0, totalPurchases: 0, totalManufacturingCost: 0, totalProducedValue: 0, grossProfit: 0, grossMargin: 0 };
  const productProfitability = data.productProfitability || [];
  const monthlyStats = data.monthlyStats || {};

  return (
    <div>
      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        <StatCard icon="💰" label="قيمة المخزون" value={`${(summary.inventoryValue / 1000000).toFixed(2)}M`} color="#10b981" darkMode={darkMode} />
        <StatCard icon="📦" label="إجمالي المشتريات" value={`${(summary.totalPurchases / 1000000).toFixed(2)}M`} color="#3b82f6" darkMode={darkMode} />
        <StatCard icon="🏭" label="تكلفة التصنيع" value={`${(summary.totalManufacturingCost / 1000000).toFixed(2)}M`} color="#f59e0b" darkMode={darkMode} />
        <StatCard icon="📈" label="قيمة الإنتاج" value={`${(summary.totalProducedValue / 1000000).toFixed(2)}M`} color="#8b5cf6" darkMode={darkMode} />
        <StatCard icon="💵" label="إجمالي الربح" value={`${(summary.grossProfit / 1000000).toFixed(2)}M`} color="#10b981" darkMode={darkMode} />
        <StatCard icon="📊" label="هامش الربح" value={`${summary.grossMargin}%`} color="#f59e0b" darkMode={darkMode} />
      </div>

      {/* Product Profitability Table */}
      <Card title="📊 ربحية المنتجات" darkMode={darkMode} style={{ marginBottom: '24px' }}>
        <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'flex-end' }}>
          <Button size="sm" onClick={exportToCSV}>📥 تصدير CSV</Button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ padding: '12px', textAlign: 'right', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>المنتج</th>
                <th style={{ padding: '12px', textAlign: 'right', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>سعر البيع</th>
                <th style={{ padding: '12px', textAlign: 'right', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>تكلفة المواد</th>
                <th style={{ padding: '12px', textAlign: 'right', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>تكلفة العمالة</th>
                <th style={{ padding: '12px', textAlign: 'right', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>تكلفة غير مباشرة</th>
                <th style={{ padding: '12px', textAlign: 'right', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>إجمالي التكلفة</th>
                <th style={{ padding: '12px', textAlign: 'right', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>صافي الربح</th>
                <th style={{ padding: '12px', textAlign: 'right', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>هامش الربح</th>
              </tr>
            </thead>
            <tbody>
              {productProfitability.map((p, idx) => (
                <tr key={idx}>
                  <td style={{ padding: '12px', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}`, fontWeight: 'bold' }}>{p.name}</td>
                  <td style={{ padding: '12px', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>{p.price?.toLocaleString()} ج.م</td>
                  <td style={{ padding: '12px', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>{p.materialCost?.toLocaleString()} ج.م</td>
                  <td style={{ padding: '12px', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>{p.laborCost?.toLocaleString()} ج.م</td>
                  <td style={{ padding: '12px', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>{p.overheadCost?.toLocaleString()} ج.م</td>
                  <td style={{ padding: '12px', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>{p.totalCost?.toLocaleString()} ج.م</td>
                  <td style={{ padding: '12px', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}`, color: p.profit >= 0 ? '#10b981' : '#ef4444', fontWeight: 'bold' }}>{p.profit?.toLocaleString()} ج.م</td>
                  <td style={{ padding: '12px', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                    <span style={{ padding: '4px 8px', borderRadius: '12px', background: p.profitMargin >= 20 ? '#d1fae5' : '#fef3c7', color: p.profitMargin >= 20 ? '#065f46' : '#92400e' }}>{p.profitMargin}%</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {productProfitability.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>لا توجد بيانات ربحية للمنتجات</div>
          )}
        </div>
      </Card>

      {/* Monthly Statistics Table */}
      <Card title="📅 الإحصائيات الشهرية" darkMode={darkMode}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ padding: '12px', textAlign: 'right', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>الشهر</th>
                <th style={{ padding: '12px', textAlign: 'right', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>عدد الأوامر</th>
                <th style={{ padding: '12px', textAlign: 'right', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>تكلفة الإنتاج</th>
                <th style={{ padding: '12px', textAlign: 'right', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>الإيرادات</th>
                <th style={{ padding: '12px', textAlign: 'right', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>صافي الربح</th>
                <th style={{ padding: '12px', textAlign: 'right', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>هامش الربح</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(monthlyStats)
                .sort((a, b) => b[0].localeCompare(a[0]))
                .map(([month, stats]) => {
                  const profit = (stats.revenue || 0) - (stats.productionCost || 0);
                  const margin = stats.revenue > 0 ? (profit / stats.revenue * 100).toFixed(1) : 0;
                  return (
                    <tr key={month}>
                      <td style={{ padding: '12px', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}`, fontWeight: 'bold' }}>{month}</td>
                      <td style={{ padding: '12px', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>{stats.orders || 0}</td>
                      <td style={{ padding: '12px', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>{(stats.productionCost || 0).toLocaleString()} ج.م</td>
                      <td style={{ padding: '12px', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>{(stats.revenue || 0).toLocaleString()} ج.م</td>
                      <td style={{ padding: '12px', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}`, color: profit >= 0 ? '#10b981' : '#ef4444', fontWeight: 'bold' }}>{profit.toLocaleString()} ج.م</td>
                      <td style={{ padding: '12px', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>{margin}%</td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
          {Object.keys(monthlyStats).length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>لا توجد بيانات شهرية</div>
          )}
        </div>
      </Card>
    </div>
  );
}

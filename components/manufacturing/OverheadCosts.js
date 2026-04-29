// frontend/components/manufacturing/OverheadCosts.js
import { useState, useEffect } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Input } from '../common/Input';

export function OverheadCosts({ costs, onUpdate, darkMode }) {
  const [localCosts, setLocalCosts] = useState(costs || {
    electricity: 0,
    water: 0,
    rent: 0,
    maintenance: 0,
    other: 0
  });

  useEffect(() => {
    if (costs) setLocalCosts(costs);
  }, [costs]);

  const handleSave = () => {
    onUpdate(localCosts);
    alert('✅ تم حفظ التكاليف غير المباشرة');
  };

  const totalOverhead = Object.values(localCosts).reduce((a, b) => a + (parseFloat(b) || 0), 0);

  return (
    <Card title="💰 التكاليف غير المباشرة (المصاريف التشغيلية)" darkMode={darkMode}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: '#666' }}>💡 كهرباء</label>
          <Input 
            type="number" 
            value={localCosts.electricity} 
            onChange={(e) => setLocalCosts({...localCosts, electricity: e.target.value})} 
            darkMode={darkMode} 
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: '#666' }}>💧 مياه</label>
          <Input 
            type="number" 
            value={localCosts.water} 
            onChange={(e) => setLocalCosts({...localCosts, water: e.target.value})} 
            darkMode={darkMode} 
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: '#666' }}>🏢 إيجار</label>
          <Input 
            type="number" 
            value={localCosts.rent} 
            onChange={(e) => setLocalCosts({...localCosts, rent: e.target.value})} 
            darkMode={darkMode} 
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: '#666' }}>🔧 صيانة</label>
          <Input 
            type="number" 
            value={localCosts.maintenance} 
            onChange={(e) => setLocalCosts({...localCosts, maintenance: e.target.value})} 
            darkMode={darkMode} 
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: '#666' }}>📋 أخرى</label>
          <Input 
            type="number" 
            value={localCosts.other} 
            onChange={(e) => setLocalCosts({...localCosts, other: e.target.value})} 
            darkMode={darkMode} 
          />
        </div>
      </div>
      
      <div style={{ padding: '16px', background: '#d1fae5', borderRadius: '16px', marginBottom: '16px', textAlign: 'center' }}>
        <div style={{ fontSize: '14px', color: '#666' }}>إجمالي التكاليف غير المباشرة (شهرياً)</div>
        <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#065f46' }}>{totalOverhead.toLocaleString()} ج.م</div>
      </div>
      
      <Button onClick={handleSave}>💾 حفظ التكاليف</Button>
    </Card>
  );
}

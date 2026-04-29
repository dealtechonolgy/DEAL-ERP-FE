// frontend/components/construction/MaterialsList.js
import { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';
import { Select } from '../common/Select';

export function MaterialsList({ materials, onAddMaterial, darkMode }) {
  const [showModal, setShowModal] = useState(false);
  const [newMaterial, setNewMaterial] = useState({ name: '', unit: 'طن', price: '', minStock: '' });

  const handleAddMaterial = () => {
    if (!newMaterial.name) {
      alert('الرجاء إدخال اسم المادة');
      return;
    }
    onAddMaterial(newMaterial);
    setShowModal(false);
    setNewMaterial({ name: '', unit: 'طن', price: '', minStock: '' });
  };

  const getTotalStock = (material) => {
    if (typeof material.currentStock === 'object') {
      return Object.values(material.currentStock).reduce((a, b) => a + (b || 0), 0);
    }
    return material.currentStock || 0;
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <Button onClick={() => setShowModal(true)}>📦 إضافة مادة جديدة</Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {materials.map(material => (
          <Card key={material.id} darkMode={darkMode}>
            <div style={{ marginBottom: '8px' }}>
              <span style={{ fontWeight: 'bold', fontSize: '16px' }}>{material.name}</span>
              <span style={{ fontSize: '12px', color: '#666', marginRight: '8px' }}>({material.unit})</span>
            </div>
            <div style={{ fontSize: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ color: '#666' }}>سعر الوحدة:</span>
                <strong>{material.price?.toLocaleString()} ج.م</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ color: '#666' }}>المخزون الرئيسي:</span>
                <strong>{typeof material.currentStock === 'object' ? material.currentStock.main || 0 : material.currentStock}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#666' }}>إجمالي المخزون:</span>
                <strong style={{ color: '#10b981' }}>{getTotalStock(material)}</strong>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="📦 إضافة مادة جديدة" darkMode={darkMode}>
        <Input label="اسم المادة" value={newMaterial.name} onChange={(e) => setNewMaterial({...newMaterial, name: e.target.value})} darkMode={darkMode} />
        <Select 
          label="وحدة القياس"
          options={[
            { value: 'طن', label: 'طن' },
            { value: 'كجم', label: 'كجم' },
            { value: 'م³', label: 'م³' },
            { value: 'قطعة', label: 'قطعة' }
          ]}
          value={newMaterial.unit}
          onChange={(e) => setNewMaterial({...newMaterial, unit: e.target.value})}
          darkMode={darkMode}
        />
        <Input type="number" label="سعر الوحدة" value={newMaterial.price} onChange={(e) => setNewMaterial({...newMaterial, price: e.target.value})} darkMode={darkMode} />
        <Input type="number" label="الحد الأدنى للمخزون" value={newMaterial.minStock} onChange={(e) => setNewMaterial({...newMaterial, minStock: e.target.value})} darkMode={darkMode} />
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <Button onClick={handleAddMaterial}>إضافة</Button>
          <Button variant="secondary" onClick={() => setShowModal(false)}>إلغاء</Button>
        </div>
      </Modal>
    </div>
  );
}
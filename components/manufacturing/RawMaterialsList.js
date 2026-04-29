// frontend/components/manufacturing/RawMaterialsList.js
import { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';
import { Select } from '../common/Select';

export function RawMaterialsList({ materials, onAddMaterial, darkMode }) {
  const [showModal, setShowModal] = useState(false);
  const [newMaterial, setNewMaterial] = useState({ name: '', unit: 'كجم', cost: '', stock: '' });

  const handleAddMaterial = () => {
    if (!newMaterial.name) {
      alert('الرجاء إدخال اسم المادة');
      return;
    }
    onAddMaterial(newMaterial);
    setShowModal(false);
    setNewMaterial({ name: '', unit: 'كجم', cost: '', stock: '' });
  };

  return (
    <div>
      <Button onClick={() => setShowModal(true)} style={{ marginBottom: '20px' }}>+ إضافة مادة خام</Button>
      
      <Card darkMode={darkMode}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ padding: '12px', textAlign: 'right' }}>المادة</th>
              <th style={{ padding: '12px', textAlign: 'right' }}>الوحدة</th>
              <th style={{ padding: '12px', textAlign: 'right' }}>المخزون</th>
              <th style={{ padding: '12px', textAlign: 'right' }}>سعر الوحدة</th>
              <th style={{ padding: '12px', textAlign: 'right' }}>القيمة</th>
            </tr>
          </thead>
          <tbody>
            {materials.map(m => (
              <tr key={m.id}>
                <td style={{ padding: '12px' }}>{m.name}</td>
                <td style={{ padding: '12px' }}>{m.unit}</td>
                <td style={{ padding: '12px' }}>{m.stock}</td>
                <td style={{ padding: '12px' }}>{m.cost} ج.م</td>
                <td style={{ padding: '12px' }}>{(m.stock * m.cost).toLocaleString()} ج.م</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="إضافة مادة خام" darkMode={darkMode}>
        <Input label="اسم المادة" value={newMaterial.name} onChange={(e) => setNewMaterial({...newMaterial, name: e.target.value})} darkMode={darkMode} />
        <Input label="سعر الوحدة" type="number" value={newMaterial.cost} onChange={(e) => setNewMaterial({...newMaterial, cost: e.target.value})} darkMode={darkMode} />
        <Input label="المخزون الافتتاحي" type="number" value={newMaterial.stock} onChange={(e) => setNewMaterial({...newMaterial, stock: e.target.value})} darkMode={darkMode} />
        <Button onClick={handleAddMaterial}>إضافة</Button>
        <Button variant="secondary" onClick={() => setShowModal(false)}>إلغاء</Button>
      </Modal>
    </div>
  );
}

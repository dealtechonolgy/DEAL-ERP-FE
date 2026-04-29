// frontend/components/construction/TransfersList.js
import { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';
import { Select } from '../common/Select';

export function TransfersList({ transfers, materials, projects, onAddTransfer, darkMode }) {
  const [showModal, setShowModal] = useState(false);
  const [newTransfer, setNewTransfer] = useState({
    materialId: '',
    quantity: '',
    fromWarehouse: 'main',
    toWarehouse: '',
    notes: ''
  });

  const handleAddTransfer = () => {
    if (!newTransfer.materialId || !newTransfer.quantity || !newTransfer.toWarehouse) {
      alert('الرجاء إدخال جميع البيانات');
      return;
    }
    onAddTransfer(newTransfer);
    setShowModal(false);
    setNewTransfer({ materialId: '', quantity: '', fromWarehouse: 'main', toWarehouse: '', notes: '' });
  };

  const getMaterialName = (id) => materials.find(m => m.id === id)?.name || 'غير محدد';
  
  const getWarehouseName = (warehouse) => {
    if (warehouse === 'main') return 'المخزن الرئيسي';
    const projectId = parseInt(warehouse.replace('project', ''));
    const project = projects.find(p => p.id === projectId);
    return project ? project.name : warehouse;
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <Button onClick={() => setShowModal(true)}>🔄 تحويل مواد جديد</Button>
      </div>

      <Card darkMode={darkMode}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                <th style={{ padding: '12px', textAlign: 'right' }}>التاريخ</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>المادة</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>الكمية</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>من</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>إلى</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>ملاحظات</th>
               </tr>
            </thead>
            <tbody>
              {transfers.map(transfer => (
                <tr key={transfer.id} style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                  <td style={{ padding: '12px' }}>{transfer.date}</td>
                  <td style={{ padding: '12px', fontWeight: 'bold' }}>{getMaterialName(transfer.material_id)}</td>
                  <td style={{ padding: '12px' }}>{transfer.quantity}</td>
                  <td style={{ padding: '12px' }}>{getWarehouseName(transfer.from_warehouse)}</td>
                  <td style={{ padding: '12px' }}>{getWarehouseName(transfer.to_warehouse)}</td>
                  <td style={{ padding: '12px' }}>{transfer.notes || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {transfers.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>لا توجد تحويلات</div>
          )}
        </div>
      </Card>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="🔄 تحويل مواد" darkMode={darkMode}>
        <Select 
          label="المادة"
          options={materials.map(m => ({ value: m.id, label: m.name }))}
          value={newTransfer.materialId}
          onChange={(e) => setNewTransfer({...newTransfer, materialId: e.target.value})}
          placeholder="اختر المادة"
          darkMode={darkMode}
        />
        <Input type="number" label="الكمية" value={newTransfer.quantity} onChange={(e) => setNewTransfer({...newTransfer, quantity: e.target.value})} darkMode={darkMode} />
        <Select 
          label="من مخزن"
          options={[
            { value: 'main', label: 'المخزن الرئيسي' },
            ...projects.map(p => ({ value: `project${p.id}`, label: p.name }))
          ]}
          value={newTransfer.fromWarehouse}
          onChange={(e) => setNewTransfer({...newTransfer, fromWarehouse: e.target.value})}
          darkMode={darkMode}
        />
        <Select 
          label="إلى مخزن"
          options={[
            { value: 'main', label: 'المخزن الرئيسي' },
            ...projects.map(p => ({ value: `project${p.id}`, label: p.name }))
          ]}
          value={newTransfer.toWarehouse}
          onChange={(e) => setNewTransfer({...newTransfer, toWarehouse: e.target.value})}
          darkMode={darkMode}
        />
        <Input label="ملاحظات" value={newTransfer.notes} onChange={(e) => setNewTransfer({...newTransfer, notes: e.target.value})} darkMode={darkMode} />
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <Button onClick={handleAddTransfer}>تنفيذ التحويل</Button>
          <Button variant="secondary" onClick={() => setShowModal(false)}>إلغاء</Button>
        </div>
      </Modal>
    </div>
  );
}
// frontend/components/construction/SuppliersList.js
import { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';

export function SuppliersList({ suppliers, onAddSupplier, onDeleteSupplier, darkMode }) {
  const [showModal, setShowModal] = useState(false);
  const [newSupplier, setNewSupplier] = useState({ name: '', contact: '', phone: '', email: '', address: '' });

  const handleAddSupplier = () => {
    if (!newSupplier.name) {
      alert('الرجاء إدخال اسم المورد');
      return;
    }
    onAddSupplier(newSupplier);
    setShowModal(false);
    setNewSupplier({ name: '', contact: '', phone: '', email: '', address: '' });
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <Button onClick={() => setShowModal(true)}>🏭 إضافة مورد جديد</Button>
      </div>

      <Card darkMode={darkMode}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                <th style={{ textAlign: 'right', padding: '12px' }}>المورد</th>
                <th style={{ textAlign: 'right', padding: '12px' }}>جهة الاتصال</th>
                <th style={{ textAlign: 'right', padding: '12px' }}>الهاتف</th>
                <th style={{ textAlign: 'right', padding: '12px' }}>البريد الإلكتروني</th>
                <th style={{ textAlign: 'right', padding: '12px' }}>العنوان</th>
                <th style={{ textAlign: 'right', padding: '12px' }}></th>
              </tr>
            </thead>
            <tbody>
              {suppliers.map(supplier => (
                <tr key={supplier.id} style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                  <td style={{ padding: '12px', fontWeight: 'bold' }}>{supplier.name}</td>
                  <td style={{ padding: '12px' }}>{supplier.contact || '-'}</td>
                  <td style={{ padding: '12px' }}>{supplier.phone || '-'}</td>
                  <td style={{ padding: '12px' }}>{supplier.email || '-'}</td>
                  <td style={{ padding: '12px' }}>{supplier.address || '-'}</td>
                  <td style={{ padding: '12px' }}>
                    <Button variant="danger" size="sm" onClick={() => onDeleteSupplier(supplier.id)}>🗑️</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {suppliers.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
              لا توجد موردين. ابدأ بإضافة مورد جديد!
            </div>
          )}
        </div>
      </Card>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="🏭 إضافة مورد جديد" darkMode={darkMode}>
        <Input label="اسم المورد" value={newSupplier.name} onChange={(e) => setNewSupplier({...newSupplier, name: e.target.value})} darkMode={darkMode} required />
        <Input label="جهة الاتصال" value={newSupplier.contact} onChange={(e) => setNewSupplier({...newSupplier, contact: e.target.value})} darkMode={darkMode} />
        <Input label="رقم الهاتف" value={newSupplier.phone} onChange={(e) => setNewSupplier({...newSupplier, phone: e.target.value})} darkMode={darkMode} />
        <Input label="البريد الإلكتروني" value={newSupplier.email} onChange={(e) => setNewSupplier({...newSupplier, email: e.target.value})} darkMode={darkMode} />
        <Input label="العنوان" value={newSupplier.address} onChange={(e) => setNewSupplier({...newSupplier, address: e.target.value})} darkMode={darkMode} />
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <Button onClick={handleAddSupplier}>إضافة</Button>
          <Button variant="secondary" onClick={() => setShowModal(false)}>إلغاء</Button>
        </div>
      </Modal>
    </div>
  );
}
// frontend/components/manufacturing/ManufacturingPurchasesList.js
import { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';
import { Select } from '../common/Select';

export function ManufacturingPurchasesList({ purchases, suppliers, materials, onAddPurchase, onReceivePurchase, darkMode }) {
  const [showModal, setShowModal] = useState(false);
  const [newPurchase, setNewPurchase] = useState({ supplierId: '', materialId: '', quantity: '', price: '' });

  const handleAddPurchase = () => {
    if (!newPurchase.supplierId || !newPurchase.materialId || !newPurchase.quantity) {
      alert('الرجاء إدخال جميع البيانات');
      return;
    }
    onAddPurchase(newPurchase);
    setShowModal(false);
    setNewPurchase({ supplierId: '', materialId: '', quantity: '', price: '' });
  };

  const getSupplierName = (id) => suppliers.find(s => s.id === id)?.name || 'غير محدد';
  const getMaterialName = (id) => materials.find(m => m.id === id)?.name || 'غير محدد';

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <Button onClick={() => setShowModal(true)}>📦 أمر شراء جديد</Button>
      </div>

      <Card darkMode={darkMode}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                <th style={{ padding: '12px', textAlign: 'right' }}>التاريخ</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>المورد</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>المادة</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>الكمية</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>سعر الوحدة</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>الإجمالي</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>الحالة</th>
                <th style={{ padding: '12px', textAlign: 'right' }}></th>
              </tr>
            </thead>
            <tbody>
              {purchases.map(purchase => (
                <tr key={purchase.id} style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                  <td style={{ padding: '12px' }}>{purchase.date}</td>
                  <td style={{ padding: '12px' }}>{getSupplierName(purchase.supplier_id)}</td>
                  <td style={{ padding: '12px' }}>{getMaterialName(purchase.material_id)}</td>
                  <td style={{ padding: '12px' }}>{purchase.quantity}</td>
                  <td style={{ padding: '12px' }}>{purchase.price?.toLocaleString()} ج.م</td>
                  <td style={{ padding: '12px', fontWeight: 'bold' }}>{(purchase.quantity * purchase.price).toLocaleString()} ج.م</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{
                      padding: '4px 12px', borderRadius: '20px', fontSize: '12px',
                      background: purchase.status === 'pending' ? '#fef3c7' : '#d1fae5',
                      color: purchase.status === 'pending' ? '#92400e' : '#065f46'
                    }}>
                      {purchase.status === 'pending' ? '⏳ معلق' : '✅ تم الاستلام'}
                    </span>
                  </td>
                  <td style={{ padding: '12px' }}>
                    {purchase.status === 'pending' && (
                      <Button size="sm" onClick={() => onReceivePurchase(purchase.id)}>استلام</Button>
                    )}
                  </td>
                 </tr>
              ))}
            </tbody>
          </table>
          {purchases.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>لا توجد مشتريات. أضف أمر شراء جديد!</div>
          )}
        </div>
      </Card>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="📦 أمر شراء جديد" darkMode={darkMode}>
        <Select 
          label="المورد"
          options={suppliers.map(s => ({ value: s.id, label: s.name }))}
          value={newPurchase.supplierId}
          onChange={(e) => setNewPurchase({...newPurchase, supplierId: e.target.value})}
          placeholder="اختر المورد"
          darkMode={darkMode}
        />
        <Select 
          label="المادة"
          options={materials.map(m => ({ value: m.id, label: `${m.name} - المخزون الحالي: ${m.stock}` }))}
          value={newPurchase.materialId}
          onChange={(e) => setNewPurchase({...newPurchase, materialId: e.target.value})}
          placeholder="اختر المادة"
          darkMode={darkMode}
        />
        <Input type="number" label="الكمية" value={newPurchase.quantity} onChange={(e) => setNewPurchase({...newPurchase, quantity: e.target.value})} darkMode={darkMode} />
        <Input type="number" label="سعر الوحدة" value={newPurchase.price} onChange={(e) => setNewPurchase({...newPurchase, price: e.target.value})} darkMode={darkMode} />
        <div style={{ marginTop: '16px', padding: '12px', background: '#f1f5f9', borderRadius: '12px' }}>
          <div style={{ fontSize: '14px', fontWeight: 'bold' }}>معاينة الإجمالي:</div>
          <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#10b981' }}>
            {(newPurchase.quantity * (newPurchase.price || 0)).toLocaleString()} ج.م
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <Button onClick={handleAddPurchase}>إضافة الأمر</Button>
          <Button variant="secondary" onClick={() => setShowModal(false)}>إلغاء</Button>
        </div>
      </Modal>
    </div>
  );
}
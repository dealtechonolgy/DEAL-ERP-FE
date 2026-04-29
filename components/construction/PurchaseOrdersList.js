// frontend/components/construction/PurchaseOrdersList.js
import { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';
import { Select } from '../common/Select';

export function PurchaseOrdersList({ purchaseOrders, suppliers, materials, onAddOrder, onReceiveOrder, darkMode }) {
  const [showModal, setShowModal] = useState(false);
  const [newOrder, setNewOrder] = useState({ supplierId: '', materialId: '', quantity: '', price: '' });

  const handleAddOrder = () => {
    if (!newOrder.supplierId || !newOrder.materialId || !newOrder.quantity) {
      alert('الرجاء إدخال جميع البيانات');
      return;
    }
    onAddOrder(newOrder);
    setShowModal(false);
    setNewOrder({ supplierId: '', materialId: '', quantity: '', price: '' });
  };

  const getSupplierName = (id) => suppliers.find(s => s.id === id)?.name || 'غير محدد';
  const getMaterialName = (id) => materials.find(m => m.id === id)?.name || 'غير محدد';

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <Button onClick={() => setShowModal(true)}>📋 أمر شراء جديد</Button>
      </div>

      <Card darkMode={darkMode}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                <th style={{ textAlign: 'right', padding: '12px' }}>التاريخ</th>
                <th style={{ textAlign: 'right', padding: '12px' }}>المورد</th>
                <th style={{ textAlign: 'right', padding: '12px' }}>المادة</th>
                <th style={{ textAlign: 'right', padding: '12px' }}>الكمية</th>
                <th style={{ textAlign: 'right', padding: '12px' }}>سعر الوحدة</th>
                <th style={{ textAlign: 'right', padding: '12px' }}>الإجمالي</th>
                <th style={{ textAlign: 'right', padding: '12px' }}>الحالة</th>
                <th style={{ textAlign: 'right', padding: '12px' }}></th>
              </tr>
            </thead>
            <tbody>
              {purchaseOrders.map(order => (
                <tr key={order.id} style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                  <td style={{ padding: '12px' }}>{order.date}</td>
                  <td style={{ padding: '12px' }}>{getSupplierName(order.supplierId)}</td>
                  <td style={{ padding: '12px' }}>{getMaterialName(order.materialId)}</td>
                  <td style={{ padding: '12px' }}>{order.quantity}</td>
                  <td style={{ padding: '12px' }}>{order.price?.toLocaleString()} ج.م</td>
                  <td style={{ padding: '12px', fontWeight: 'bold' }}>{(order.quantity * (order.price || 0)).toLocaleString()} ج.م</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      background: order.status === 'pending' ? '#fef3c7' : '#d1fae5',
                      color: order.status === 'pending' ? '#92400e' : '#065f46'
                    }}>
                      {order.status === 'pending' ? '⏳ معلق' : '✅ تم الاستلام'}
                    </span>
                  </td>
                  <td style={{ padding: '12px' }}>
                    {order.status === 'pending' && (
                      <Button size="sm" onClick={() => onReceiveOrder(order.id)}>استلام</Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {purchaseOrders.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
              لا توجد أوامر شراء. ابدأ بإضافة أمر شراء جديد!
            </div>
          )}
        </div>
      </Card>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="📋 أمر شراء جديد" darkMode={darkMode}>
        <Select 
          label="المورد"
          options={suppliers.map(s => ({ value: s.id, label: s.name }))}
          value={newOrder.supplierId}
          onChange={(e) => setNewOrder({...newOrder, supplierId: e.target.value})}
          placeholder="اختر المورد"
          darkMode={darkMode}
        />
        <Select 
          label="المادة"
          options={materials.map(m => ({ value: m.id, label: m.name }))}
          value={newOrder.materialId}
          onChange={(e) => setNewOrder({...newOrder, materialId: e.target.value})}
          placeholder="اختر المادة"
          darkMode={darkMode}
        />
        <Input type="number" label="الكمية" value={newOrder.quantity} onChange={(e) => setNewOrder({...newOrder, quantity: e.target.value})} darkMode={darkMode} />
        <Input type="number" label="سعر الوحدة" value={newOrder.price} onChange={(e) => setNewOrder({...newOrder, price: e.target.value})} darkMode={darkMode} />
        <div style={{ marginTop: '16px', padding: '12px', background: '#f1f5f9', borderRadius: '12px' }}>
          <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '4px' }}>معاينة الإجمالي:</div>
          <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#10b981' }}>
            {(newOrder.quantity * (newOrder.price || 0)).toLocaleString()} ج.م
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <Button onClick={handleAddOrder}>إضافة الأمر</Button>
          <Button variant="secondary" onClick={() => setShowModal(false)}>إلغاء</Button>
        </div>
      </Modal>
    </div>
  );
}
// frontend/components/manufacturing/WorkOrdersList.js
import { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';
import { Select } from '../common/Select';

export function WorkOrdersList({ workOrders, products, onAddWorkOrder, onStartProduction, onCompleteProduction, darkMode }) {
  const [showModal, setShowModal] = useState(false);
  const [newOrder, setNewOrder] = useState({ productId: '', quantity: '' });

  const handleAddOrder = () => {
    if (!newOrder.productId || !newOrder.quantity) {
      alert('الرجاء اختيار المنتج وإدخال الكمية');
      return;
    }
    onAddWorkOrder(newOrder);
    setShowModal(false);
    setNewOrder({ productId: '', quantity: '' });
  };

  const getProductName = (productId) => {
    const product = products.find(p => p.id === productId);
    return product ? product.name : 'غير محدد';
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <Button onClick={() => setShowModal(true)}>📝 أمر تصنيع جديد</Button>
      </div>

      <div style={{ display: 'grid', gap: '20px' }}>
        {workOrders.map(order => (
          <Card key={order.id} darkMode={darkMode}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontWeight: 'bold', fontSize: '16px' }}>{order.productName}</span>
              <span style={{
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '12px',
                background: order.status === 'pending' ? '#fef3c7' : order.status === 'in-progress' ? '#dbeafe' : '#d1fae5',
                color: order.status === 'pending' ? '#92400e' : order.status === 'in-progress' ? '#1e40af' : '#065f46'
              }}>
                {order.status === 'pending' ? '⏳ معلق' : order.status === 'in-progress' ? '🔄 قيد التنفيذ' : '✅ مكتمل'}
              </span>
            </div>
            <div style={{ fontSize: '14px', marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ color: '#666' }}>الكمية المطلوبة:</span>
                <strong>{order.quantity}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ color: '#666' }}>المنجز:</span>
                <strong>{order.completed}</strong>
              </div>
              <div style={{ marginTop: '8px' }}>
                <div style={{ height: '8px', background: '#e2e8f0', borderRadius: '10px', overflow: 'hidden' }}>
                  <div style={{ width: `${(order.completed / order.quantity) * 100}%`, height: '100%', background: 'linear-gradient(90deg, #10b981, #059669)', borderRadius: '10px' }}></div>
                </div>
              </div>
              {order.totalCost > 0 && (
                <div style={{ marginTop: '8px', padding: '8px', background: '#f1f5f9', borderRadius: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                    <span>تكلفة المواد:</span>
                    <strong>{order.materialCost?.toLocaleString()} ج.م</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                    <span>تكلفة الإنتاج:</span>
                    <strong>{order.productionCost?.toLocaleString()} ج.م</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginTop: '4px', paddingTop: '4px', borderTop: '1px solid #e2e8f0' }}>
                    <span>الإجمالي:</span>
                    <strong style={{ color: '#10b981' }}>{order.totalCost?.toLocaleString()} ج.م</strong>
                  </div>
                </div>
              )}
            </div>
            {order.status === 'pending' && (
              <Button size="sm" onClick={() => onStartProduction(order.id)}>▶️ بدء التصنيع</Button>
            )}
            {order.status === 'in-progress' && (
              <Button variant="success" size="sm" onClick={() => onCompleteProduction(order.id)}>✅ إكمال التصنيع</Button>
            )}
          </Card>
        ))}
        {workOrders.length === 0 && (
          <Card darkMode={darkMode}>
            <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
              لا توجد أوامر تصنيع. ابدأ بإضافة أمر جديد!
            </div>
          </Card>
        )}
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="📝 أمر تصنيع جديد" darkMode={darkMode}>
        <Select 
          label="المنتج"
          options={products.map(p => ({ value: p.id, label: `${p.name} - ${p.price} ج.م` }))}
          value={newOrder.productId}
          onChange={(e) => setNewOrder({...newOrder, productId: e.target.value})}
          placeholder="اختر المنتج"
          darkMode={darkMode}
        />
        <Input type="number" label="الكمية" value={newOrder.quantity} onChange={(e) => setNewOrder({...newOrder, quantity: e.target.value})} darkMode={darkMode} />
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <Button onClick={handleAddOrder}>إضافة الأمر</Button>
          <Button variant="secondary" onClick={() => setShowModal(false)}>إلغاء</Button>
        </div>
      </Modal>
    </div>
  );
}
// frontend/components/manufacturing/ProductionStepsList.js
import { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';

export function ProductionStepsList({ steps, onAddStep, onDeleteStep, darkMode }) {
  const [showModal, setShowModal] = useState(false);
  const [newStep, setNewStep] = useState({ name: '', hourlyRate: '', hours: '' });

  const handleAddStep = () => {
    if (!newStep.name) {
      alert('الرجاء إدخال اسم المرحلة');
      return;
    }
    onAddStep(newStep);
    setShowModal(false);
    setNewStep({ name: '', hourlyRate: '', hours: '' });
  };

  const calculateCost = (step) => {
    return step.hourlyRate * step.hours;
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <Button onClick={() => setShowModal(true)}>⚙️ إضافة مرحلة إنتاج</Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {steps.map(step => (
          <Card key={step.id} darkMode={darkMode}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontWeight: 'bold', fontSize: '16px' }}>{step.name}</span>
              <Button variant="danger" size="sm" onClick={() => onDeleteStep(step.id)}>🗑️</Button>
            </div>
            <div style={{ fontSize: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ color: '#666' }}>تكلفة الساعة:</span>
                <strong>{step.hourlyRate?.toLocaleString()} ج.م</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ color: '#666' }}>ساعات لكل وحدة:</span>
                <strong>{step.hours} ساعة</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', paddingTop: '8px', borderTop: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                <span style={{ color: '#666' }}>تكلفة الوحدة:</span>
                <strong style={{ color: '#10b981' }}>{calculateCost(step).toLocaleString()} ج.م</strong>
              </div>
            </div>
          </Card>
        ))}
        
        {steps.length === 0 && (
          <Card darkMode={darkMode}>
            <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
              لا توجد مراحل إنتاج. ابدأ بإضافة مرحلة!
            </div>
          </Card>
        )}

        {/* عرض إجمالي تكلفة الإنتاج لكل وحدة */}
        {steps.length > 0 && (
          <Card darkMode={darkMode} style={{ background: '#d1fae5' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>إجمالي تكلفة الإنتاج لكل وحدة</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#065f46' }}>
                {steps.reduce((total, step) => total + (step.hourlyRate * step.hours), 0).toLocaleString()} ج.م
              </div>
            </div>
          </Card>
        )}
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="⚙️ إضافة مرحلة إنتاج جديدة" darkMode={darkMode}>
        <Input label="اسم المرحلة" value={newStep.name} onChange={(e) => setNewStep({...newStep, name: e.target.value})} darkMode={darkMode} />
        <Input type="number" label="تكلفة الساعة" value={newStep.hourlyRate} onChange={(e) => setNewStep({...newStep, hourlyRate: e.target.value})} darkMode={darkMode} />
        <Input type="number" label="عدد الساعات لكل وحدة" value={newStep.hours} onChange={(e) => setNewStep({...newStep, hours: e.target.value})} darkMode={darkMode} />
        <div style={{ marginTop: '16px', padding: '12px', background: '#f1f5f9', borderRadius: '12px' }}>
          <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '4px' }}>معاينة التكلفة:</div>
          <div style={{ fontSize: '12px', color: '#666' }}>
            تكلفة الوحدة = {newStep.hourlyRate || 0} × {newStep.hours || 0} = <strong>{(newStep.hourlyRate || 0) * (newStep.hours || 0)} ج.م</strong>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <Button onClick={handleAddStep}>إضافة المرحلة</Button>
          <Button variant="secondary" onClick={() => setShowModal(false)}>إلغاء</Button>
        </div>
      </Modal>
    </div>
  );
}
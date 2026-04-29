// frontend/components/construction/WorkersList.js
import { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';
import { Select } from '../common/Select';

export function WorkersList({ workers, projects, onAddWorker, onDeleteWorker, darkMode }) {
  const [showModal, setShowModal] = useState(false);
  const [newWorker, setNewWorker] = useState({ name: '', role: '', salary: '', phone: '', projectId: '' });

  const handleAddWorker = () => {
    if (!newWorker.name || !newWorker.role || !newWorker.projectId) {
      alert('الرجاء إدخال جميع البيانات المطلوبة');
      return;
    }
    onAddWorker(newWorker);
    setShowModal(false);
    setNewWorker({ name: '', role: '', salary: '', phone: '', projectId: '' });
  };

  const getProjectName = (projectId) => {
    const project = projects.find(p => p.id === projectId);
    return project ? project.name : 'غير محدد';
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <Button onClick={() => setShowModal(true)}>👷 إضافة عامل جديد</Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {workers.map(worker => (
          <Card key={worker.id} darkMode={darkMode}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div>
                <span style={{ fontWeight: 'bold', fontSize: '16px' }}>{worker.name}</span>
                <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>{worker.role}</div>
              </div>
              <Button variant="danger" size="sm" onClick={() => onDeleteWorker(worker.id)}>🗑️</Button>
            </div>
            <div style={{ fontSize: '14px', marginTop: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ color: '#666' }}>الراتب:</span>
                <strong>{worker.salary?.toLocaleString()} ج.م</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#666' }}>المشروع:</span>
                <strong>{getProjectName(worker.projectId)}</strong>
              </div>
              {worker.phone && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                  <span style={{ color: '#666' }}>الهاتف:</span>
                  <strong>{worker.phone}</strong>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="👷 إضافة عامل جديد" darkMode={darkMode}>
        <Input label="اسم العامل" value={newWorker.name} onChange={(e) => setNewWorker({...newWorker, name: e.target.value})} darkMode={darkMode} />
        <Input label="المهنة" value={newWorker.role} onChange={(e) => setNewWorker({...newWorker, role: e.target.value})} darkMode={darkMode} />
        <Input type="number" label="الراتب الشهري" value={newWorker.salary} onChange={(e) => setNewWorker({...newWorker, salary: e.target.value})} darkMode={darkMode} />
        <Input label="رقم الهاتف" value={newWorker.phone} onChange={(e) => setNewWorker({...newWorker, phone: e.target.value})} darkMode={darkMode} />
        <Select 
          label="المشروع"
          options={projects.map(p => ({ value: p.id, label: p.name }))}
          value={newWorker.projectId}
          onChange={(e) => setNewWorker({...newWorker, projectId: e.target.value})}
          placeholder="اختر المشروع"
          darkMode={darkMode}
        />
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <Button onClick={handleAddWorker}>إضافة</Button>
          <Button variant="secondary" onClick={() => setShowModal(false)}>إلغاء</Button>
        </div>
      </Modal>
    </div>
  );
}
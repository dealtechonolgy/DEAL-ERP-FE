// frontend/components/construction/MaterialRequestsList.js
import { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';
import { Select } from '../common/Select';

export function MaterialRequestsList({ requests, projects, materials, onAddRequest, onApproveRequest, onRejectRequest, darkMode }) {
  const [showModal, setShowModal] = useState(false);
  const [newRequest, setNewRequest] = useState({ projectId: '', materialId: '', quantity: '', priority: 'normal', notes: '' });

  const handleAddRequest = () => {
    if (!newRequest.projectId || !newRequest.materialId || !newRequest.quantity) {
      alert('الرجاء إدخال جميع البيانات');
      return;
    }
    onAddRequest(newRequest);
    setShowModal(false);
    setNewRequest({ projectId: '', materialId: '', quantity: '', priority: 'normal', notes: '' });
  };

  const getProjectName = (id) => projects.find(p => p.id === id)?.name || 'غير محدد';
  const getMaterialName = (id) => materials.find(m => m.id === id)?.name || 'غير محدد';

  const priorityColors = {
    low: { background: '#d1fae5', color: '#065f46' },
    normal: { background: '#dbeafe', color: '#1e40af' },
    high: { background: '#fee2e2', color: '#dc2626' }
  };

  const priorityLabels = { low: 'منخفضة', normal: 'عادية', high: 'عالية' };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <Button onClick={() => setShowModal(true)}>📝 طلب مواد جديد</Button>
      </div>

      <Card darkMode={darkMode}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                <th style={{ textAlign: 'right', padding: '12px' }}>التاريخ</th>
                <th style={{ textAlign: 'right', padding: '12px' }}>المشروع</th>
                <th style={{ textAlign: 'right', padding: '12px' }}>المادة</th>
                <th style={{ textAlign: 'right', padding: '12px' }}>الكمية</th>
                <th style={{ textAlign: 'right', padding: '12px' }}>الأولوية</th>
                <th style={{ textAlign: 'right', padding: '12px' }}>الحالة</th>
                <th style={{ textAlign: 'right', padding: '12px' }}></th>
              </tr>
            </thead>
            <tbody>
              {requests.map(request => (
                <tr key={request.id} style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                  <td style={{ padding: '12px' }}>{request.date}</td>
                  <td style={{ padding: '12px' }}>{getProjectName(request.projectId)}</td>
                  <td style={{ padding: '12px' }}>{getMaterialName(request.materialId)}</td>
                  <td style={{ padding: '12px' }}>{request.quantity}</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      ...priorityColors[request.priority]
                    }}>
                      {priorityLabels[request.priority]}
                    </span>
                  </td>
                  <td style={{ padding: '12px' }}>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      background: request.status === 'pending' ? '#fef3c7' : request.status === 'approved' ? '#d1fae5' : '#fee2e2',
                      color: request.status === 'pending' ? '#92400e' : request.status === 'approved' ? '#065f46' : '#dc2626'
                    }}>
                      {request.status === 'pending' ? '⏳ قيد المراجعة' : request.status === 'approved' ? '✅ تم الموافقة' : '❌ مرفوض'}
                    </span>
                  </td>
                  <td style={{ padding: '12px' }}>
                    {request.status === 'pending' && (
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <Button size="sm" onClick={() => onApproveRequest(request.id)}>موافقة</Button>
                        <Button variant="danger" size="sm" onClick={() => onRejectRequest(request.id)}>رفض</Button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {requests.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
              لا توجد طلبات مواد. ابدأ بإضافة طلب جديد!
            </div>
          )}
        </div>
      </Card>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="📝 طلب مواد جديد" darkMode={darkMode}>
        <Select 
          label="المشروع"
          options={projects.map(p => ({ value: p.id, label: p.name }))}
          value={newRequest.projectId}
          onChange={(e) => setNewRequest({...newRequest, projectId: e.target.value})}
          placeholder="اختر المشروع"
          darkMode={darkMode}
        />
        <Select 
          label="المادة"
          options={materials.map(m => ({ value: m.id, label: m.name }))}
          value={newRequest.materialId}
          onChange={(e) => setNewRequest({...newRequest, materialId: e.target.value})}
          placeholder="اختر المادة"
          darkMode={darkMode}
        />
        <Input type="number" label="الكمية" value={newRequest.quantity} onChange={(e) => setNewRequest({...newRequest, quantity: e.target.value})} darkMode={darkMode} />
        <Select 
          label="الأولوية"
          options={[
            { value: 'low', label: '🟢 منخفضة' },
            { value: 'normal', label: '🟡 عادية' },
            { value: 'high', label: '🔴 عالية' }
          ]}
          value={newRequest.priority}
          onChange={(e) => setNewRequest({...newRequest, priority: e.target.value})}
          darkMode={darkMode}
        />
        <Input label="ملاحظات" value={newRequest.notes} onChange={(e) => setNewRequest({...newRequest, notes: e.target.value})} darkMode={darkMode} />
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <Button onClick={handleAddRequest}>إرسال الطلب</Button>
          <Button variant="secondary" onClick={() => setShowModal(false)}>إلغاء</Button>
        </div>
      </Modal>
    </div>
  );
}
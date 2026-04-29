// frontend/components/construction/ExpensesList.js
import { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';
import { Select } from '../common/Select';

export function ExpensesList({ 
  materialExpenses, 
  laborExpenses, 
  equipmentExpenses,
  materials, 
  workers, 
  equipment,
  projects,
  onAddExpense,
  darkMode 
}) {
  const [showModal, setShowModal] = useState(false);
  const [expenseType, setExpenseType] = useState('material');
  const [selectedProjectId, setSelectedProjectId] = useState('');
  const [selectedMaterialId, setSelectedMaterialId] = useState('');
  const [selectedWorkerId, setSelectedWorkerId] = useState('');
  const [selectedEquipmentId, setSelectedEquipmentId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [days, setDays] = useState('');
  const [hours, setHours] = useState('');

  const getProjectName = (projectId) => {
    const project = projects.find(p => p.id === projectId);
    return project ? project.name : 'غير محدد';
  };

  const getMaterialName = (materialId) => {
    const material = materials.find(m => m.id === materialId);
    return material ? material.name : 'غير محدد';
  };

  const getWorkerName = (workerId) => {
    const worker = workers.find(w => w.id === workerId);
    return worker ? worker.name : 'غير محدد';
  };

  const getEquipmentName = (equipmentId) => {
    const equip = equipment.find(e => e.id === equipmentId);
    return equip ? equip.name : 'غير محدد';
  };

  const handleAddExpense = () => {
    if (!selectedProjectId) {
      alert('الرجاء اختيار المشروع');
      return;
    }

    if (expenseType === 'material') {
      if (!selectedMaterialId || !quantity) {
        alert('الرجاء اختيار المادة وإدخال الكمية');
        return;
      }
      onAddExpense({ type: 'material', projectId: parseInt(selectedProjectId), materialId: parseInt(selectedMaterialId), quantity: parseFloat(quantity) });
    } 
    else if (expenseType === 'labor') {
      if (!selectedWorkerId || !days) {
        alert('الرجاء اختيار العامل وإدخال عدد الأيام');
        return;
      }
      onAddExpense({ type: 'labor', projectId: parseInt(selectedProjectId), workerId: parseInt(selectedWorkerId), days: parseFloat(days) });
    }
    else if (expenseType === 'equipment') {
      if (!selectedEquipmentId || !hours) {
        alert('الرجاء اختيار المعدة وإدخال عدد الساعات');
        return;
      }
      onAddExpense({ type: 'equipment', projectId: parseInt(selectedProjectId), equipmentId: parseInt(selectedEquipmentId), hours: parseFloat(hours) });
    }

    setShowModal(false);
    setSelectedProjectId('');
    setSelectedMaterialId('');
    setSelectedWorkerId('');
    setSelectedEquipmentId('');
    setQuantity('');
    setDays('');
    setHours('');
  };

  const calculateTotal = () => {
    const materialTotal = materialExpenses.reduce((sum, e) => sum + e.total, 0);
    const laborTotal = laborExpenses.reduce((sum, e) => sum + e.total, 0);
    const equipmentTotal = equipmentExpenses.reduce((sum, e) => sum + e.total, 0);
    return materialTotal + laborTotal + equipmentTotal;
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <Button onClick={() => setShowModal(true)}>💰 إضافة مصروف جديد</Button>
      </div>

      {/* Material Expenses */}
      <Card title="🧱 مصروفات المواد" darkMode={darkMode} style={{ marginBottom: '24px' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                <th style={{ textAlign: 'right', padding: '10px' }}>التاريخ</th>
                <th style={{ textAlign: 'right', padding: '10px' }}>المشروع</th>
                <th style={{ textAlign: 'right', padding: '10px' }}>المادة</th>
                <th style={{ textAlign: 'right', padding: '10px' }}>الكمية</th>
                <th style={{ textAlign: 'right', padding: '10px' }}>الإجمالي</th>
              </tr>
            </thead>
            <tbody>
              {materialExpenses.map(expense => (
                <tr key={expense.id} style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                  <td style={{ padding: '10px' }}>{expense.date}</td>
                  <td style={{ padding: '10px' }}>{getProjectName(expense.projectId)}</td>
                  <td style={{ padding: '10px' }}>{expense.materialName}</td>
                  <td style={{ padding: '10px' }}>{expense.quantity}</td>
                  <td style={{ padding: '10px', fontWeight: 'bold', color: '#ef4444' }}>{expense.total.toLocaleString()} ج.م</td>
                </tr>
              ))}
              {materialExpenses.length === 0 && (
                <tr><td colSpan="5" style={{ textAlign: 'center', padding: '20px', color: '#666' }}>لا توجد مصروفات مواد</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Labor Expenses */}
      <Card title="👷 مصروفات العمالة" darkMode={darkMode} style={{ marginBottom: '24px' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                <th style={{ textAlign: 'right', padding: '10px' }}>التاريخ</th>
                <th style={{ textAlign: 'right', padding: '10px' }}>المشروع</th>
                <th style={{ textAlign: 'right', padding: '10px' }}>العامل</th>
                <th style={{ textAlign: 'right', padding: '10px' }}>الأيام</th>
                <th style={{ textAlign: 'right', padding: '10px' }}>الإجمالي</th>
              </tr>
            </thead>
            <tbody>
              {laborExpenses.map(expense => (
                <tr key={expense.id} style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                  <td style={{ padding: '10px' }}>{expense.date}</td>
                  <td style={{ padding: '10px' }}>{getProjectName(expense.projectId)}</td>
                  <td style={{ padding: '10px' }}>{expense.workerName}</td>
                  <td style={{ padding: '10px' }}>{expense.days}</td>
                  <td style={{ padding: '10px', fontWeight: 'bold', color: '#ef4444' }}>{expense.total.toLocaleString()} ج.م</td>
                </tr>
              ))}
              {laborExpenses.length === 0 && (
                <tr><td colSpan="5" style={{ textAlign: 'center', padding: '20px', color: '#666' }}>لا توجد مصروفات عمالة</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Equipment Expenses */}
      <Card title="🚜 مصروفات المعدات" darkMode={darkMode}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                <th style={{ textAlign: 'right', padding: '10px' }}>التاريخ</th>
                <th style={{ textAlign: 'right', padding: '10px' }}>المشروع</th>
                <th style={{ textAlign: 'right', padding: '10px' }}>المعدة</th>
                <th style={{ textAlign: 'right', padding: '10px' }}>الساعات</th>
                <th style={{ textAlign: 'right', padding: '10px' }}>الإجمالي</th>
              </tr>
            </thead>
            <tbody>
              {equipmentExpenses.map(expense => (
                <tr key={expense.id} style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                  <td style={{ padding: '10px' }}>{expense.date}</td>
                  <td style={{ padding: '10px' }}>{getProjectName(expense.projectId)}</td>
                  <td style={{ padding: '10px' }}>{expense.equipmentName}</td>
                  <td style={{ padding: '10px' }}>{expense.hours}</td>
                  <td style={{ padding: '10px', fontWeight: 'bold', color: '#ef4444' }}>{expense.total.toLocaleString()} ج.م</td>
                </tr>
              ))}
              {equipmentExpenses.length === 0 && (
                <tr><td colSpan="5" style={{ textAlign: 'center', padding: '20px', color: '#666' }}>لا توجد مصروفات معدات</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Total */}
      <Card title="💰 إجمالي المصروفات" darkMode={darkMode} style={{ marginTop: '24px', background: '#d1fae5' }}>
        <div style={{ textAlign: 'center', fontSize: '24px', fontWeight: 'bold', color: '#065f46' }}>
          {calculateTotal().toLocaleString()} ج.م
        </div>
      </Card>

      {/* Add Expense Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="💰 إضافة مصروف جديد" darkMode={darkMode} maxWidth="500px">
        <Select 
          label="نوع المصروف"
          options={[
            { value: 'material', label: '🧱 مواد' },
            { value: 'labor', label: '👷 عمالة' },
            { value: 'equipment', label: '🚜 معدات' }
          ]}
          value={expenseType}
          onChange={(e) => setExpenseType(e.target.value)}
          darkMode={darkMode}
        />

        <Select 
          label="المشروع"
          options={projects.map(p => ({ value: p.id, label: p.name }))}
          value={selectedProjectId}
          onChange={(e) => setSelectedProjectId(e.target.value)}
          placeholder="اختر المشروع"
          darkMode={darkMode}
        />

        {expenseType === 'material' && (
          <>
            <Select 
              label="المادة"
              options={materials.map(m => ({ value: m.id, label: `${m.name} - المتوفر: ${m.currentStock?.main || 0} ${m.unit}` }))}
              value={selectedMaterialId}
              onChange={(e) => setSelectedMaterialId(e.target.value)}
              placeholder="اختر المادة"
              darkMode={darkMode}
            />
            <Input type="number" label="الكمية" value={quantity} onChange={(e) => setQuantity(e.target.value)} darkMode={darkMode} />
          </>
        )}

        {expenseType === 'labor' && (
          <>
            <Select 
              label="العامل"
              options={workers.map(w => ({ value: w.id, label: `${w.name} - ${w.role}` }))}
              value={selectedWorkerId}
              onChange={(e) => setSelectedWorkerId(e.target.value)}
              placeholder="اختر العامل"
              darkMode={darkMode}
            />
            <Input type="number" label="عدد الأيام" value={days} onChange={(e) => setDays(e.target.value)} darkMode={darkMode} />
          </>
        )}

        {expenseType === 'equipment' && (
          <>
            <Select 
              label="المعدة"
              options={equipment.map(e => ({ value: e.id, label: e.name }))}
              value={selectedEquipmentId}
              onChange={(e) => setSelectedEquipmentId(e.target.value)}
              placeholder="اختر المعدة"
              darkMode={darkMode}
            />
            <Input type="number" label="عدد الساعات" value={hours} onChange={(e) => setHours(e.target.value)} darkMode={darkMode} />
          </>
        )}

        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <Button onClick={handleAddExpense}>إضافة المصروف</Button>
          <Button variant="secondary" onClick={() => setShowModal(false)}>إلغاء</Button>
        </div>
      </Modal>
    </div>
  );
}
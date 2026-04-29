// frontend/components/construction/ProjectsList.js
import { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';

export function ProjectsList({ projects, onAddProject, onDeleteProject, onAddExpense, darkMode }) {
  const [showModal, setShowModal] = useState(false);
  const [newProject, setNewProject] = useState({ name: '', budget: '', location: '', manager: '' });

  const handleAddProject = () => {
    if (!newProject.name || !newProject.budget) {
      alert('الرجاء إدخال اسم المشروع والميزانية');
      return;
    }
    onAddProject(newProject);
    setShowModal(false);
    setNewProject({ name: '', budget: '', location: '', manager: '' });
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <Button onClick={() => setShowModal(true)}>➕ إضافة مشروع جديد</Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
        {projects.map(project => (
          <Card key={project.id} darkMode={darkMode}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontWeight: 'bold', fontSize: '18px' }}>{project.name}</span>
              <Button variant="danger" size="sm" onClick={() => onDeleteProject(project.id)}>🗑️</Button>
            </div>
            
            <div style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span>نسبة الإنجاز</span>
                <span>{project.progress}%</span>
              </div>
              <div style={{ height: '8px', background: '#e2e8f0', borderRadius: '10px', overflow: 'hidden' }}>
                <div style={{ width: `${project.progress}%`, height: '100%', background: 'linear-gradient(90deg, #667eea, #764ba2)', borderRadius: '10px' }}></div>
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '12px', fontSize: '14px' }}>
              <div><span style={{ color: '#666' }}>الميزانية:</span> <strong>{(project.budget / 1000000).toFixed(1)}M</strong></div>
              <div><span style={{ color: '#666' }}>المصروف:</span> <strong>{(project.spent / 1000000).toFixed(1)}M</strong></div>
              <div><span style={{ color: '#666' }}>الموقع:</span> <strong>{project.location}</strong></div>
              <div><span style={{ color: '#666' }}>المدير:</span> <strong>{project.manager}</strong></div>
            </div>
            
            <Button variant="warning" size="sm" onClick={() => onAddExpense(project.id)} style={{ width: '100%' }}>💰 إضافة مصروف</Button>
          </Card>
        ))}
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="🏗️ إضافة مشروع جديد" darkMode={darkMode}>
        <Input label="اسم المشروع" value={newProject.name} onChange={(e) => setNewProject({...newProject, name: e.target.value})} darkMode={darkMode} />
        <Input label="الموقع" value={newProject.location} onChange={(e) => setNewProject({...newProject, location: e.target.value})} darkMode={darkMode} />
        <Input type="number" label="الميزانية" value={newProject.budget} onChange={(e) => setNewProject({...newProject, budget: e.target.value})} darkMode={darkMode} />
        <Input label="المدير" value={newProject.manager} onChange={(e) => setNewProject({...newProject, manager: e.target.value})} darkMode={darkMode} />
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <Button onClick={handleAddProject}>إضافة</Button>
          <Button variant="secondary" onClick={() => setShowModal(false)}>إلغاء</Button>
        </div>
      </Modal>
    </div>
  );
}
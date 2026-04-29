// frontend/components/manufacturing/ProductsList.js
import { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';
import { Select } from '../common/Select';

export function ProductsList({ products, materials, onAddProduct, onAddBOMItem, onDeleteBOMItem, onAddLabor, onDeleteLabor, onUpdateProduct, darkMode }) {
  const [showProductModal, setShowProductModal] = useState(false);
  const [showBOMModal, setShowBOMModal] = useState(false);
  const [showLaborModal, setShowLaborModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeTab, setActiveTab] = useState('bom');
  const [newProduct, setNewProduct] = useState({ name: '', price: '' });
  const [newBOMItem, setNewBOMItem] = useState({ materialId: '', quantity: '' });
  const [newLaborItem, setNewLaborItem] = useState({ workerType: '', hoursPerUnit: '', hourlyRate: '', notes: '' });

  const handleAddProduct = () => {
    if (!newProduct.name) { alert('الرجاء إدخال اسم المنتج'); return; }
    onAddProduct(newProduct);
    setShowProductModal(false);
    setNewProduct({ name: '', price: '' });
  };

  const handleAddBOMItem = () => {
    if (!selectedProduct || !newBOMItem.materialId || !newBOMItem.quantity) {
      alert('الرجاء اختيار المادة وإدخال الكمية');
      return;
    }
    onAddBOMItem(selectedProduct.id, newBOMItem);
    setNewBOMItem({ materialId: '', quantity: '' });
    setShowBOMModal(false);
    const updated = products.find(p => p.id === selectedProduct.id);
    setSelectedProduct(updated);
  };

  const handleAddLaborItem = () => {
    if (!selectedProduct || !newLaborItem.workerType || !newLaborItem.hoursPerUnit || !newLaborItem.hourlyRate) {
      alert('الرجاء إدخال جميع بيانات العمالة');
      return;
    }
    onAddLabor(selectedProduct.id, newLaborItem);
    setNewLaborItem({ workerType: '', hoursPerUnit: '', hourlyRate: '', notes: '' });
    setShowLaborModal(false);
    const updated = products.find(p => p.id === selectedProduct.id);
    setSelectedProduct(updated);
  };

  const getMaterialName = (id) => materials.find(m => m.id === id)?.name || 'غير محدد';
  const getMaterialUnit = (id) => materials.find(m => m.id === id)?.unit || '';
  const getMaterialCost = (id) => materials.find(m => m.id === id)?.cost || 0;

  const calculateMaterialCost = (product) => {
    if (!product.bom || product.bom.length === 0) return 0;
    return product.bom.reduce((total, item) => total + (getMaterialCost(item.materialId) * item.quantity), 0);
  };

  const calculateLaborCost = (product) => {
    if (!product.labor || product.labor.length === 0) return 0;
    return product.labor.reduce((total, item) => total + (item.hoursPerUnit * item.hourlyRate), 0);
  };

  const calculateTotalCost = (product) => calculateMaterialCost(product) + calculateLaborCost(product);
  const calculateProfit = (product) => (product.price || 0) - calculateTotalCost(product);
  const calculateProfitMargin = (product) => product.price > 0 ? (calculateProfit(product) / product.price * 100).toFixed(1) : 0;

  const viewDetails = (product) => {
    setSelectedProduct(product);
    setShowViewModal(true);
  };

  const workerTypeOptions = [
    { value: 'حداد', label: '🔨 حداد' },
    { value: 'نجار', label: '🪚 نجار' },
    { value: 'كهربائي', label: '⚡ كهربائي' },
    { value: 'سباك', label: '🚰 سباك' },
    { value: 'دهان', label: '🎨 دهان' },
    { value: 'عامل تشغيل', label: '🏭 عامل تشغيل' },
    { value: 'فني', label: '🔧 فني' },
    { value: 'مشغل ماكينة', label: '⚙️ مشغل ماكينة' }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <Button onClick={() => setShowProductModal(true)}>📦 إضافة منتج جديد</Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
        {products.map(product => {
          const materialCost = calculateMaterialCost(product);
          const laborCost = calculateLaborCost(product);
          const totalCost = materialCost + laborCost;
          const profit = calculateProfit(product);
          const profitMargin = calculateProfitMargin(product);

          return (
            <Card key={product.id} darkMode={darkMode}>
              <div style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 'bold', fontSize: '18px' }}>{product.name}</span>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <Button variant="secondary" size="sm" onClick={() => viewDetails(product)}>📋 تفاصيل</Button>
                    <Button variant="secondary" size="sm" onClick={() => { setSelectedProduct(product); setActiveTab('bom'); setShowBOMModal(true); }}>🧱 BOM</Button>
                    <Button variant="secondary" size="sm" onClick={() => { setSelectedProduct(product); setActiveTab('labor'); setShowLaborModal(true); }}>👷 عمالة</Button>
                  </div>
                </div>
                
                <div style={{ fontSize: '14px', marginTop: '12px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    <div><span style={{ color: '#666' }}>سعر البيع:</span><div style={{ fontWeight: 'bold', color: '#10b981' }}>{product.price?.toLocaleString()} ج.م</div></div>
                    <div><span style={{ color: '#666' }}>تكلفة المواد:</span><div style={{ fontWeight: 'bold' }}>{materialCost.toLocaleString()} ج.م</div></div>
                    <div><span style={{ color: '#666' }}>تكلفة العمالة:</span><div style={{ fontWeight: 'bold' }}>{laborCost.toLocaleString()} ج.م</div></div>
                    <div><span style={{ color: '#666' }}>إجمالي التكلفة:</span><div style={{ fontWeight: 'bold' }}>{totalCost.toLocaleString()} ج.م</div></div>
                    <div><span style={{ color: '#666' }}>صافي الربح:</span><div style={{ fontWeight: 'bold', color: profit >= 0 ? '#10b981' : '#ef4444' }}>{profit.toLocaleString()} ج.م</div></div>
                    <div><span style={{ color: '#666' }}>هامش الربح:</span><div style={{ fontWeight: 'bold', color: '#f59e0b' }}>{profitMargin}%</div></div>
                  </div>
                </div>

                <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                  <div style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '8px' }}>📋 المكونات ({product.bom?.length || 0} مواد, {product.labor?.length || 0} عمالة):</div>
                  {product.bom && product.bom.length > 0 && (
                    <div style={{ fontSize: '12px', marginBottom: '4px' }}>
                      {product.bom.slice(0, 2).map((item, idx) => (
                        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span>🧱 {getMaterialName(item.materialId)}</span>
                          <span>{item.quantity} {getMaterialUnit(item.materialId)}</span>
                        </div>
                      ))}
                      {product.bom.length > 2 && <div style={{ color: '#666' }}>+ {product.bom.length - 2} مواد أخرى</div>}
                    </div>
                  )}
                  {product.labor && product.labor.length > 0 && (
                    <div style={{ fontSize: '12px', marginTop: '4px' }}>
                      {product.labor.slice(0, 2).map((item, idx) => (
                        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span>👷 {item.workerType}</span>
                          <span>{item.hoursPerUnit} ساعة</span>
                        </div>
                      ))}
                      {product.labor.length > 2 && <div style={{ color: '#666' }}>+ {product.labor.length - 2} عمالة أخرى</div>}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Add Product Modal */}
      <Modal isOpen={showProductModal} onClose={() => setShowProductModal(false)} title="📦 إضافة منتج جديد" darkMode={darkMode}>
        <Input label="اسم المنتج" value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} darkMode={darkMode} required />
        <Input type="number" label="سعر البيع" value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} darkMode={darkMode} />
        <div style={{ marginTop: '16px', padding: '12px', background: '#f1f5f9', borderRadius: '12px', fontSize: '12px', color: '#666' }}>
          💡 يمكنك إضافة المكونات (مواد وعمالة) بعد إنشاء المنتج
        </div>
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <Button onClick={handleAddProduct}>إضافة</Button>
          <Button variant="secondary" onClick={() => setShowProductModal(false)}>إلغاء</Button>
        </div>
      </Modal>

      {/* View Product Details Modal */}
      <Modal isOpen={showViewModal} onClose={() => { setShowViewModal(false); setSelectedProduct(null); }} title={`📋 تفاصيل المنتج: ${selectedProduct?.name}`} darkMode={darkMode} maxWidth="700px">
        {selectedProduct && (
          <div>
            <div style={{ marginBottom: '16px', padding: '12px', background: '#f1f5f9', borderRadius: '12px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div><span style={{ color: '#666' }}>سعر البيع:</span><div style={{ fontWeight: 'bold', fontSize: '18px', color: '#10b981' }}>{selectedProduct.price?.toLocaleString()} ج.م</div></div>
                <div><span style={{ color: '#666' }}>تكلفة المواد:</span><div style={{ fontWeight: 'bold', fontSize: '18px' }}>{calculateMaterialCost(selectedProduct).toLocaleString()} ج.م</div></div>
                <div><span style={{ color: '#666' }}>تكلفة العمالة:</span><div style={{ fontWeight: 'bold', fontSize: '18px' }}>{calculateLaborCost(selectedProduct).toLocaleString()} ج.م</div></div>
                <div><span style={{ color: '#666' }}>إجمالي التكلفة:</span><div style={{ fontWeight: 'bold', fontSize: '18px' }}>{calculateTotalCost(selectedProduct).toLocaleString()} ج.م</div></div>
                <div><span style={{ color: '#666' }}>صافي الربح:</span><div style={{ fontWeight: 'bold', fontSize: '18px', color: calculateProfit(selectedProduct) >= 0 ? '#10b981' : '#ef4444' }}>{calculateProfit(selectedProduct).toLocaleString()} ج.م</div></div>
                <div><span style={{ color: '#666' }}>هامش الربح:</span><div style={{ fontWeight: 'bold', fontSize: '18px', color: '#f59e0b' }}>{calculateProfitMargin(selectedProduct)}%</div></div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
              <button onClick={() => setActiveTab('bom')} style={{ padding: '8px 16px', border: 'none', background: 'none', fontWeight: activeTab === 'bom' ? 'bold' : 'normal', borderBottom: activeTab === 'bom' ? '2px solid #667eea' : 'none', cursor: 'pointer' }}>🧱 المواد (BOM)</button>
              <button onClick={() => setActiveTab('labor')} style={{ padding: '8px 16px', border: 'none', background: 'none', fontWeight: activeTab === 'labor' ? 'bold' : 'normal', borderBottom: activeTab === 'labor' ? '2px solid #667eea' : 'none', cursor: 'pointer' }}>👷 العمالة المطلوبة</button>
            </div>

            {activeTab === 'bom' && (
              <div>
                <div style={{ marginBottom: '12px', display: 'flex', justifyContent: 'flex-end' }}>
                  <Button size="sm" onClick={() => { setShowBOMModal(true); setActiveTab('bom'); }}>➕ إضافة مادة</Button>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                        <th style={{ padding: '10px', textAlign: 'right' }}>المادة</th>
                        <th style={{ padding: '10px', textAlign: 'right' }}>الوحدة</th>
                        <th style={{ padding: '10px', textAlign: 'right' }}>الكمية</th>
                        <th style={{ padding: '10px', textAlign: 'right' }}>سعر الوحدة</th>
                        <th style={{ padding: '10px', textAlign: 'right' }}>الإجمالي</th>
                        <th style={{ padding: '10px', textAlign: 'right' }}></th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedProduct.bom?.map((item, idx) => {
                        const material = materials.find(m => m.id === item.materialId);
                        const total = (material?.cost || 0) * item.quantity;
                        return (
                          <tr key={idx} style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                            <td style={{ padding: '10px' }}>{material?.name || 'غير محدد'}</td>
                            <td style={{ padding: '10px' }}>{material?.unit || '-'}</td>
                            <td style={{ padding: '10px' }}>{item.quantity}</td>
                            <td style={{ padding: '10px' }}>{material?.cost?.toLocaleString()} ج.م</td>
                            <td style={{ padding: '10px', color: '#10b981' }}>{total.toLocaleString()} ج.م</td>
                            <td style={{ padding: '10px' }}>
                              <Button variant="danger" size="sm" onClick={() => onDeleteBOMItem(selectedProduct.id, item.materialId)}>🗑️</Button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                    <tfoot>
                      <tr>
                        <td colSpan="4" style={{ padding: '10px', fontWeight: 'bold' }}>الإجمالي:</td>
                        <td style={{ padding: '10px', fontWeight: 'bold', color: '#10b981' }}>{calculateMaterialCost(selectedProduct).toLocaleString()} ج.م</td>
                        <td></td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
                {(!selectedProduct.bom || selectedProduct.bom.length === 0) && <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>لا توجد مواد مضافة</div>}
              </div>
            )}

            {activeTab === 'labor' && (
              <div>
                <div style={{ marginBottom: '12px', display: 'flex', justifyContent: 'flex-end' }}>
                  <Button size="sm" onClick={() => { setShowLaborModal(true); setActiveTab('labor'); }}>➕ إضافة عمالة</Button>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                        <th style={{ padding: '10px', textAlign: 'right' }}>نوع العامل</th>
                        <th style={{ padding: '10px', textAlign: 'right' }}>ساعات/وحدة</th>
                        <th style={{ padding: '10px', textAlign: 'right' }}>سعر الساعة</th>
                        <th style={{ padding: '10px', textAlign: 'right' }}>تكلفة الوحدة</th>
                        <th style={{ padding: '10px', textAlign: 'right' }}>ملاحظات</th>
                        <th style={{ padding: '10px', textAlign: 'right' }}></th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedProduct.labor?.map((item, idx) => (
                        <tr key={idx} style={{ borderBottom: `1px solid ${darkMode ? '#2d2d4a' : '#e2e8f0'}` }}>
                          <td style={{ padding: '10px' }}>👷 {item.workerType}</td>
                          <td style={{ padding: '10px' }}>{item.hoursPerUnit} ساعة</td>
                          <td style={{ padding: '10px' }}>{item.hourlyRate?.toLocaleString()} ج.م</td>
                          <td style={{ padding: '10px', color: '#10b981' }}>{(item.hoursPerUnit * item.hourlyRate).toLocaleString()} ج.م</td>
                          <td style={{ padding: '10px' }}>{item.notes || '-'}</td>
                          <td style={{ padding: '10px' }}>
                            <Button variant="danger" size="sm" onClick={() => onDeleteLabor(selectedProduct.id, idx)}>🗑️</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr>
                        <td colSpan="3" style={{ padding: '10px', fontWeight: 'bold' }}>الإجمالي:</td>
                        <td style={{ padding: '10px', fontWeight: 'bold', color: '#10b981' }}>{calculateLaborCost(selectedProduct).toLocaleString()} ج.م</td>
                        <td></td>
                        <td></td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
                {(!selectedProduct.labor || selectedProduct.labor.length === 0) && <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>لا توجد عمالة مضافة</div>}
              </div>
            )}

            <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
              <Button variant="secondary" onClick={() => { setShowViewModal(false); setSelectedProduct(null); }}>إغلاق</Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add BOM Item Modal */}
      <Modal isOpen={showBOMModal} onClose={() => setShowBOMModal(false)} title={`🧱 إضافة مادة لـ ${selectedProduct?.name}`} darkMode={darkMode}>
        <Select 
          label="المادة الخام"
          options={materials.map(m => ({ value: m.id, label: `${m.name} - ${m.cost} ج.م/${m.unit} - المتوفر: ${m.stock}` }))}
          value={newBOMItem.materialId}
          onChange={(e) => setNewBOMItem({...newBOMItem, materialId: e.target.value})}
          placeholder="اختر المادة"
          darkMode={darkMode}
        />
        <Input type="number" label="الكمية المطلوبة" value={newBOMItem.quantity} onChange={(e) => setNewBOMItem({...newBOMItem, quantity: e.target.value})} darkMode={darkMode} />
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <Button onClick={handleAddBOMItem}>إضافة المادة</Button>
          <Button variant="secondary" onClick={() => setShowBOMModal(false)}>إلغاء</Button>
        </div>
      </Modal>

      {/* Add Labor Item Modal */}
      <Modal isOpen={showLaborModal} onClose={() => setShowLaborModal(false)} title={`👷 إضافة عمالة لـ ${selectedProduct?.name}`} darkMode={darkMode}>
        <Select 
          label="نوع العامل"
          options={workerTypeOptions}
          value={newLaborItem.workerType}
          onChange={(e) => setNewLaborItem({...newLaborItem, workerType: e.target.value})}
          placeholder="اختر نوع العامل"
          darkMode={darkMode}
        />
        <Input type="number" label="عدد ساعات العمل لكل وحدة" value={newLaborItem.hoursPerUnit} onChange={(e) => setNewLaborItem({...newLaborItem, hoursPerUnit: e.target.value})} darkMode={darkMode} />
        <Input type="number" label="سعر الساعة" value={newLaborItem.hourlyRate} onChange={(e) => setNewLaborItem({...newLaborItem, hourlyRate: e.target.value})} darkMode={darkMode} />
        <Input label="ملاحظات" value={newLaborItem.notes} onChange={(e) => setNewLaborItem({...newLaborItem, notes: e.target.value})} darkMode={darkMode} />
        {newLaborItem.hoursPerUnit && newLaborItem.hourlyRate && (
          <div style={{ marginTop: '12px', padding: '12px', background: '#d1fae5', borderRadius: '12px' }}>
            <div style={{ fontSize: '14px', fontWeight: 'bold' }}>تكلفة العمالة لكل وحدة:</div>
            <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#10b981' }}>
              {(parseFloat(newLaborItem.hoursPerUnit) * parseFloat(newLaborItem.hourlyRate)).toLocaleString()} ج.م
            </div>
          </div>
        )}
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <Button onClick={handleAddLaborItem}>إضافة العمالة</Button>
          <Button variant="secondary" onClick={() => setShowLaborModal(false)}>إلغاء</Button>
        </div>
      </Modal>
    </div>
  );
}

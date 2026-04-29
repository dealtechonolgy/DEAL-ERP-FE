'use client'

import { useState } from 'react'

export default function ManufacturingPage() {
  const [darkMode, setDarkMode] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard')
  
  const [showMaterialModal, setShowMaterialModal] = useState(false)
  const [showSupplierModal, setShowSupplierModal] = useState(false)
  const [showPurchaseModal, setShowPurchaseModal] = useState(false)
  const [showProductModal, setShowProductModal] = useState(false)
  const [showBomModal, setShowBomModal] = useState(false)
  const [showWorkOrderModal, setShowWorkOrderModal] = useState(false)
  const [showStepModal, setShowStepModal] = useState(false)
  const [selectedProductId, setSelectedProductId] = useState(null)
  
  const [newMaterial, setNewMaterial] = useState({ name: '', unit: 'كجم', cost: '' })
  const [newSupplier, setNewSupplier] = useState({ name: '', phone: '' })
  const [newPurchase, setNewPurchase] = useState({ materialId: '', supplierId: '', quantity: '', price: '' })
  const [newProduct, setNewProduct] = useState({ name: '', price: '' })
  const [newBomItem, setNewBomItem] = useState({ materialId: '', quantity: '' })
  const [newWorkOrder, setNewWorkOrder] = useState({ productId: '', quantity: '' })
  const [newStep, setNewStep] = useState({ name: '', hourlyRate: '', hours: '' })

  const [materials, setMaterials] = useState([
    { id: 1, name: 'بلاستيك', unit: 'كجم', stock: 1000, cost: 25 },
    { id: 2, name: 'صلب', unit: 'كجم', stock: 500, cost: 45 }
  ])

  const [suppliers, setSuppliers] = useState([
    { id: 1, name: 'شركة البلاستيك', phone: '0123456789' },
    { id: 2, name: 'مصنع الصلب', phone: '0112233445' }
  ])

  const [purchaseOrders, setPurchaseOrders] = useState([])
  const [products, setProducts] = useState([{ id: 1, name: 'منتج نهائي', price: 250, bom: [] }])
  const [productionSteps, setProductionSteps] = useState([{ id: 1, name: 'تشكيل', hourlyRate: 50, hours: 0.5 }])
  const [workOrders, setWorkOrders] = useState([])

  const addMaterial = () => {
    if (!newMaterial.name || !newMaterial.cost) { alert('أدخل بيانات المادة'); return }
    const newId = materials.length + 1
    setMaterials([...materials, { id: newId, name: newMaterial.name, unit: newMaterial.unit, stock: 0, cost: parseFloat(newMaterial.cost) }])
    setShowMaterialModal(false)
    setNewMaterial({ name: '', unit: 'كجم', cost: '' })
  }

  const addSupplier = () => {
    if (!newSupplier.name) { alert('أدخل اسم المورد'); return }
    const newId = suppliers.length + 1
    setSuppliers([...suppliers, { id: newId, name: newSupplier.name, phone: newSupplier.phone }])
    setShowSupplierModal(false)
    setNewSupplier({ name: '', phone: '' })
  }

  const addPurchaseOrder = () => {
    if (!newPurchase.materialId || !newPurchase.quantity) { alert('أدخل البيانات كاملة'); return }
    const newId = purchaseOrders.length + 1
    setPurchaseOrders([...purchaseOrders, {
      id: newId, materialId: parseInt(newPurchase.materialId), supplierId: parseInt(newPurchase.supplierId),
      quantity: parseFloat(newPurchase.quantity), price: parseFloat(newPurchase.price) || 0,
      date: new Date().toISOString().split('T')[0], status: 'pending'
    }])
    setShowPurchaseModal(false)
    setNewPurchase({ materialId: '', supplierId: '', quantity: '', price: '' })
  }

  const receiveOrder = (orderId) => {
    const order = purchaseOrders.find(o => o.id === orderId)
    if (order && order.status === 'pending') {
      const updatedMaterials = materials.map(m => {
        if (m.id === order.materialId) {
          const newStock = m.stock + order.quantity
          const newCost = (m.cost * m.stock + order.price * order.quantity) / newStock
          return { ...m, stock: newStock, cost: newCost }
        }
        return m
      })
      setMaterials(updatedMaterials)
      setPurchaseOrders(purchaseOrders.map(o => o.id === orderId ? { ...o, status: 'delivered' } : o))
      alert('تم استلام المواد')
    }
  }

  const addProduct = () => {
    if (!newProduct.name || !newProduct.price) { alert('أدخل اسم المنتج وسعر البيع'); return }
    const newId = products.length + 1
    setProducts([...products, { id: newId, name: newProduct.name, price: parseFloat(newProduct.price), bom: [] }])
    setShowProductModal(false)
    setNewProduct({ name: '', price: '' })
  }

  const addBomItem = () => {
    if (!selectedProductId || !newBomItem.materialId || !newBomItem.quantity) { alert('اختر المنتج والمادة والكمية'); return }
    const updatedProducts = products.map(p => {
      if (p.id === selectedProductId) {
        return { ...p, bom: [...p.bom, { materialId: parseInt(newBomItem.materialId), quantity: parseFloat(newBomItem.quantity) }] }
      }
      return p
    })
    setProducts(updatedProducts)
    setShowBomModal(false)
    setNewBomItem({ materialId: '', quantity: '' })
    setSelectedProductId(null)
  }

  const deleteBomItem = (productId, materialId) => {
    const updatedProducts = products.map(p => {
      if (p.id === productId) {
        return { ...p, bom: p.bom.filter(item => item.materialId !== materialId) }
      }
      return p
    })
    setProducts(updatedProducts)
  }

  const addProductionStep = () => {
    if (!newStep.name || !newStep.hourlyRate) { alert('أدخل بيانات المرحلة'); return }
    const newId = productionSteps.length + 1
    setProductionSteps([...productionSteps, {
      id: newId, name: newStep.name, hourlyRate: parseFloat(newStep.hourlyRate), hours: parseFloat(newStep.hours) || 0.5
    }])
    setShowStepModal(false)
    setNewStep({ name: '', hourlyRate: '', hours: '' })
  }

  const addWorkOrder = () => {
    if (!newWorkOrder.productId || !newWorkOrder.quantity) { alert('اختر المنتج والكمية'); return }
    const product = products.find(p => p.id === parseInt(newWorkOrder.productId))
    if (!product) return
    
    let missing = []
    product.bom.forEach(item => {
      const material = materials.find(m => m.id === item.materialId)
      const required = item.quantity * parseFloat(newWorkOrder.quantity)
      if (material && material.stock < required) missing.push(`${material.name} (مطلوب ${required}، متوفر ${material.stock})`)
    })
    if (missing.length > 0) { alert(`المواد غير كافية: ${missing.join(', ')}`); return }
    
    const updatedMaterials = [...materials]
    product.bom.forEach(item => {
      const idx = updatedMaterials.findIndex(m => m.id === item.materialId)
      if (idx !== -1) updatedMaterials[idx].stock -= item.quantity * parseFloat(newWorkOrder.quantity)
    })
    setMaterials(updatedMaterials)
    
    let materialCost = 0, productionCost = 0
    product.bom.forEach(item => {
      const m = materials.find(m => m.id === item.materialId)
      if (m) materialCost += item.quantity * parseFloat(newWorkOrder.quantity) * m.cost
    })
    productionSteps.forEach(step => productionCost += step.hourlyRate * step.hours * parseFloat(newWorkOrder.quantity))
    
    setWorkOrders([...workOrders, {
      id: workOrders.length + 1, productId: product.id, productName: product.name,
      quantity: parseFloat(newWorkOrder.quantity), completed: 0, status: 'pending',
      materialCost, productionCost, totalCost: materialCost + productionCost
    }])
    setShowWorkOrderModal(false)
    setNewWorkOrder({ productId: '', quantity: '' })
  }

  const startProduction = (id) => setWorkOrders(workOrders.map(o => o.id === id ? { ...o, status: 'in-progress' } : o))
  const completeProduction = (id) => setWorkOrders(workOrders.map(o => o.id === id ? { ...o, completed: o.quantity, status: 'completed' } : o))

  const totalStockValue = materials.reduce((s, m) => s + (m.stock * m.cost), 0)
  const pendingOrders = purchaseOrders.filter(o => o.status === 'pending').length
  const pendingWorkOrders = workOrders.filter(o => o.status !== 'completed').length

  const styles = {
    container: { minHeight: '100vh', background: darkMode ? '#0a0f1a' : '#f0f4f8', direction: 'rtl', fontFamily: 'Cairo' },
    header: { background: darkMode ? '#1a1f2e' : '#fff', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #ddd' },
    tabBar: { display: 'flex', gap: '8px', padding: '16px 24px', borderBottom: '1px solid #ddd', flexWrap: 'wrap' },
    tab: (active) => ({ padding: '8px 16px', background: active ? '#059669' : 'transparent', color: active ? '#fff' : (darkMode ? '#fff' : '#333'), border: 'none', borderRadius: '8px', cursor: 'pointer' }),
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px', padding: '24px' },
    card: { background: darkMode ? '#1a1f2e' : '#fff', borderRadius: '12px', padding: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
    cardHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '12px', borderBottom: '1px solid #eee', paddingBottom: '8px' },
    button: { background: '#059669', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', marginLeft: '8px' },
    danger: { background: '#dc2626', color: '#fff', border: 'none', padding: '4px 12px', borderRadius: '6px', cursor: 'pointer' },
    table: { width: '100%', borderCollapse: 'collapse' },
    th: { textAlign: 'right', padding: '10px', borderBottom: '1px solid #ddd', background: darkMode ? '#0f1420' : '#f8fafc' },
    td: { padding: '10px', borderBottom: '1px solid #eee' },
    modal: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
    modalContent: { background: darkMode ? '#1a1f2e' : '#fff', borderRadius: '16px', padding: '24px', width: '90%', maxWidth: '500px' },
    input: { width: '100%', padding: '10px', marginBottom: '12px', border: '1px solid #ccc', borderRadius: '8px', background: darkMode ? '#333' : '#fff', color: darkMode ? '#fff' : '#333' },
    select: { width: '100%', padding: '10px', marginBottom: '12px', border: '1px solid #ccc', borderRadius: '8px', background: darkMode ? '#333' : '#fff' },
    progressBar: { background: '#e2e8f0', borderRadius: '20px', height: '8px', overflow: 'hidden' },
    progressFill: (p) => ({ width: `${p}%`, background: '#059669', height: '100%' }),
    badge: (status) => ({ padding: '2px 8px', borderRadius: '12px', fontSize: '12px', background: status === 'pending' ? '#fef3c7' : status === 'in-progress' ? '#dbeafe' : '#d1fae5', color: status === 'pending' ? '#92400e' : '#1e40af' })
  }

  const MaterialModal = () => (
    <div style={styles.modal}><div style={styles.modalContent}>
      <h3>➕ مادة خام جديدة</h3>
      <input type="text" placeholder="اسم المادة" value={newMaterial.name} onChange={e => setNewMaterial({...newMaterial, name: e.target.value})} style={styles.input} />
      <select value={newMaterial.unit} onChange={e => setNewMaterial({...newMaterial, unit: e.target.value})} style={styles.select}>
        <option>كجم</option><option>طن</option><option>متر</option>
      </select>
      <input type="number" placeholder="التكلفة" value={newMaterial.cost} onChange={e => setNewMaterial({...newMaterial, cost: e.target.value})} style={styles.input} />
      <div style={{ display: 'flex', gap: '10px' }}><button onClick={addMaterial} style={styles.button}>إضافة</button><button onClick={() => setShowMaterialModal(false)} style={styles.danger}>إلغاء</button></div>
    </div></div>
  )

  const SupplierModal = () => (
    <div style={styles.modal}><div style={styles.modalContent}>
      <h3>🏭 مورد جديد</h3>
      <input type="text" placeholder="اسم المورد" value={newSupplier.name} onChange={e => setNewSupplier({...newSupplier, name: e.target.value})} style={styles.input} />
      <input type="text" placeholder="رقم الهاتف" value={newSupplier.phone} onChange={e => setNewSupplier({...newSupplier, phone: e.target.value})} style={styles.input} />
      <div style={{ display: 'flex', gap: '10px' }}><button onClick={addSupplier} style={styles.button}>إضافة</button><button onClick={() => setShowSupplierModal(false)} style={styles.danger}>إلغاء</button></div>
    </div></div>
  )

  const PurchaseModal = () => (
    <div style={styles.modal}><div style={styles.modalContent}>
      <h3>📦 أمر شراء جديد</h3>
      <select value={newPurchase.materialId} onChange={e => setNewPurchase({...newPurchase, materialId: e.target.value})} style={styles.select}>
        <option value="">اختر المادة</option>{materials.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
      </select>
      <select value={newPurchase.supplierId} onChange={e => setNewPurchase({...newPurchase, supplierId: e.target.value})} style={styles.select}>
        <option value="">اختر المورد</option>{suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
      <input type="number" placeholder="الكمية" value={newPurchase.quantity} onChange={e => setNewPurchase({...newPurchase, quantity: e.target.value})} style={styles.input} />
      <input type="number" placeholder="سعر الشراء" value={newPurchase.price} onChange={e => setNewPurchase({...newPurchase, price: e.target.value})} style={styles.input} />
      <div style={{ display: 'flex', gap: '10px' }}><button onClick={addPurchaseOrder} style={styles.button}>إضافة</button><button onClick={() => setShowPurchaseModal(false)} style={styles.danger}>إلغاء</button></div>
    </div></div>
  )

  const ProductModal = () => (
    <div style={styles.modal}><div style={styles.modalContent}>
      <h3>📦 منتج جديد</h3>
      <input type="text" placeholder="اسم المنتج" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} style={styles.input} />
      <input type="number" placeholder="سعر البيع" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} style={styles.input} />
      <div style={{ display: 'flex', gap: '10px' }}><button onClick={addProduct} style={styles.button}>إضافة</button><button onClick={() => setShowProductModal(false)} style={styles.danger}>إلغاء</button></div>
    </div></div>
  )

  const BomModal = () => (
    <div style={styles.modal}><div style={styles.modalContent}>
      <h3>📋 إضافة مكون لـ {products.find(p => p.id === selectedProductId)?.name}</h3>
      <select value={newBomItem.materialId} onChange={e => setNewBomItem({...newBomItem, materialId: e.target.value})} style={styles.select}>
        <option value="">اختر المادة</option>{materials.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
      </select>
      <input type="number" placeholder="الكمية" value={newBomItem.quantity} onChange={e => setNewBomItem({...newBomItem, quantity: e.target.value})} style={styles.input} />
      <div style={{ display: 'flex', gap: '10px' }}><button onClick={addBomItem} style={styles.button}>إضافة</button><button onClick={() => setShowBomModal(false)} style={styles.danger}>إلغاء</button></div>
    </div></div>
  )

  const StepModal = () => (
    <div style={styles.modal}><div style={styles.modalContent}>
      <h3>⚙️ مرحلة إنتاج جديدة</h3>
      <input type="text" placeholder="اسم المرحلة" value={newStep.name} onChange={e => setNewStep({...newStep, name: e.target.value})} style={styles.input} />
      <input type="number" placeholder="تكلفة الساعة" value={newStep.hourlyRate} onChange={e => setNewStep({...newStep, hourlyRate: e.target.value})} style={styles.input} />
      <input type="number" placeholder="ساعات لكل وحدة" value={newStep.hours} onChange={e => setNewStep({...newStep, hours: e.target.value})} style={styles.input} />
      <div style={{ display: 'flex', gap: '10px' }}><button onClick={addProductionStep} style={styles.button}>إضافة</button><button onClick={() => setShowStepModal(false)} style={styles.danger}>إلغاء</button></div>
    </div></div>
  )

  const WorkOrderModal = () => (
    <div style={styles.modal}><div style={styles.modalContent}>
      <h3>📝 أمر تصنيع جديد</h3>
      <select value={newWorkOrder.productId} onChange={e => setNewWorkOrder({...newWorkOrder, productId: e.target.value})} style={styles.select}>
        <option value="">اختر المنتج</option>{products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select>
      <input type="number" placeholder="الكمية" value={newWorkOrder.quantity} onChange={e => setNewWorkOrder({...newWorkOrder, quantity: e.target.value})} style={styles.input} />
      <div style={{ display: 'flex', gap: '10px' }}><button onClick={addWorkOrder} style={styles.button}>إضافة</button><button onClick={() => setShowWorkOrderModal(false)} style={styles.danger}>إلغاء</button></div>
    </div></div>
  )

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div><span style={{ fontSize: '24px' }}>🏭</span><strong style={{ fontSize: '20px' }}> نظام التصنيع</strong></div>
        <div>
          <button onClick={() => setDarkMode(!darkMode)} style={styles.button}>{darkMode ? '☀️' : '🌙'}</button>
          <button onClick={() => window.location.href = '/'} style={{ ...styles.button, background: '#64748b', marginLeft: '10px' }}>🏠 الرئيسية</button>
        </div>
      </div>

      <div style={styles.tabBar}>
        <button onClick={() => setActiveTab('dashboard')} style={styles.tab(activeTab === 'dashboard')}>📊 الرئيسية</button>
        <button onClick={() => setActiveTab('materials')} style={styles.tab(activeTab === 'materials')}>🧱 المواد</button>
        <button onClick={() => setActiveTab('suppliers')} style={styles.tab(activeTab === 'suppliers')}>🏭 الموردين</button>
        <button onClick={() => setActiveTab('purchases')} style={styles.tab(activeTab === 'purchases')}>📦 المشتريات</button>
        <button onClick={() => setActiveTab('products')} style={styles.tab(activeTab === 'products')}>📦 المنتجات</button>
        <button onClick={() => setActiveTab('bom')} style={styles.tab(activeTab === 'bom')}>📋 BOM</button>
        <button onClick={() => setActiveTab('steps')} style={styles.tab(activeTab === 'steps')}>⚙️ مراحل الإنتاج</button>
        <button onClick={() => setActiveTab('production')} style={styles.tab(activeTab === 'production')}>📝 التصنيع</button>
        <button onClick={() => setActiveTab('warehouse')} style={styles.tab(activeTab === 'warehouse')}>📦 المخازن</button>
      </div>

      {activeTab === 'dashboard' && (
        <div style={styles.grid}>
          <div style={styles.card}><div>المواد</div><div style={{ fontSize: '28px', color: '#059669' }}>{materials.length}</div></div>
          <div style={styles.card}><div>الموردين</div><div style={{ fontSize: '28px', color: '#059669' }}>{suppliers.length}</div></div>
          <div style={styles.card}><div>قيمة المخزون</div><div style={{ fontSize: '28px', color: '#059669' }}>{totalStockValue.toLocaleString()} ج.م</div></div>
          <div style={styles.card}><div>أوامر شراء معلقة</div><div style={{ fontSize: '28px', color: '#f59e0b' }}>{pendingOrders}</div></div>
          <div style={styles.card}><div>أوامر تصنيع</div><div style={{ fontSize: '28px', color: '#f59e0b' }}>{pendingWorkOrders}</div></div>
        </div>
      )}

      {activeTab === 'materials' && (
        <div><div style={{ padding: '16px 24px' }}><button onClick={() => setShowMaterialModal(true)} style={styles.button}>+ مادة جديدة</button></div>
        <div style={styles.grid}>{materials.map(m => (<div key={m.id} style={styles.card}><div><strong>{m.name}</strong></div><div>المخزون: {m.stock} {m.unit}</div><div>التكلفة: {m.cost} ج.م</div></div>))}</div></div>
      )}

      {activeTab === 'suppliers' && (
        <div><div style={{ padding: '16px 24px' }}><button onClick={() => setShowSupplierModal(true)} style={styles.button}>+ مورد جديد</button></div>
        <div style={styles.grid}>{suppliers.map(s => (<div key={s.id} style={styles.card}><div><strong>{s.name}</strong></div><div>{s.phone}</div></div>))}</div></div>
      )}

      {activeTab === 'purchases' && (
        <div><div style={{ padding: '16px 24px' }}><button onClick={() => setShowPurchaseModal(true)} style={styles.button}>+ أمر شراء</button></div>
        <div style={{ padding: '0 24px', overflowX: 'auto' }}>
          <table style={styles.table}>
            <thead><tr><th style={styles.th}>التاريخ</th><th style={styles.th}>المادة</th><th style={styles.th}>المورد</th><th style={styles.th}>الكمية</th><th style={styles.th}>السعر</th><th style={styles.th}>الحالة</th><th style={styles.th}>إجراءات</th></tr></thead>
            <tbody>{purchaseOrders.map(o => {
              const m = materials.find(m => m.id === o.materialId)
              const s = suppliers.find(s => s.id === o.supplierId)
              return (<tr key={o.id}><td style={styles.td}>{o.date}</td><td style={styles.td}>{m?.name}</td><td style={styles.td}>{s?.name}</td><td style={styles.td}>{o.quantity}</td><td style={styles.td}>{o.price} ج.م</td><td style={styles.td}>{o.status === 'pending' ? '⏳ قيد' : '✅ تم'}</td><td style={styles.td}>{o.status === 'pending' && <button onClick={() => receiveOrder(o.id)} style={styles.button}>استلام</button>}</td></tr>))}
            </tbody>
          </table>
        </div></div>
      )}

      {activeTab === 'products' && (
        <div><div style={{ padding: '16px 24px' }}><button onClick={() => setShowProductModal(true)} style={styles.button}>+ منتج جديد</button></div>
        <div style={styles.grid}>{products.map(p => (<div key={p.id} style={styles.card}><div><strong>{p.name}</strong><button onClick={() => { setSelectedProductId(p.id); setShowBomModal(true); }} style={styles.button}>📋 BOM</button></div><div>سعر البيع: {p.price} ج.م</div></div>))}</div></div>
      )}

      {activeTab === 'bom' && (
        <div style={{ padding: '24px' }}><div><h3>قائمة المكونات</h3><div style={{ overflowX: 'auto' }}>
          <table style={styles.table}>
            <thead><tr><th style={styles.th}>المنتج</th><th style={styles.th}>المادة</th><th style={styles.th}>الكمية</th><th style={styles.th}>التكلفة</th><th style={styles.th}>حذف</th></tr></thead>
            <tbody>{products.map(p => p.bom.map((item, idx) => {
              const m = materials.find(m => m.id === item.materialId)
              return (<tr key={idx}><td style={styles.td}>{p.name}</td><td style={styles.td}>{m?.name}</td><td style={styles.td}>{item.quantity} {m?.unit}<table><td style={styles.td}>{(item.quantity * (m?.cost || 0)).toLocaleString()} ج.م</td><td style={styles.td}><button onClick={() => deleteBomItem(p.id, item.materialId)} style={styles.danger}>🗑️</button></td></tr>))})}
            </tbody>
          </table>
        </div></div></div>
      )}

      {activeTab === 'steps' && (
        <div><div style={{ padding: '16px 24px' }}><button onClick={() => setShowStepModal(true)} style={styles.button}>+ مرحلة إنتاج</button></div>
        <div style={styles.grid}>{productionSteps.map(s => (<div key={s.id} style={styles.card}><div><strong>{s.name}</strong></div><div>تكلفة الساعة: {s.hourlyRate} ج.م</div><div>ساعات/وحدة: {s.hours}</div></div>))}</div></div>
      )}

      {activeTab === 'production' && (
        <div><div style={{ padding: '16px 24px' }}><button onClick={() => setShowWorkOrderModal(true)} style={styles.button}>+ أمر تصنيع</button></div>
        <div style={styles.grid}>{workOrders.map(o => (<div key={o.id} style={styles.card}>
          <div><strong>{o.id}</strong> <span style={styles.badge(o.status)}>{o.status === 'pending' ? 'معلق' : o.status === 'in-progress' ? 'قيد' : 'مكتمل'}</span></div>
          <div><strong>المنتج:</strong> {o.productName}</div>
          <div><strong>الكمية:</strong> {o.quantity}</div>
          <div><strong>المنجز:</strong> {o.completed}</div>
          <div style={styles.progressBar}><div style={styles.progressFill((o.completed / o.quantity) * 100)}></div></div>
          <div><strong>تكلفة المواد:</strong> {o.materialCost.toLocaleString()} ج.م</div>
          <div><strong>تكلفة الإنتاج:</strong> {o.productionCost.toLocaleString()} ج.م</div>
          <div><strong>الإجمالي:</strong> {o.totalCost.toLocaleString()} ج.م</div>
          <div>{o.status === 'pending' && <button onClick={() => startProduction(o.id)} style={styles.button}>▶️ بدء</button>}{o.status === 'in-progress' && <button onClick={() => completeProduction(o.id)} style={styles.button}>✅ إكمال</button>}</div>
        </div>))}</div></div>
      )}

      {activeTab === 'warehouse' && (
        <div style={{ padding: '24px' }}><div><h3>المخزون الحالي</h3><div style={{ overflowX: 'auto' }}>
          <table style={styles.table}>
            <thead><tr><th style={styles.th}>المادة</th><th style={styles.th}>الكمية</th><th style={styles.th}>السعر</th><th style={styles.th}>القيمة</th></tr></thead>
            <tbody>{materials.map(m => (<tr key={m.id}><td style={styles.td}><strong>{m.name}</strong></td><td style={styles.td}>{m.stock} {m.unit}</td><td style={styles.td}>{m.cost} ج.م</td><td style={styles.td}>{(m.stock * m.cost).toLocaleString()} ج.م</td></tr>))}</tbody>
          </table>
        </div></div></div>
      )}

      {showMaterialModal && <MaterialModal />}
      {showSupplierModal && <SupplierModal />}
      {showPurchaseModal && <PurchaseModal />}
      {showProductModal && <ProductModal />}
      {showBomModal && <BomModal />}
      {showStepModal && <StepModal />}
      {showWorkOrderModal && <WorkOrderModal />}
    </div>
  )
}

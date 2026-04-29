// app/api/mfg-financial-reports/route.js
import db from '../../../lib/db.server';

export async function GET() {
  try {
    // جلب المواد الخام
    const rawMaterials = db.prepare('SELECT * FROM raw_materials').all();
    
    // جلب المنتجات مع BOM
    const products = db.prepare('SELECT * FROM products').all();
    const productsWithBOM = products.map(p => ({
      ...p,
      bom: JSON.parse(p.bom || '[]')
    }));
    
    // جلب أوامر التصنيع
    const workOrders = db.prepare('SELECT * FROM work_orders').all();
    
    // جلب المشتريات
    const purchases = db.prepare('SELECT * FROM manufacturing_purchases').all();
    
    // حساب إجمالي قيمة المخزون
    const inventoryValue = rawMaterials.reduce((sum, m) => sum + (m.stock * m.cost), 0);
    
    // حساب إجمالي المشتريات
    const totalPurchases = purchases.reduce((sum, p) => sum + (p.quantity * p.price), 0);
    
    // حساب إجمالي تكلفة التصنيع
    const totalManufacturingCost = workOrders.reduce((sum, o) => sum + (o.total_cost || 0), 0);
    
    // حساب قيمة المنتجات المصنعة
    const completedOrders = workOrders.filter(o => o.status === 'completed');
    const totalProducedValue = completedOrders.reduce((sum, o) => {
      const product = productsWithBOM.find(p => p.id === o.product_id);
      return sum + ((product?.price || 0) * o.quantity);
    }, 0);
    
    // حساب تكلفة المواد المستخدمة
    const materialUsage = workOrders.reduce((usage, order) => {
      const product = productsWithBOM.find(p => p.id === order.product_id);
      if (product && product.bom) {
        product.bom.forEach(item => {
          usage[item.materialId] = (usage[item.materialId] || 0) + (item.quantity * order.quantity);
        });
      }
      return usage;
    }, {});
    
    const materialUsageCost = Object.entries(materialUsage).reduce((total, [materialId, qty]) => {
      const material = rawMaterials.find(m => m.id === parseInt(materialId));
      return total + (material ? material.cost * qty : 0);
    }, 0);
    
    // حساب ربحية كل منتج
    const productProfitability = productsWithBOM.map(product => {
      const materialCost = product.bom.reduce((total, item) => {
        const material = rawMaterials.find(m => m.id === item.materialId);
        return total + (material ? material.cost * item.quantity : 0);
      }, 0);
      
      const productionCost = 0; // يمكن حسابها من مراحل الإنتاج
      const totalCost = materialCost + productionCost;
      const profit = (product.price || 0) - totalCost;
      const profitMargin = product.price > 0 ? (profit / product.price * 100).toFixed(1) : 0;
      
      const totalProduced = workOrders
        .filter(o => o.product_id === product.id && o.status === 'completed')
        .reduce((sum, o) => sum + o.quantity, 0);
      
      return {
        ...product,
        materialCost,
        productionCost,
        totalCost,
        profit,
        profitMargin,
        totalProduced,
        totalRevenue: (product.price || 0) * totalProduced,
        totalProfit: profit * totalProduced
      };
    });
    
    // حساب الإحصائيات الشهرية
    const monthlyStats = {};
    workOrders.forEach(order => {
      const month = order.date?.substring(0, 7);
      if (month) {
        if (!monthlyStats[month]) {
          monthlyStats[month] = { productionCost: 0, revenue: 0, orders: 0 };
        }
        monthlyStats[month].productionCost += order.total_cost || 0;
        monthlyStats[month].orders++;
        const product = productsWithBOM.find(p => p.id === order.product_id);
        monthlyStats[month].revenue += (product?.price || 0) * order.quantity;
      }
    });
    
    return Response.json({
      summary: {
        inventoryValue,
        totalPurchases,
        totalManufacturingCost,
        totalProducedValue,
        materialUsageCost,
        grossProfit: totalProducedValue - totalManufacturingCost,
        grossMargin: totalProducedValue > 0 ? ((totalProducedValue - totalManufacturingCost) / totalProducedValue * 100).toFixed(1) : 0
      },
      productProfitability,
      monthlyStats,
      rawMaterials,
      workOrders,
      purchases
    });
  } catch (error) {
    console.error('Error in financial reports:', error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}

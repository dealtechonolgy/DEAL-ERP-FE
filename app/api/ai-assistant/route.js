// app/api/ai-assistant/route.js
import db from '../../../lib/db.server';

export async function POST(request) {
  try {
    const { query, system } = await request.json();
    
    // جلب البيانات حسب النظام
    let data = {};
    
    if (system === 'construction') {
      const projects = db.prepare('SELECT * FROM projects').all();
      const workers = db.prepare('SELECT * FROM workers').all();
      const materials = db.prepare('SELECT * FROM materials').all();
      const expenses = db.prepare('SELECT * FROM material_expenses').all();
      const laborExpenses = db.prepare('SELECT * FROM labor_expenses').all();
      
      const totalBudget = projects.reduce((s, p) => s + (p.budget || 0), 0);
      const totalSpent = projects.reduce((s, p) => s + (p.spent || 0), 0);
      const avgProgress = projects.length ? Math.round(projects.reduce((s, p) => s + (p.progress || 0), 0) / projects.length) : 0;
      
      data = {
        type: 'construction',
        projectsCount: projects.length,
        workersCount: workers.length,
        materialsCount: materials.length,
        totalBudget,
        totalSpent,
        remaining: totalBudget - totalSpent,
        avgProgress,
        totalExpenses: expenses.reduce((s, e) => s + (e.total || 0), 0) + laborExpenses.reduce((s, e) => s + (e.total || 0), 0),
        projectsList: projects.map(p => ({ name: p.name, progress: p.progress, budget: p.budget, spent: p.spent }))
      };
    } else if (system === 'manufacturing') {
      const materials = db.prepare('SELECT * FROM raw_materials').all();
      const products = db.prepare('SELECT * FROM products').all();
      const workOrders = db.prepare('SELECT * FROM work_orders').all();
      
      const inventoryValue = materials.reduce((s, m) => s + (m.stock * m.cost), 0);
      const totalProduced = workOrders.filter(o => o.status === 'completed').reduce((s, o) => s + o.quantity, 0);
      const pendingOrders = workOrders.filter(o => o.status !== 'completed').length;
      
      data = {
        type: 'manufacturing',
        materialsCount: materials.length,
        productsCount: products.length,
        inventoryValue,
        totalProduced,
        pendingOrders,
        lowStockMaterials: materials.filter(m => m.stock < 100).map(m => ({ name: m.name, stock: m.stock })),
        materialsList: materials.map(m => ({ name: m.name, stock: m.stock, cost: m.cost }))
      };
    }
    
    // تحليل وتحضير الرد
    let response = '';
    
    if (query.toLowerCase().includes('إحصائيات') || query.toLowerCase().includes('تقرير')) {
      response = generateStatisticsResponse(data);
    } else if (query.toLowerCase().includes('توصية') || query.toLowerCase().includes('اقتراح')) {
      response = generateRecommendationsResponse(data);
    } else if (query.toLowerCase().includes('تحذير') || query.toLowerCase().includes('تنبيه')) {
      response = generateAlertsResponse(data);
    } else {
      response = generateGeneralResponse(data, query);
    }
    
    return Response.json({ response, data });
  } catch (error) {
    console.error('AI Assistant Error:', error);
    return Response.json({ 
      response: '⚠️ عذراً، حدث خطأ في تحليل طلبك. يرجى المحاولة مرة أخرى.',
      error: error.message 
    }, { status: 500 });
  }
}

function generateStatisticsResponse(data) {
  if (data.type === 'construction') {
    return `📊 **إحصائيات نظام المقاولات**\n\n` +
           `🏗️ عدد المشاريع: ${data.projectsCount}\n` +
           `💰 إجمالي الميزانية: ${(data.totalBudget / 1000000).toFixed(2)}M\n` +
           `💸 إجمالي المصروفات: ${(data.totalSpent / 1000000).toFixed(2)}M\n` +
           `📈 المتبقي: ${(data.remaining / 1000000).toFixed(2)}M\n` +
           `📊 متوسط الإنجاز: ${data.avgProgress}%\n` +
           `👷 عدد العمال: ${data.workersCount}\n` +
           `📦 عدد المواد: ${data.materialsCount}\n\n` +
           `💡 **التوصيات:**\n` +
           `${data.avgProgress < 50 ? '• نسبة الإنجاز منخفضة، يُنصح بمراجعة الجدول الزمني' : '• نسبة الإنجاز جيدة، استمر في نفس الوتيرة'}\n` +
           `${data.remaining < data.totalBudget * 0.2 ? '• المتبقي في الميزانية قليل، راجع النفقات' : '• الميزانية جيدة، استمر في الإدارة الحكيمة'}`;
  } else {
    return `🏭 **إحصائيات نظام التصنيع**\n\n` +
           `🧱 عدد المواد الخام: ${data.materialsCount}\n` +
           `📦 عدد المنتجات: ${data.productsCount}\n` +
           `💰 قيمة المخزون: ${(data.inventoryValue / 1000000).toFixed(2)}M\n` +
           `📦 إجمالي الإنتاج: ${data.totalProduced} وحدة\n` +
           `⏳ أوامر معلقة: ${data.pendingOrders}\n` +
           `${data.lowStockMaterials.length > 0 ? `⚠️ **تنبيهات المخزون:**\n${data.lowStockMaterials.map(m => `• ${m.name}: المتبقي ${m.stock} فقط`).join('\n')}` : '✅ جميع المواد بمستوى آمن'}`;
  }
}

function generateRecommendationsResponse(data) {
  if (data.type === 'construction') {
    let recommendations = '💡 **التوصيات المقترحة:**\n\n';
    
    const slowProjects = data.projectsList.filter(p => p.progress < 30);
    if (slowProjects.length > 0) {
      recommendations += `• المشاريع المتأخرة: ${slowProjects.map(p => p.name).join(', ')}\n  يُنصح بتكثيف الموارد.\n`;
    }
    
    const overBudgetProjects = data.projectsList.filter(p => p.spent > p.budget * 0.8);
    if (overBudgetProjects.length > 0) {
      recommendations += `• مشاريع تقترب من تجاوز الميزانية: ${overBudgetProjects.map(p => p.name).join(', ')}\n  راجع النفقات.\n`;
    }
    
    if (data.workersCount < data.projectsCount * 5) {
      recommendations += `• عدد العمال قد لا يكفي لتغطية المشاريع الحالية، فكر في التوظيف.\n`;
    }
    
    return recommendations || '✅ جميع المؤشرات جيدة. استمر في الإدارة الحالية.';
  } else {
    let recommendations = '💡 **التوصيات المقترحة:**\n\n';
    
    if (data.lowStockMaterials.length > 0) {
      recommendations += `• المواد منخفضة المخزون: ${data.lowStockMaterials.map(m => m.name).join(', ')}\n  يُنصح بطلب كميات إضافية فوراً.\n`;
    }
    
    if (data.pendingOrders > 5) {
      recommendations += `• عدد أوامر التصنيع المعلقة كبير (${data.pendingOrders})\n  يُنصح بزيادة طاقة الإنتاج.\n`;
    }
    
    return recommendations;
  }
}

function generateAlertsResponse(data) {
  if (data.type === 'construction') {
    let alerts = '⚠️ **التنبيهات والتحذيرات:**\n\n';
    let hasAlerts = false;
    
    const zeroProgressProjects = data.projectsList.filter(p => p.progress === 0);
    if (zeroProgressProjects.length > 0) {
      alerts += `• مشاريع لم تبدأ بعد: ${zeroProgressProjects.map(p => p.name).join(', ')}\n`;
      hasAlerts = true;
    }
    
    if (data.remaining < 0) {
      alerts += `• عجز في الميزانية بمبلغ ${Math.abs(data.remaining).toLocaleString()} ج.م\n`;
      hasAlerts = true;
    }
    
    return hasAlerts ? alerts : '✅ لا توجد تنبيهات أو تحذيرات حالياً.';
  } else {
    let alerts = '⚠️ **التنبيهات والتحذيرات:**\n\n';
    let hasAlerts = false;
    
    if (data.lowStockMaterials.length > 0) {
      alerts += `• مواد خام منخفضة:\n${data.lowStockMaterials.map(m => `  - ${m.name}: ${m.stock} متبقٍ`).join('\n')}\n`;
      hasAlerts = true;
    }
    
    if (data.pendingOrders > 10) {
      alerts += `• عدد كبير من أوامر التصنيع المعلقة: ${data.pendingOrders}\n`;
      hasAlerts = true;
    }
    
    return hasAlerts ? alerts : '✅ لا توجد تنبيهات أو تحذيرات حالياً.';
  }
}

function generateGeneralResponse(data, query) {
  if (data.type === 'construction') {
    return `📋 **نظام المقاولات - مساعد ذكي**\n\n` +
           `مرحباً! أنا المساعد الذكي لنظام إدارة المقاولات.\n\n` +
           `يمكنني مساعدتك في:\n` +
           `• عرض إحصائيات النظام 📊\n` +
           `• تقديم توصيات لتحسين الأداء 💡\n` +
           `• عرض التنبيهات والتحذيرات ⚠️\n` +
           `• تحليل أداء المشاريع 📈\n\n` +
           `حالياً لديك ${data.projectsCount} مشروع بمتوسط إنجاز ${data.avgProgress}%.\n` +
           `اسألني أي شيء!`;
  } else {
    return `🏭 **نظام التصنيع - مساعد ذكي**\n\n` +
           `مرحباً! أنا المساعد الذكي لنظام إدارة التصنيع.\n\n` +
           `يمكنني مساعدتك في:\n` +
           `• عرض إحصائيات النظام 📊\n` +
           `• تقديم توصيات لتحسين الإنتاج 💡\n` +
           `• عرض تنبيهات المخزون ⚠️\n` +
           `• تحليل ربحية المنتجات 📈\n\n` +
           `حالياً لديك ${data.materialsCount} مادة خام و ${data.productsCount} منتج.\n` +
           `اسألني أي شيء!`;
  }
}

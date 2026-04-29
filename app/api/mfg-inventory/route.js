// app/api/mfg-inventory/route.js
import db from '../../../lib/db.server';

export async function GET() {
  const materials = db.prepare('SELECT * FROM raw_materials ORDER BY id DESC').all();
  const totalValue = materials.reduce((sum, m) => sum + (m.stock * m.cost), 0);
  
  return Response.json({
    materials,
    totalValue,
    totalItems: materials.length,
    lowStock: materials.filter(m => m.stock < 100).length
  });
}

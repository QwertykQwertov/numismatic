import { H3Event, eventHandler, readBody, createError } from 'h3';
import { getDB } from '../../db';

// DELETE /api/admin/offers - Удалить предложенный товар
export default eventHandler(async (event: H3Event) => {
  if (event.method !== 'DELETE') {
    throw createError({ statusCode: 405, message: 'Method not allowed' });
  }

  const body = await readBody(event);
  const { id } = body;

  if (!id) {
    throw createError({ statusCode: 400, message: 'Не указан ID' });
  }

  const db = getDB();
  
  const result = db.prepare('DELETE FROM product_offers WHERE id = ?').run(parseInt(id));

  if (result.changes === 0) {
    throw createError({ statusCode: 404, message: 'Предложение не найдено' });
  }

  return { message: 'Предложение удалено' };
});

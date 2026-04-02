import { getDB } from '../../db';
import { H3Event, eventHandler, readBody, createError } from 'h3';

// DELETE /api/products - Удалить товар
export default eventHandler(async (event: H3Event) => {
  if (event.method !== 'DELETE') {
    throw createError({ statusCode: 405, message: 'Method not allowed' });
  }

  const body = await readBody(event);
  const { id } = body;

  if (!id) {
    throw createError({ statusCode: 400, message: 'Укажите ID товара' });
  }

  const db = getDB();

  // Изображения удалятся автоматически благодаря FOREIGN KEY ON DELETE CASCADE
  const result = db.prepare('DELETE FROM products WHERE id = ?').run(parseInt(id));

  if (result.changes === 0) {
    throw createError({ statusCode: 404, message: 'Товар не найден' });
  }

  return { message: 'Товар удален' };
});

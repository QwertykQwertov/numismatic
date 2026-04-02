import { getDB } from '../../db';
import { H3Event, eventHandler, createError, readBody } from 'h3';

// DELETE /api/images/:id - Удалить изображение
export default eventHandler(async (event: H3Event) => {
  if (event.method !== 'DELETE') {
    throw createError({ statusCode: 405, message: 'Method not allowed' });
  }

  const body = await readBody(event);
  const { id } = body;

  if (!id) {
    throw createError({ statusCode: 400, message: 'Укажите ID изображения' });
  }

  const db = getDB();
  const result = db.prepare('DELETE FROM product_images WHERE id = ?').run(parseInt(id));

  if (result.changes === 0) {
    throw createError({ statusCode: 404, message: 'Изображение не найдено' });
  }

  return { message: 'Изображение удалено' };
});

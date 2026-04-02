import { H3Event, eventHandler, createError } from 'h3';
import { getDB } from '../../db';

// GET /api/uploads/:id - Отдача загруженных файлов из SQLite
export default eventHandler(async (event: H3Event) => {
  const url = event.path.split('/').pop();
  const id = url;

  if (!id || isNaN(parseInt(id))) {
    throw createError({ statusCode: 400, message: 'Неверный ID файла' });
  }

  const db = getDB();
  const image = db.prepare('SELECT * FROM product_images WHERE id = ?').get(parseInt(id)) as any;

  if (!image) {
    throw createError({ statusCode: 404, message: 'Файл не найден' });
  }

  event.node.res.setHeader('Content-Type', image.mimetype);
  event.node.res.setHeader('Cache-Control', 'public, max-age=31536000');
  return image.data;
});

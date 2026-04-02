import { H3Event, eventHandler, createError } from 'h3';
import { getDB } from '../../../db';

// GET /api/admin/offer-images/:id - Получить изображение предложенного товара
export default eventHandler(async (event: H3Event) => {
  if (event.method !== 'GET') {
    throw createError({ statusCode: 405, message: 'Method not allowed' });
  }

  const imageId = event.context.params?.id;
  if (!imageId) {
    throw createError({ statusCode: 400, message: 'Не указан ID изображения' });
  }

  const db = getDB();
  
  const image = db.prepare('SELECT * FROM product_offer_images WHERE id = ?').get(parseInt(imageId)) as any;

  if (!image) {
    throw createError({ statusCode: 404, message: 'Изображение не найдено' });
  }

  event.node.res.setHeader('Content-Type', image.mimetype);
  return image.data;
});

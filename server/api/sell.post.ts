import { H3Event, eventHandler, readBody, createError } from 'h3';
import { getDB } from '../db';

// POST /api/sell - Сохранить предложенный товар
export default eventHandler(async (event: H3Event) => {
  if (event.method !== 'POST') {
    throw createError({ statusCode: 405, message: 'Method not allowed' });
  }

  const body = await readBody(event);
  const { name, year, type, period, price, condition, isRare, seller, phone, email, description, images } = body;

  if (!name || !year || !type || !price || !condition || !seller || !phone || !email) {
    throw createError({ statusCode: 400, message: 'Заполните все обязательные поля' });
  }

  const db = getDB();

  const result = db.prepare(`
    INSERT INTO product_offers (name, year, type, period, price, condition, isRare, seller_name, seller_phone, seller_email, description, images_count)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    name,
    year,
    type,
    period || null,
    parseInt(price),
    condition,
    isRare ? 1 : 0,
    seller,
    phone,
    email,
    description || null,
    images?.length || 0
  );

  const offerId = result.lastInsertRowid as number;

  // Сохраняем изображения, если они есть
  if (images && Array.isArray(images) && images.length > 0) {
    const imgStmt = db.prepare(`
      INSERT INTO product_offer_images (offer_id, filename, mimetype, data)
      VALUES (?, ?, ?, ?)
    `);

    for (let i = 0; i < images.length; i++) {
      const imgData = images[i];
      // imgData - это base64 строка data:image/...;base64,...
      const matches = imgData.match(/^data:(image\/\w+);base64,(.+)$/);
      if (matches) {
        const mimetype = matches[1];
        const base64Data = matches[2];
        const buffer = Buffer.from(base64Data, 'base64');
        imgStmt.run(offerId, `offer-${offerId}-image-${i + 1}.png`, mimetype, buffer);
      }
    }
  }

  return {
    message: 'Предложение успешно отправлено на модерацию',
    id: offerId
  };
});

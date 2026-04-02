import { getDB } from '../../db';
import { H3Event, eventHandler, readBody, createError } from 'h3';

// POST /api/products - Создать новый товар
export default eventHandler(async (event: H3Event) => {
  if (event.method !== 'POST') {
    throw createError({ statusCode: 405, message: 'Method not allowed' });
  }

  const body = await readBody(event);
  const { name, year, type, period, price, condition, isRare, seller, phone, email, description, images } = body;

  if (!name || !year || !type || !period || !price || !condition || !seller) {
    throw createError({ statusCode: 400, message: 'Заполните все обязательные поля' });
  }

  const db = getDB();

  const result = db.prepare(`
    INSERT INTO products (name, year, type, period, price, condition, isRare, seller, phone, email, description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    name,
    year,
    type,
    period,
    parseInt(price),
    condition,
    isRare ? 1 : 0,
    seller,
    phone || null,
    email || null,
    description || null
  );

  const productId = result.lastInsertRowid as number;

  // Сохраняем изображения, если они есть
  if (images && Array.isArray(images)) {
    const imgStmt = db.prepare(`
      INSERT INTO product_images (product_id, filename, mimetype, data)
      VALUES (?, ?, ?, ?)
    `);

    for (const img of images) {
      if (img.data && img.filename && img.mimetype) {
        // img.data - это base64 строка
        const buffer = Buffer.from(img.data.split(',')[1] || img.data, 'base64');
        imgStmt.run(productId, img.filename, img.mimetype, buffer);
      }
    }
  }

  return { id: productId, message: 'Товар создан' };
});

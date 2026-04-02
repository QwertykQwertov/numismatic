import { getDB } from '../../db';
import { H3Event, eventHandler, readBody, createError } from 'h3';

// PUT /api/products - Обновить товар
export default eventHandler(async (event: H3Event) => {
  if (event.method !== 'PUT') {
    throw createError({ statusCode: 405, message: 'Method not allowed' });
  }

  const body = await readBody(event);
  const { id, name, year, type, period, price, condition, isRare, seller, phone, email, description, images } = body;

  if (!id || !name || !year || !type || !period || !price || !condition || !seller) {
    throw createError({ statusCode: 400, message: 'Заполните все обязательные поля' });
  }

  const db = getDB();

  const result = db.prepare(`
    UPDATE products
    SET name = ?, year = ?, type = ?, period = ?, price = ?, condition = ?,
        isRare = ?, seller = ?, phone = ?, email = ?, description = ?
    WHERE id = ?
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
    description || null,
    parseInt(id)
  );

  if (result.changes === 0) {
    throw createError({ statusCode: 404, message: 'Товар не найден' });
  }

  // Обновляем изображения, если они есть
  if (images && Array.isArray(images)) {
    // Удаляем только помеченные на удаление изображения
    const deletedImages = images.filter(img => img.deleted && img.id);
    for (const img of deletedImages) {
      db.prepare('DELETE FROM product_images WHERE id = ?').run(img.id);
    }

    // Добавляем новые изображения (те, у которых есть data и нет id)
    const imgStmt = db.prepare(`
      INSERT INTO product_images (product_id, filename, mimetype, data)
      VALUES (?, ?, ?, ?)
    `);

    for (const img of images) {
      // Пропускаем удалённые и существующие без изменений
      if (img.deleted || (img.existing && img.id && !img.data)) {
        continue;
      }
      
      if (img.data && img.filename && img.mimetype) {
        // img.data - это base64 строка
        const buffer = Buffer.from(img.data.split(',')[1] || img.data, 'base64');
        imgStmt.run(parseInt(id), img.filename, img.mimetype, buffer);
      }
    }
  }

  return { message: 'Товар обновлен' };
});

import { H3Event, eventHandler, readBody, createError } from 'h3';
import { getDB } from '../../../db';

// POST /api/admin/offers/accept - Принять предложенный товар (перенести в каталог)
export default eventHandler(async (event: H3Event) => {
  if (event.method !== 'POST') {
    throw createError({ statusCode: 405, message: 'Method not allowed' });
  }

  const body = await readBody(event);
  const { id } = body;

  if (!id) {
    throw createError({ statusCode: 400, message: 'Не указан ID' });
  }

  const db = getDB();
  
  // Получаем предложение
  const offer = db.prepare('SELECT * FROM product_offers WHERE id = ?').get(parseInt(id)) as any;

  if (!offer) {
    throw createError({ statusCode: 404, message: 'Предложение не найдено' });
  }

  // Переносим в products
  const productResult = db.prepare(`
    INSERT INTO products (name, year, type, period, price, condition, isRare, seller, phone, email, description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    offer.name,
    offer.year,
    offer.type,
    offer.period,
    offer.price,
    offer.condition,
    offer.isRare,
    offer.seller_name,
    offer.seller_phone,
    offer.seller_email,
    offer.description
  );

  const productId = productResult.lastInsertRowid as number;

  // Удаляем предложение
  db.prepare('DELETE FROM product_offers WHERE id = ?').run(parseInt(id));

  return { 
    message: 'Предложение принято и добавлено в каталог',
    productId
  };
});

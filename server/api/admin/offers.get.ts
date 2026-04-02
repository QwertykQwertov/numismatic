import { H3Event, eventHandler, createError } from 'h3';
import { getDB } from '../../db';

// GET /api/admin/offers - Получить все предложенные товары
export default eventHandler(async (event: H3Event) => {
  if (event.method !== 'GET') {
    throw createError({ statusCode: 405, message: 'Method not allowed' });
  }

  const db = getDB();
  
  const offers = db.prepare(`
    SELECT * FROM product_offers
    ORDER BY created_at DESC
  `).all() as any[];

  // Добавляем информацию о изображениях для каждого предложения
  const offersWithImages = offers.map(offer => {
    const images = db.prepare(`
      SELECT id, filename, mimetype FROM product_offer_images
      WHERE offer_id = ?
    `).all(offer.id) as any[];
    
    return {
      ...offer,
      images: images.map(img => ({
        id: img.id,
        filename: img.filename,
        mimetype: img.mimetype
      }))
    };
  });

  return offersWithImages;
});

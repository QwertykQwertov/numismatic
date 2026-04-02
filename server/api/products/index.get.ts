import { getDB } from '../../db';
import { eventHandler } from 'h3';

// GET /api/products - Получить все товары
export default eventHandler(() => {
  const db = getDB();

  const products = db.prepare('SELECT * FROM products ORDER BY id DESC').all() || [];

  // Получаем изображения для каждого продукта
  return (products as any[]).map((p) => {
    const images = db.prepare('SELECT id, filename, mimetype FROM product_images WHERE product_id = ?').all(p.id);
    return {
      ...p,
      images: images.map((img: any) => ({
        id: img.id,
        filename: img.filename,
        mimetype: img.mimetype
      })),
      isRare: !!p.isRare
    };
  });
});

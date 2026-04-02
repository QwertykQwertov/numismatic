import { getDB } from '../../db';
import { H3Event, eventHandler, getRouterParam, createError } from 'h3';

// GET /api/products/:id - Получить товар по ID
export default eventHandler((event: H3Event) => {
  const id = getRouterParam(event, 'id');
  console.log('API /api/products/:id - получен запрос, id =', id);
  
  const db = getDB();

  if (!id) {
    throw createError({ statusCode: 400, message: 'Укажите ID товара' });
  }

  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(parseInt(id)) as any;
  console.log('Продукт из БД:', product);

  if (!product) {
    throw createError({ statusCode: 404, message: 'Товар не найден' });
  }

  // Получаем изображения для продукта
  const images = db.prepare('SELECT id, filename, mimetype FROM product_images WHERE product_id = ?').all(product.id);
  console.log('Изображения продукта:', images);

  return {
    ...product,
    images: images.map((img: any) => ({
      id: img.id,
      filename: img.filename,
      mimetype: img.mimetype
    })),
    isRare: !!product.isRare
  };
});

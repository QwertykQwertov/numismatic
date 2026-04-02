import { H3Event, eventHandler, createError, readMultipartFormData } from 'h3';
import { getDB } from '../db';

// POST /api/upload - Загрузка изображений в SQLite
export default eventHandler(async (event: H3Event) => {
  if (event.method !== 'POST') {
    throw createError({ statusCode: 405, message: 'Method not allowed' });
  }

  const formData = await readMultipartFormData(event);

  if (!formData) {
    throw createError({ statusCode: 400, message: 'Нет файлов для загрузки' });
  }

  const db = getDB();
  const uploadedFiles: Array<{ id: number; filename: string; mimetype: string }> = [];

  for (const item of formData) {
    if (item.data && item.filename) {
      const fileName = `${Date.now()}-${item.filename.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
      const mimetype = item.type || 'application/octet-stream';

      const result = db.prepare(`
        INSERT INTO product_images (product_id, filename, mimetype, data)
        VALUES (NULL, ?, ?, ?)
      `).run(fileName, mimetype, item.data);

      uploadedFiles.push({
        id: result.lastInsertRowid as number,
        filename: fileName,
        mimetype: mimetype
      });
    }
  }

  return { files: uploadedFiles };
});

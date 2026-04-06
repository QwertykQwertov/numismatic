import { g as getDB } from '../../_/index.mjs';
import { e as eventHandler, c as createError, r as readBody } from '../../_/nitro.mjs';
import 'better-sqlite3';
import 'bcryptjs';
import 'path';
import 'fs';
import 'url';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

const index_post = eventHandler(async (event) => {
  if (event.method !== "POST") {
    throw createError({ statusCode: 405, message: "Method not allowed" });
  }
  const body = await readBody(event);
  const { name, year, type, period, price, condition, isRare, seller, phone, email, description, images } = body;
  if (!name || !year || !type || !period || !price || !condition || !seller) {
    throw createError({ statusCode: 400, message: "\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0432\u0441\u0435 \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044F" });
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
  const productId = result.lastInsertRowid;
  if (images && Array.isArray(images)) {
    const imgStmt = db.prepare(`
      INSERT INTO product_images (product_id, filename, mimetype, data)
      VALUES (?, ?, ?, ?)
    `);
    for (const img of images) {
      if (img.data && img.filename && img.mimetype) {
        const buffer = Buffer.from(img.data.split(",")[1] || img.data, "base64");
        imgStmt.run(productId, img.filename, img.mimetype, buffer);
      }
    }
  }
  return { id: productId, message: "\u0422\u043E\u0432\u0430\u0440 \u0441\u043E\u0437\u0434\u0430\u043D" };
});

export { index_post as default };
//# sourceMappingURL=index.post.mjs.map

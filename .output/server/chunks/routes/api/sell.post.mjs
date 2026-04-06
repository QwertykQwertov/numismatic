import { e as eventHandler, c as createError, r as readBody } from '../../_/nitro.mjs';
import { g as getDB } from '../../_/index.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'better-sqlite3';
import 'bcryptjs';
import 'path';
import 'fs';
import 'url';

const sell_post = eventHandler(async (event) => {
  if (event.method !== "POST") {
    throw createError({ statusCode: 405, message: "Method not allowed" });
  }
  const body = await readBody(event);
  const { name, year, type, period, price, condition, isRare, seller, phone, email, description, images } = body;
  if (!name || !year || !type || !price || !condition || !seller || !phone || !email) {
    throw createError({ statusCode: 400, message: "\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0432\u0441\u0435 \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044F" });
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
    (images == null ? void 0 : images.length) || 0
  );
  const offerId = result.lastInsertRowid;
  if (images && Array.isArray(images) && images.length > 0) {
    const imgStmt = db.prepare(`
      INSERT INTO product_offer_images (offer_id, filename, mimetype, data)
      VALUES (?, ?, ?, ?)
    `);
    for (let i = 0; i < images.length; i++) {
      const imgData = images[i];
      const matches = imgData.match(/^data:(image\/\w+);base64,(.+)$/);
      if (matches) {
        const mimetype = matches[1];
        const base64Data = matches[2];
        const buffer = Buffer.from(base64Data, "base64");
        imgStmt.run(offerId, `offer-${offerId}-image-${i + 1}.png`, mimetype, buffer);
      }
    }
  }
  return {
    message: "\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E \u043D\u0430 \u043C\u043E\u0434\u0435\u0440\u0430\u0446\u0438\u044E",
    id: offerId
  };
});

export { sell_post as default };
//# sourceMappingURL=sell.post.mjs.map

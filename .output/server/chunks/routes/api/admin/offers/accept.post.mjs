import { e as eventHandler, c as createError, r as readBody } from '../../../../_/nitro.mjs';
import { g as getDB } from '../../../../_/index.mjs';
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

const accept_post = eventHandler(async (event) => {
  if (event.method !== "POST") {
    throw createError({ statusCode: 405, message: "Method not allowed" });
  }
  const body = await readBody(event);
  const { id } = body;
  if (!id) {
    throw createError({ statusCode: 400, message: "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D ID" });
  }
  const db = getDB();
  const offer = db.prepare("SELECT * FROM product_offers WHERE id = ?").get(parseInt(id));
  if (!offer) {
    throw createError({ statusCode: 404, message: "\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E" });
  }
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
  const productId = productResult.lastInsertRowid;
  db.prepare("DELETE FROM product_offers WHERE id = ?").run(parseInt(id));
  return {
    message: "\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043F\u0440\u0438\u043D\u044F\u0442\u043E \u0438 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E \u0432 \u043A\u0430\u0442\u0430\u043B\u043E\u0433",
    productId
  };
});

export { accept_post as default };
//# sourceMappingURL=accept.post.mjs.map

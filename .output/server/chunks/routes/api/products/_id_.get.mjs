import { g as getDB } from '../../../_/index.mjs';
import { e as eventHandler, g as getRouterParam, c as createError } from '../../../_/nitro.mjs';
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

const _id__get = eventHandler((event) => {
  const id = getRouterParam(event, "id");
  console.log("API /api/products/:id - \u043F\u043E\u043B\u0443\u0447\u0435\u043D \u0437\u0430\u043F\u0440\u043E\u0441, id =", id);
  const db = getDB();
  if (!id) {
    throw createError({ statusCode: 400, message: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 ID \u0442\u043E\u0432\u0430\u0440\u0430" });
  }
  const product = db.prepare("SELECT * FROM products WHERE id = ?").get(parseInt(id));
  console.log("\u041F\u0440\u043E\u0434\u0443\u043A\u0442 \u0438\u0437 \u0411\u0414:", product);
  if (!product) {
    throw createError({ statusCode: 404, message: "\u0422\u043E\u0432\u0430\u0440 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D" });
  }
  const images = db.prepare("SELECT id, filename, mimetype FROM product_images WHERE product_id = ?").all(product.id);
  console.log("\u0418\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u0430:", images);
  return {
    ...product,
    images: images.map((img) => ({
      id: img.id,
      filename: img.filename,
      mimetype: img.mimetype
    })),
    isRare: !!product.isRare
  };
});

export { _id__get as default };
//# sourceMappingURL=_id_.get.mjs.map

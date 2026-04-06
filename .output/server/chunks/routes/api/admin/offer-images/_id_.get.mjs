import { e as eventHandler, c as createError } from '../../../../_/nitro.mjs';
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

const _id__get = eventHandler(async (event) => {
  var _a;
  if (event.method !== "GET") {
    throw createError({ statusCode: 405, message: "Method not allowed" });
  }
  const imageId = (_a = event.context.params) == null ? void 0 : _a.id;
  if (!imageId) {
    throw createError({ statusCode: 400, message: "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D ID \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F" });
  }
  const db = getDB();
  const image = db.prepare("SELECT * FROM product_offer_images WHERE id = ?").get(parseInt(imageId));
  if (!image) {
    throw createError({ statusCode: 404, message: "\u0418\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E" });
  }
  event.node.res.setHeader("Content-Type", image.mimetype);
  return image.data;
});

export { _id__get as default };
//# sourceMappingURL=_id_.get.mjs.map

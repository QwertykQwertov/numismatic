import { e as eventHandler, c as createError } from '../../../_/nitro.mjs';
import { g as getDB } from '../../../_/index.mjs';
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

const _id_ = eventHandler(async (event) => {
  const url = event.path.split("/").pop();
  const id = url;
  if (!id || isNaN(parseInt(id))) {
    throw createError({ statusCode: 400, message: "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 ID \u0444\u0430\u0439\u043B\u0430" });
  }
  const db = getDB();
  const image = db.prepare("SELECT * FROM product_images WHERE id = ?").get(parseInt(id));
  if (!image) {
    throw createError({ statusCode: 404, message: "\u0424\u0430\u0439\u043B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D" });
  }
  event.node.res.setHeader("Content-Type", image.mimetype);
  event.node.res.setHeader("Cache-Control", "public, max-age=31536000");
  return image.data;
});

export { _id_ as default };
//# sourceMappingURL=_id_.mjs.map

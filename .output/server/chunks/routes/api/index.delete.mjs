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

const index_delete = eventHandler(async (event) => {
  if (event.method !== "DELETE") {
    throw createError({ statusCode: 405, message: "Method not allowed" });
  }
  const body = await readBody(event);
  const { id } = body;
  if (!id) {
    throw createError({ statusCode: 400, message: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 ID \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F" });
  }
  const db = getDB();
  const result = db.prepare("DELETE FROM product_images WHERE id = ?").run(parseInt(id));
  if (result.changes === 0) {
    throw createError({ statusCode: 404, message: "\u0418\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E" });
  }
  return { message: "\u0418\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u0443\u0434\u0430\u043B\u0435\u043D\u043E" };
});

export { index_delete as default };
//# sourceMappingURL=index.delete.mjs.map

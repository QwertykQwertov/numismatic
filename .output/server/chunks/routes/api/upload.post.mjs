import { e as eventHandler, c as createError, f as readMultipartFormData } from '../../_/nitro.mjs';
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

const upload_post = eventHandler(async (event) => {
  if (event.method !== "POST") {
    throw createError({ statusCode: 405, message: "Method not allowed" });
  }
  const formData = await readMultipartFormData(event);
  if (!formData) {
    throw createError({ statusCode: 400, message: "\u041D\u0435\u0442 \u0444\u0430\u0439\u043B\u043E\u0432 \u0434\u043B\u044F \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438" });
  }
  const db = getDB();
  const uploadedFiles = [];
  for (const item of formData) {
    if (item.data && item.filename) {
      const fileName = `${Date.now()}-${item.filename.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
      const mimetype = item.type || "application/octet-stream";
      const result = db.prepare(`
        INSERT INTO product_images (product_id, filename, mimetype, data)
        VALUES (NULL, ?, ?, ?)
      `).run(fileName, mimetype, item.data);
      uploadedFiles.push({
        id: result.lastInsertRowid,
        filename: fileName,
        mimetype
      });
    }
  }
  return { files: uploadedFiles };
});

export { upload_post as default };
//# sourceMappingURL=upload.post.mjs.map

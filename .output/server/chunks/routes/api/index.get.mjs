import { g as getDB } from '../../_/index.mjs';
import { e as eventHandler } from '../../_/nitro.mjs';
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

const index_get = eventHandler(() => {
  const db = getDB();
  const products = db.prepare("SELECT * FROM products ORDER BY id DESC").all() || [];
  return products.map((p) => {
    const images = db.prepare("SELECT id, filename, mimetype FROM product_images WHERE product_id = ?").all(p.id);
    return {
      ...p,
      images: images.map((img) => ({
        id: img.id,
        filename: img.filename,
        mimetype: img.mimetype
      })),
      isRare: !!p.isRare
    };
  });
});

export { index_get as default };
//# sourceMappingURL=index.get.mjs.map

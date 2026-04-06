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

const offers_get = eventHandler(async (event) => {
  if (event.method !== "GET") {
    throw createError({ statusCode: 405, message: "Method not allowed" });
  }
  const db = getDB();
  const offers = db.prepare(`
    SELECT * FROM product_offers
    ORDER BY created_at DESC
  `).all();
  const offersWithImages = offers.map((offer) => {
    const images = db.prepare(`
      SELECT id, filename, mimetype FROM product_offer_images
      WHERE offer_id = ?
    `).all(offer.id);
    return {
      ...offer,
      images: images.map((img) => ({
        id: img.id,
        filename: img.filename,
        mimetype: img.mimetype
      }))
    };
  });
  return offersWithImages;
});

export { offers_get as default };
//# sourceMappingURL=offers.get.mjs.map

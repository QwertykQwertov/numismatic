import process from 'node:process';globalThis._importMeta_=globalThis._importMeta_||{url:"file:///_entry.js",env:process.env};import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import { join, dirname } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { fileURLToPath } from 'url';

const __filename$1 = fileURLToPath(globalThis._importMeta_.url);
const __dirname$1 = dirname(__filename$1);
const dbPath = join(__dirname$1, "..", "..", "data", "numismatics.db");
const dataDir = dirname(dbPath);
if (!existsSync(dataDir)) {
  mkdirSync(dataDir, { recursive: true });
}
let db = null;
const getDB = () => {
  if (!db) {
    db = new Database(dbPath);
    db.pragma("journal_mode = WAL");
    db.pragma("foreign_keys = ON");
    initializeDB();
  }
  return db;
};
const initializeDB = () => {
  if (!db) return;
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      year TEXT,
      type TEXT NOT NULL,
      period TEXT,
      price INTEGER NOT NULL,
      condition TEXT,
      isRare INTEGER DEFAULT 0,
      seller TEXT,
      phone TEXT,
      email TEXT,
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  db.exec(`
    CREATE TABLE IF NOT EXISTS product_images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER NOT NULL,
      filename TEXT NOT NULL,
      mimetype TEXT NOT NULL,
      data BLOB NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
    )
  `);
  db.exec(`
    CREATE TABLE IF NOT EXISTS product_offers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      year TEXT,
      type TEXT NOT NULL,
      period TEXT,
      price INTEGER NOT NULL,
      condition TEXT,
      isRare INTEGER DEFAULT 0,
      seller_name TEXT,
      seller_phone TEXT,
      seller_email TEXT,
      description TEXT,
      images_count INTEGER DEFAULT 0,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  db.exec(`
    CREATE TABLE IF NOT EXISTS product_offer_images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      offer_id INTEGER NOT NULL,
      filename TEXT NOT NULL,
      mimetype TEXT NOT NULL,
      data BLOB NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (offer_id) REFERENCES product_offers(id) ON DELETE CASCADE
    )
  `);
  const offerCount = db.prepare("SELECT COUNT(*) as count FROM product_offers").get();
  if (offerCount.count === 0) {
    const offers = [
      { name: "2 \u0440\u0443\u0431\u043B\u044F 1992 \u0433\u043E\u0434\u0430 \u0421\u0435\u0440\u0435\u0431\u0440\u043E", year: "1992", type: "coin", period: "modern", price: 8e3, condition: "excellent", isRare: 0, seller_name: "\u0418\u0432\u0430\u043D \u041F\u0435\u0442\u0440\u043E\u0432", seller_phone: "+7 (900) 111-22-33", seller_email: "ivan@example.com", description: "\u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u044B\u0435 2 \u0440\u0443\u0431\u043B\u044F \u0432 \u043E\u0442\u043B\u0438\u0447\u043D\u043E\u043C \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0438, \u0432 \u043A\u0430\u043F\u0441\u0443\u043B\u0435", images_count: 2 },
      { name: "10 \u043C\u0430\u0440\u043E\u043A 1876 \u0433\u043E\u0434\u0430 \u0413\u0435\u0440\u043C\u0430\u043D\u0438\u044F", year: "1876", type: "coin", period: "foreign", price: 25e3, condition: "good", isRare: 0, seller_name: "\u041C\u0430\u0440\u0438\u044F \u0421\u043E\u043A\u043E\u043B\u043E\u0432\u0430", seller_phone: "+7 (911) 444-55-66", seller_email: "maria@example.com", description: "\u0417\u043E\u043B\u043E\u0442\u044B\u0435 10 \u043C\u0430\u0440\u043E\u043A \u041F\u0440\u0443\u0441\u0441\u0438\u0438, \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0441\u043B\u0435\u0434\u044B \u043E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u044F", images_count: 2 },
      { name: "5 \u0440\u0443\u0431\u043B\u0435\u0439 1909 \u0433\u043E\u0434\u0430", year: "1909", type: "banknote", period: "imperial", price: 35e3, condition: "fair", isRare: 1, seller_name: "\u0410\u043B\u0435\u043A\u0441\u0435\u0439 \u041A\u043E\u0437\u043B\u043E\u0432", seller_phone: "+7 (922) 777-88-99", seller_email: "alexey@example.com", description: "\u0411\u0430\u043D\u043A\u043D\u043E\u0442\u0430 5 \u0440\u0443\u0431\u043B\u0435\u0439 1909 \u0433\u043E\u0434\u0430, \u0435\u0441\u0442\u044C \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u043F\u043E\u0442\u0451\u0440\u0442\u043E\u0441\u0442\u0438", images_count: 2 }
    ];
    const offerStmt = db.prepare(`
      INSERT INTO product_offers (name, year, type, period, price, condition, isRare, seller_name, seller_phone, seller_email, description, images_count)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const imgStmt = db.prepare(`
      INSERT INTO product_offer_images (offer_id, filename, mimetype, data)
      VALUES (?, ?, ?, ?)
    `);
    const svgPlaceholder = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect fill="#f0f0f0" width="400" height="400"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" font-size="16">\u0418\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043B\u043E\u0442\u0430</text></svg>`);
    for (const o of offers) {
      const result = offerStmt.run(o.name, o.year, o.type, o.period, o.price, o.condition, o.isRare, o.seller_name, o.seller_phone, o.seller_email, o.description, o.images_count);
      const offerId = result.lastInsertRowid;
      for (let i = 0; i < o.images_count; i++) {
        imgStmt.run(offerId, `offer-${offerId}-image-${i + 1}.svg`, "image/svg+xml", svgPlaceholder);
      }
    }
    console.log("\u0414\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B \u0442\u0435\u0441\u0442\u043E\u0432\u044B\u0435 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F \u0442\u043E\u0432\u0430\u0440\u043E\u0432");
  }
  const productCount = db.prepare("SELECT COUNT(*) as count FROM products").get();
  if (productCount.count === 0) {
    const hashedPassword = bcrypt.hashSync("admin", 10);
    db.prepare("INSERT INTO users (username, password) VALUES (?, ?)").run("admin", hashedPassword);
    const products = [
      { name: "1 \u0440\u0443\u0431\u043B\u044C 1801 \u0433\u043E\u0434\u0430 \u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440 I", year: "1801", type: "coin", period: "imperial", price: 125e3, condition: "good", isRare: 1, seller: "\u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440 \u041F\u0435\u0442\u0440\u043E\u0432", description: "\u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u044B\u0439 \u0440\u0443\u0431\u043B\u044C \u0432\u0440\u0435\u043C\u0451\u043D \u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440\u0430 I" },
      { name: "10 \u0440\u0443\u0431\u043B\u0435\u0439 1909 \u0433\u043E\u0434\u0430 \u041D\u0438\u043A\u043E\u043B\u0430\u0439 II", year: "1909", type: "coin", period: "imperial", price: 89e3, condition: "excellent", isRare: 1, seller: "\u0415\u043B\u0435\u043D\u0430 \u0421\u043C\u0438\u0440\u043D\u043E\u0432\u0430", description: "\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0447\u0435\u0440\u0432\u043E\u043D\u0435\u0446 \u0432\u0440\u0435\u043C\u0451\u043D \u041D\u0438\u043A\u043E\u043B\u0430\u044F II" },
      { name: "50 \u0440\u0443\u0431\u043B\u0435\u0439 1899 \u0433\u043E\u0434\u0430", year: "1899", type: "banknote", period: "imperial", price: 45e3, condition: "fair", isRare: 0, seller: "\u0414\u043C\u0438\u0442\u0440\u0438\u0439 \u0412\u043E\u043B\u043A\u043E\u0432", description: "\u0411\u0430\u043D\u043A\u043D\u043E\u0442\u0430 50 \u0440\u0443\u0431\u043B\u0435\u0439 \u043E\u0431\u0440\u0430\u0437\u0446\u0430 1899 \u0433\u043E\u0434\u0430" },
      { name: "\u041F\u043E\u043B\u0442\u0438\u043D\u0430 1924 \u0433\u043E\u0434\u0430", year: "1924", type: "coin", period: "soviet", price: 32e3, condition: "good", isRare: 0, seller: "\u041C\u0430\u0440\u0438\u044F \u041A\u043E\u0437\u043B\u043E\u0432\u0430", description: "\u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u0430\u044F \u043F\u043E\u043B\u0442\u0438\u043D\u0430 1924 \u0433\u043E\u0434\u0430" },
      { name: "\u0427\u0435\u0440\u0432\u043E\u043D\u0435\u0446 1923 \u0433\u043E\u0434\u0430", year: "1923", type: "coin", period: "soviet", price: 78e3, condition: "excellent", isRare: 1, seller: "\u0421\u0435\u0440\u0433\u0435\u0439 \u0418\u0432\u0430\u043D\u043E\u0432", description: "\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0447\u0435\u0440\u0432\u043E\u043D\u0435\u0446 1923 \u0433\u043E\u0434\u0430" },
      { name: "3 \u0440\u0443\u0431\u043B\u044F 1992 \u0433\u043E\u0434\u0430", year: "1992", type: "coin", period: "modern", price: 5500, condition: "excellent", isRare: 0, seller: "\u0410\u043D\u043D\u0430 \u041D\u043E\u0432\u0438\u043A\u043E\u0432\u0430", description: "\u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u044B\u0435 3 \u0440\u0443\u0431\u043B\u044F 1992 \u0433\u043E\u0434\u0430" },
      { name: "1000 \u0440\u0443\u0431\u043B\u0435\u0439 1995 \u0433\u043E\u0434\u0430", year: "1995", type: "banknote", period: "modern", price: 2500, condition: "good", isRare: 0, seller: "\u041F\u0430\u0432\u0435\u043B \u041C\u043E\u0440\u043E\u0437\u043E\u0432", description: "\u0411\u0430\u043D\u043A\u043D\u043E\u0442\u0430 1000 \u0440\u0443\u0431\u043B\u0435\u0439 1995 \u0433\u043E\u0434\u0430" },
      { name: "5 \u043A\u043E\u043F\u0435\u0435\u043A 1764 \u0433\u043E\u0434\u0430 \u0415\u043A\u0430\u0442\u0435\u0440\u0438\u043D\u0430 II", year: "1764", type: "coin", period: "imperial", price: 156e3, condition: "fair", isRare: 1, seller: "\u0412\u0438\u043A\u0442\u043E\u0440 \u041E\u0440\u043B\u043E\u0432", description: "\u041C\u0435\u0434\u043D\u0430\u044F 5-\u043A\u043E\u043F\u0435\u0435\u0447\u043D\u0430\u044F \u043C\u043E\u043D\u0435\u0442\u0430 \u0432\u0440\u0435\u043C\u0451\u043D \u0415\u043A\u0430\u0442\u0435\u0440\u0438\u043D\u044B II" }
    ];
    const stmt = db.prepare(`
      INSERT INTO products (name, year, type, period, price, condition, isRare, seller, description)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const p of products) {
      const result = stmt.run(p.name, p.year, p.type, p.period, p.price, p.condition, p.isRare, p.seller, p.description);
      const productId = result.lastInsertRowid;
      const placeholderImages = [
        { filename: `placeholder-${productId}-1.svg`, mimetype: "image/svg+xml" },
        { filename: `placeholder-${productId}-2.svg`, mimetype: "image/svg+xml" }
      ];
      const imgStmt = db.prepare(`
        INSERT INTO product_images (product_id, filename, mimetype, data)
        VALUES (?, ?, ?, ?)
      `);
      for (const img of placeholderImages) {
        const svgData = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect fill="#f0f0f0" width="200" height="200"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" font-size="14">${p.name}</text></svg>`);
        imgStmt.run(productId, img.filename, img.mimetype, svgData);
      }
    }
    console.log("\u0411\u0430\u0437\u0430 \u0434\u0430\u043D\u043D\u044B\u0445 \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u0430 \u0442\u0435\u0441\u0442\u043E\u0432\u044B\u043C\u0438 \u0434\u0430\u043D\u043D\u044B\u043C\u0438");
  }
};

export { getDB as g };
//# sourceMappingURL=index.mjs.map

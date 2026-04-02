import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import { join, dirname } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { fileURLToPath } from 'url';

// Получаем директорию текущего файла (работает как в ESM, так и в CJS)
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Путь к базе данных относительно корня проекта (выходим из server/db/ в корень)
const dbPath = join(__dirname, '..', '..', 'data', 'numismatics.db');

// Гарантируем существование директории data
const dataDir = dirname(dbPath);
if (!existsSync(dataDir)) {
  mkdirSync(dataDir, { recursive: true });
}

let db: Database.Database | null = null;

export const getDB = () => {
  if (!db) {
    db = new Database(dbPath);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    initializeDB();
  }
  return db;
};

const initializeDB = () => {
  if (!db) return;

  // Таблица пользователей
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Таблица товаров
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

  // Таблица изображений товаров (хранение в base64)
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

  // Таблица предложенных товаров (от пользователей)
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

  // Таблица изображений предложенных товаров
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

  // Добавляем тестовые предложения
  const offerCount = db.prepare('SELECT COUNT(*) as count FROM product_offers').get() as { count: number };
  if (offerCount.count === 0) {
    const offers = [
      { name: '2 рубля 1992 года Серебро', year: '1992', type: 'coin', period: 'modern', price: 8000, condition: 'excellent', isRare: 0, seller_name: 'Иван Петров', seller_phone: '+7 (900) 111-22-33', seller_email: 'ivan@example.com', description: 'Серебряные 2 рубля в отличном состоянии, в капсуле', images_count: 2 },
      { name: '10 марок 1876 года Германия', year: '1876', type: 'coin', period: 'foreign', price: 25000, condition: 'good', isRare: 0, seller_name: 'Мария Соколова', seller_phone: '+7 (911) 444-55-66', seller_email: 'maria@example.com', description: 'Золотые 10 марок Пруссии, небольшие следы обращения', images_count: 2 },
      { name: '5 рублей 1909 года', year: '1909', type: 'banknote', period: 'imperial', price: 35000, condition: 'fair', isRare: 1, seller_name: 'Алексей Козлов', seller_phone: '+7 (922) 777-88-99', seller_email: 'alexey@example.com', description: 'Банкнота 5 рублей 1909 года, есть небольшие потёртости', images_count: 2 }
    ];

    const offerStmt = db.prepare(`
      INSERT INTO product_offers (name, year, type, period, price, condition, isRare, seller_name, seller_phone, seller_email, description, images_count)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const imgStmt = db.prepare(`
      INSERT INTO product_offer_images (offer_id, filename, mimetype, data)
      VALUES (?, ?, ?, ?)
    `);

    // SVG placeholder для изображений
    const svgPlaceholder = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect fill="#f0f0f0" width="400" height="400"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" font-size="16">Изображение лота</text></svg>`);

    for (const o of offers) {
      const result = offerStmt.run(o.name, o.year, o.type, o.period, o.price, o.condition, o.isRare, o.seller_name, o.seller_phone, o.seller_email, o.description, o.images_count);
      const offerId = result.lastInsertRowid as number;

      // Добавляем placeholder изображения
      for (let i = 0; i < o.images_count; i++) {
        imgStmt.run(offerId, `offer-${offerId}-image-${i + 1}.svg`, 'image/svg+xml', svgPlaceholder);
      }
    }

    console.log('Добавлены тестовые предложения товаров');
  }

  // Проверяем, есть ли данные
  const productCount = db.prepare('SELECT COUNT(*) as count FROM products').get() as { count: number };

  if (productCount.count === 0) {
    // Создаем пользователя admin
    const hashedPassword = bcrypt.hashSync('admin', 10);
    db.prepare('INSERT INTO users (username, password) VALUES (?, ?)').run('admin', hashedPassword);

    // Добавляем тестовые данные
    const products = [
      { name: '1 рубль 1801 года Александр I', year: '1801', type: 'coin', period: 'imperial', price: 125000, condition: 'good', isRare: 1, seller: 'Александр Петров', description: 'Серебряный рубль времён Александра I' },
      { name: '10 рублей 1909 года Николай II', year: '1909', type: 'coin', period: 'imperial', price: 89000, condition: 'excellent', isRare: 1, seller: 'Елена Смирнова', description: 'Золотой червонец времён Николая II' },
      { name: '50 рублей 1899 года', year: '1899', type: 'banknote', period: 'imperial', price: 45000, condition: 'fair', isRare: 0, seller: 'Дмитрий Волков', description: 'Банкнота 50 рублей образца 1899 года' },
      { name: 'Полтина 1924 года', year: '1924', type: 'coin', period: 'soviet', price: 32000, condition: 'good', isRare: 0, seller: 'Мария Козлова', description: 'Серебряная полтина 1924 года' },
      { name: 'Червонец 1923 года', year: '1923', type: 'coin', period: 'soviet', price: 78000, condition: 'excellent', isRare: 1, seller: 'Сергей Иванов', description: 'Золотой червонец 1923 года' },
      { name: '3 рубля 1992 года', year: '1992', type: 'coin', period: 'modern', price: 5500, condition: 'excellent', isRare: 0, seller: 'Анна Новикова', description: 'Серебряные 3 рубля 1992 года' },
      { name: '1000 рублей 1995 года', year: '1995', type: 'banknote', period: 'modern', price: 2500, condition: 'good', isRare: 0, seller: 'Павел Морозов', description: 'Банкнота 1000 рублей 1995 года' },
      { name: '5 копеек 1764 года Екатерина II', year: '1764', type: 'coin', period: 'imperial', price: 156000, condition: 'fair', isRare: 1, seller: 'Виктор Орлов', description: 'Медная 5-копеечная монета времён Екатерины II' }
    ];

    const stmt = db.prepare(`
      INSERT INTO products (name, year, type, period, price, condition, isRare, seller, description)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const p of products) {
      const result = stmt.run(p.name, p.year, p.type, p.period, p.price, p.condition, p.isRare, p.seller, p.description);
      const productId = result.lastInsertRowid as number;

      // Добавляем placeholder изображения для тестовых данных
      const placeholderImages = [
        { filename: `placeholder-${productId}-1.svg`, mimetype: 'image/svg+xml' },
        { filename: `placeholder-${productId}-2.svg`, mimetype: 'image/svg+xml' }
      ];

      const imgStmt = db.prepare(`
        INSERT INTO product_images (product_id, filename, mimetype, data)
        VALUES (?, ?, ?, ?)
      `);

      for (const img of placeholderImages) {
        // Пустой SVG placeholder
        const svgData = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect fill="#f0f0f0" width="200" height="200"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" font-size="14">${p.name}</text></svg>`);
        imgStmt.run(productId, img.filename, img.mimetype, svgData);
      }
    }

    console.log('База данных инициализирована тестовыми данными');
  }
};

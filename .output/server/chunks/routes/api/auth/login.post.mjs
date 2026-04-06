import { e as eventHandler, c as createError, r as readBody } from '../../../_/nitro.mjs';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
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
import 'path';
import 'fs';
import 'url';

const JWT_SECRET = process.env.JWT_SECRET || "numismatics-secret-key-change-in-production";
const login_post = eventHandler(async (event) => {
  if (event.method !== "POST") {
    throw createError({ statusCode: 405, message: "Method not allowed" });
  }
  const body = await readBody(event);
  const { username, password } = body;
  if (!username || !password) {
    throw createError({ statusCode: 400, message: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043B\u043E\u0433\u0438\u043D \u0438 \u043F\u0430\u0440\u043E\u043B\u044C" });
  }
  const db = getDB();
  const user = db.prepare("SELECT * FROM users WHERE username = ?").get(username);
  if (!user) {
    throw createError({ statusCode: 401, message: "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043B\u043E\u0433\u0438\u043D \u0438\u043B\u0438 \u043F\u0430\u0440\u043E\u043B\u044C" });
  }
  const isValid = bcrypt.compareSync(password, user.password);
  if (!isValid) {
    throw createError({ statusCode: 401, message: "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043B\u043E\u0433\u0438\u043D \u0438\u043B\u0438 \u043F\u0430\u0440\u043E\u043B\u044C" });
  }
  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: "24h" });
  return {
    token,
    user: {
      id: user.id,
      username: user.username
    }
  };
});

export { login_post as default };
//# sourceMappingURL=login.post.mjs.map

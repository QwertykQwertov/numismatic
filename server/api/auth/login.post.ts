import { H3Event, eventHandler, readBody, createError } from 'h3';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getDB } from '../../db';

const JWT_SECRET = process.env.JWT_SECRET || 'numismatics-secret-key-change-in-production';

// POST /api/auth/login - Вход в админку
export default eventHandler(async (event: H3Event) => {
  if (event.method !== 'POST') {
    throw createError({ statusCode: 405, message: 'Method not allowed' });
  }

  const body = await readBody(event);
  const { username, password } = body;

  if (!username || !password) {
    throw createError({ statusCode: 400, message: 'Введите логин и пароль' });
  }

  const db = getDB();
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username) as any;

  if (!user) {
    throw createError({ statusCode: 401, message: 'Неверный логин или пароль' });
  }

  const isValid = bcrypt.compareSync(password, user.password);

  if (!isValid) {
    throw createError({ statusCode: 401, message: 'Неверный логин или пароль' });
  }

  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '24h' });

  return {
    token,
    user: {
      id: user.id,
      username: user.username
    }
  };
});

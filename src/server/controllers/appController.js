import { NextResponse } from 'next/server';
import { findUser, createUser, saveProgress, addScore, leaderboard, customLessons, addLesson, adminStats, hash, makeToken, readToken, cleanUser } from '../../../lib/db';

export const dynamic = 'force-dynamic';
const json = (data, status = 200) => NextResponse.json(data, { status });
const isAdmin = (body) => body.adminKey && body.adminKey === (process.env.ADMIN_KEY || 'shika-admin');
const LEVELS = ['easy', 'medium', 'hard', 'very-hard'];

export async function GET() {
  try {
    const [board, lessons] = await Promise.all([leaderboard(), customLessons()]);
    return json({ leaderboard: board, customLessons: lessons.map(({ _id, ...l }) => l) });
  } catch (e) { return json({ error: e.message }, 500); }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { action } = body;
    if (action === 'signup') {
      const name = String(body.name || '').trim();
      const email = String(body.email || '').trim().toLowerCase();
      if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || String(body.password || '').length < 6)
        return json({ error: 'Enter your name, a valid email and a password of at least 6 characters.' }, 400);
      if (await findUser(email)) return json({ error: 'An account with this email already exists. Please log in.' }, 409);
      const role = process.env.ADMIN_EMAIL && email === process.env.ADMIN_EMAIL.toLowerCase() ? 'admin' : 'student';
      const user = await createUser({ name, email, password: hash(body.password), role, progress: {}, createdAt: Date.now() });
      return json({ user, token: makeToken(email) });
    }
    if (action === 'login') {
      const email = String(body.email || '').trim().toLowerCase();
      const user = await findUser(email);
      if (!user || user.password !== hash(body.password || '')) return json({ error: 'Invalid email or password.' }, 401);
      return json({ user: cleanUser(user), token: makeToken(email) });
    }
    if (action === 'me') {
      const email = readToken(body.token);
      const user = email && await findUser(email);
      return user ? json({ user: cleanUser(user) }) : json({ error: 'Session expired. Please log in again.' }, 401);
    }
    if (action === 'saveResult') {
      const { lessonId, lessonTitle, lang, wpm, accuracy, seconds } = body;
      const result = { wpm: Math.round(wpm), accuracy: Math.round(accuracy), seconds: Math.round(seconds), at: Date.now() };
      let progress = null;
      const email = readToken(body.token);
      const user = email && await findUser(email);
      if (user) progress = await saveProgress(email, lessonId, result);
      await addScore({ name: user ? user.name : (String(body.guestName || 'Guest').trim() || 'Guest'), ...result, lesson: lessonTitle, lang });
      return json({ ok: true, progress, leaderboard: await leaderboard() });
    }
    if (action === 'adminStats') {
      if (!isAdmin(body)) return json({ error: 'Wrong admin key.' }, 403);
      return json(await adminStats());
    }
    if (action === 'addLesson') {
      if (!isAdmin(body)) return json({ error: 'Wrong admin key.' }, 403);
      const { title, text, lang, level } = body.lesson || {};
      if (!title || !text) return json({ error: 'Lesson title and text are required.' }, 400);
      const lesson = { id: 'custom-' + Date.now(), title, text, lang: lang === 'bn' ? 'bn' : 'en', level: LEVELS.includes(level) ? level : 'easy', unit: 'Custom Lessons', keys: 'custom' };
      await addLesson(lesson);
      return json({ lesson });
    }
    return json({ error: 'Unknown action.' }, 400);
  } catch (e) { return json({ error: e.message }, 500); }
}

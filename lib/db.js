import { MongoClient } from 'mongodb';
import crypto from 'crypto';

// Uses MongoDB when MONGODB_URI is set (recommended for production).
// Without it, an in-memory store keeps the free demo fully working.
const seedScores = [
  { name: 'Abu Bin Naser', wpm: 72, accuracy: 97, lesson: 'Advanced Assessment', lang: 'en', at: Date.now() - 86400000 },
  { name: 'Fatima Rahman', wpm: 64, accuracy: 96, lesson: 'উন্নত মূল্যায়ন', lang: 'bn', at: Date.now() - 172800000 },
  { name: 'Tanvir Hasan', wpm: 58, accuracy: 94, lesson: 'Intermediate Review', lang: 'en', at: Date.now() - 259200000 },
  { name: 'Nusrat Jahan', wpm: 51, accuracy: 95, lesson: 'মধ্যম পর্যায়ের পুনরাবৃত্তি', lang: 'bn', at: Date.now() - 345600000 },
];
const mem = globalThis.__shikaMem || (globalThis.__shikaMem = { users: [], scores: [...seedScores], lessons: [] });
let clientPromise;

async function collections() {
  if (!process.env.MONGODB_URI) return null;
  if (!clientPromise) clientPromise = new MongoClient(process.env.MONGODB_URI).connect();
  const client = await clientPromise;
  const db = client.db(process.env.MONGODB_DB || 'shika_type_to_learn');
  return { users: db.collection('users'), scores: db.collection('scores'), lessons: db.collection('lessons') };
}

export const hash = (pw) => crypto.createHash('sha256').update(String(pw) + ':' + (process.env.AUTH_SECRET || 'shika-type-secret')).digest('hex');
export const makeToken = (email) => Buffer.from(email).toString('base64url') + '.' + hash(email).slice(0, 32);
export const readToken = (token) => {
  try {
    const [b64, sig] = String(token || '').split('.');
    const email = Buffer.from(b64, 'base64url').toString();
    return sig === hash(email).slice(0, 32) ? email : null;
  } catch { return null; }
};
const cleanUser = (u) => u && ({ name: u.name, email: u.email, role: u.role || 'student', progress: u.progress || {}, createdAt: u.createdAt });

export async function findUser(email) {
  const c = await collections();
  if (c) return c.users.findOne({ email });
  return mem.users.find((u) => u.email === email) || null;
}
export async function createUser(user) {
  const c = await collections();
  if (c) await c.users.insertOne(user); else mem.users.push(user);
  return cleanUser(user);
}
export async function saveProgress(email, lessonId, result) {
  const user = await findUser(email);
  if (!user) return null;
  const progress = { ...(user.progress || {}) };
  const prev = progress[lessonId];
  if (!prev || result.wpm > prev.wpm) progress[lessonId] = result;
  const c = await collections();
  if (c) await c.users.updateOne({ email }, { $set: { progress } });
  else user.progress = progress;
  return progress;
}
export async function addScore(score) {
  const c = await collections();
  if (c) await c.scores.insertOne(score); else mem.scores.push(score);
}
export async function leaderboard(limit = 20) {
  const c = await collections();
  let rows;
  if (c) rows = await c.scores.find({}).sort({ wpm: -1 }).limit(200).toArray();
  else rows = [...mem.scores].sort((a, b) => b.wpm - a.wpm);
  const best = new Map();
  for (const r of rows) if (!best.has(r.name) || r.wpm > best.get(r.name).wpm) best.set(r.name, r);
  return [...best.values()].sort((a, b) => b.wpm - a.wpm).slice(0, limit)
    .map(({ name, wpm, accuracy, lesson, lang, at }) => ({ name, wpm, accuracy, lesson, lang, at }));
}
export async function customLessons() {
  const c = await collections();
  if (c) return c.lessons.find({}).toArray();
  return mem.lessons;
}
export async function addLesson(lesson) {
  const c = await collections();
  if (c) await c.lessons.insertOne(lesson); else mem.lessons.push(lesson);
  return lesson;
}
export async function adminStats() {
  const c = await collections();
  if (c) {
    const [users, scores, lessons] = await Promise.all([
      c.users.find({}).project({ password: 0 }).toArray(),
      c.scores.countDocuments(), c.lessons.countDocuments(),
    ]);
    return { storage: 'MongoDB', users: users.map(cleanUser), totalScores: scores, customLessons: lessons };
  }
  return { storage: 'In-memory demo (set MONGODB_URI for MongoDB)', users: mem.users.map(cleanUser), totalScores: mem.scores.length, customLessons: mem.lessons.length };
}
export { cleanUser };

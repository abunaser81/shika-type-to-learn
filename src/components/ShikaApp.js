'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { LESSONS, LEVELS } from '../lib/lessons';
import AdminPanel from './home/AdminPanel';
import AuthModal from './home/AuthModal';
import HomeFooter from './home/HomeFooter';
import HomeHeader from './home/HomeHeader';
import HomeHero from './home/HomeHero';
import Leaderboard from './home/Leaderboard';
import LessonCatalog from './home/LessonCatalog';
import PracticePanel from './home/PracticePanel';

const api = async (body) => {
  const r = await fetch('/api/app', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const data = await r.json();
  if (!r.ok) throw new Error(data.error || 'Something went wrong');
  return data;
};
const chars = (s) => [...String(s)];

export default function Home() {
  const [lang, setLang] = useState('en');
  const [level, setLevel] = useState('easy');
  const [custom, setCustom] = useState([]);
  const [lesson, setLesson] = useState(LESSONS[0]);
  const [typed, setTyped] = useState('');
  const [started, setStarted] = useState(null);
  const [elapsed, setElapsed] = useState(0);
  const [result, setResult] = useState(null);
  const [progress, setProgress] = useState({});
  const [board, setBoard] = useState([]);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState('');
  const [authMode, setAuthMode] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [adminKey, setAdminKey] = useState('');
  const [admin, setAdmin] = useState(null);
  const [soundOn, setSoundOn] = useState(true);
  const [newLesson, setNewLesson] = useState({ title: '', text: '', lang: 'en', level: 'easy' });
  const inputRef = useRef(null);
  const audioRef = useRef(null);
  const allLessons = useMemo(() => [...LESSONS, ...custom], [custom]);
  const shown = allLessons.filter((l) => l.lang === lang && l.level === level);
  const target = chars(lesson.text);
  const typedChars = chars(typed);
  const correct = typedChars.filter((c, i) => c === target[i]).length;
  const accuracy = typedChars.length ? Math.round((correct / typedChars.length) * 100) : 100;
  const wpm = elapsed > 2 ? Math.round((correct / 5) / (elapsed / 60)) : 0;
  const doneCount = Object.keys(progress).filter((id) => allLessons.some((l) => l.id === id)).length;
  const avg = (k) => doneCount ? Math.round(Object.values(progress).reduce((a, p) => a + (p[k] || 0), 0) / Math.max(1, Object.keys(progress).length)) : 0;
  const minutes = Math.round(Object.values(progress).reduce((a, p) => a + (p.seconds || 0), 0) / 60);

  // --- Sound: key click, correct/wrong tones, spoken letter/word ---
  function tone(freq, dur = 0.07, type = 'sine', gain = 0.06, delay = 0) {
    if (!soundOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioRef.current) audioRef.current = new AC();
      const ctx = audioRef.current;
      if (ctx.state === 'suspended') ctx.resume();
      const t = ctx.currentTime + delay;
      const osc = ctx.createOscillator(); const g = ctx.createGain();
      osc.type = type; osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g); g.connect(ctx.destination); osc.start(t); osc.stop(t + dur + 0.02);
    } catch {}
  }
  function speak(text) {
    if (!soundOn || !text || typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lesson.lang === 'bn' ? 'bn-BD' : 'en-GB';
      u.rate = text.length === 1 ? 0.9 : 1.05;
      window.speechSynthesis.speak(u);
    } catch {}
  }
  function keySound(ch, isCorrect, word) {
    if (!soundOn) return;
    tone(1900, 0.03, 'square', 0.025); // key click
    if (isCorrect) tone(880, 0.08, 'sine', 0.05, 0.02); // correct ding
    else tone(170, 0.16, 'sawtooth', 0.06, 0.02); // wrong buzz
    if (word) speak(word); // spoken word when space is typed
    else if (/[A-Za-z0-9\u0980-\u09FF]/.test(ch)) speak(ch); // spoken letter
  }
  function toggleSound() {
    const next = !soundOn;
    setSoundOn(next);
    localStorage.setItem('shika-sound', next ? 'on' : 'off');
    if (!next && window.speechSynthesis) window.speechSynthesis.cancel();
    if (next) setTimeout(() => tone(880, 0.1, 'sine', 0.06), 30);
  }

  useEffect(() => {
    try {
      setProgress(JSON.parse(localStorage.getItem('shika-progress') || '{}'));
      if (localStorage.getItem('shika-sound') === 'off') setSoundOn(false);
      const t = localStorage.getItem('shika-token') || '';
      if (t) { setToken(t); api({ action: 'me', token: t }).then((d) => { setUser(d.user); if (d.user.progress) setProgress((p) => ({ ...p, ...d.user.progress })); }).catch(() => localStorage.removeItem('shika-token')); }
    } catch {}
    fetch('/api/app').then((r) => r.json()).then((d) => { setBoard(d.leaderboard || []); setCustom(d.customLessons || []); }).catch(() => {});
  }, []);
  useEffect(() => {
    if (!started || result) return;
    const id = setInterval(() => setElapsed((Date.now() - started) / 1000), 250);
    return () => clearInterval(id);
  }, [started, result]);

  function startLesson(l) {
    setLesson(l); setLang(l.lang); setLevel(l.level); setTyped(''); setStarted(null); setElapsed(0); setResult(null); setErr('');
    setTimeout(() => { document.getElementById('practice')?.scrollIntoView({ behavior: 'smooth' }); inputRef.current?.focus(); }, 50);
  }
  async function finish(finalTyped, seconds) {
    const tc = chars(finalTyped);
    const ok = tc.filter((c, i) => c === target[i]).length;
    const res = { wpm: Math.max(1, Math.round((ok / 5) / (Math.max(seconds, 1) / 60))), accuracy: Math.round((ok / tc.length) * 100), seconds: Math.round(seconds) };
    setResult(res);
    tone(880, 0.12, 'sine', 0.06); tone(1175, 0.14, 'sine', 0.06, 0.12); tone(1568, 0.2, 'sine', 0.06, 0.24);
    setTimeout(() => speak(lesson.lang === 'bn' ? 'পাঠ শেষ হয়েছে। খুব ভালো!' : 'Lesson complete. Well done!'), 450);
    setProgress((p) => {
      const next = { ...p };
      if (!next[lesson.id] || res.wpm > next[lesson.id].wpm) next[lesson.id] = { ...res, at: Date.now() };
      localStorage.setItem('shika-progress', JSON.stringify(next));
      return next;
    });
    try {
      const d = await api({ action: 'saveResult', token, guestName: user?.name || 'Guest', lessonId: lesson.id, lessonTitle: lesson.title, lang: lesson.lang, ...res });
      if (d.leaderboard) setBoard(d.leaderboard);
      if (d.progress) setProgress((p) => ({ ...p, ...d.progress }));
    } catch {}
  }
  function onType(e) {
    if (result) return;
    const value = chars(e.target.value).slice(0, target.length).join('');
    const vc = chars(value);
    if (vc.length > typedChars.length) {
      const i = vc.length - 1; const ch = vc[i];
      let word = '';
      if (ch === ' ') { const before = target.slice(0, i).join(''); word = before.split(' ').pop() || ''; }
      keySound(ch, ch === target[i], word);
    }
    if (!started && value) setStarted(Date.now());
    setTyped(value);
    if (vc.length >= target.length) finish(value, started ? (Date.now() - started) / 1000 : 1);
  }
  async function submitAuth(e) {
    e.preventDefault(); setErr('');
    try {
      const d = await api({ action: authMode, ...form });
      setUser(d.user); setToken(d.token); localStorage.setItem('shika-token', d.token);
      if (d.user.progress) setProgress((p) => ({ ...p, ...d.user.progress }));
      setAuthMode(null); setMsg('Welcome, ' + d.user.name + '! Your progress will now be saved to your account.');
    } catch (ex) { setErr(ex.message); }
  }
  function logout() { setUser(null); setToken(''); localStorage.removeItem('shika-token'); setMsg('You have been logged out.'); }
  async function loadAdmin(e) {
    e.preventDefault(); setErr('');
    try { setAdmin(await api({ action: 'adminStats', adminKey })); } catch (ex) { setErr(ex.message); }
  }
  async function addLesson(e) {
    e.preventDefault(); setErr('');
    try {
      const d = await api({ action: 'addLesson', adminKey, lesson: newLesson });
      setCustom((c) => [...c, d.lesson]); setNewLesson({ title: '', text: '', lang: 'en', level: 'easy' });
      setMsg('Lesson added: ' + d.lesson.title);
    } catch (ex) { setErr(ex.message); }
  }
  const nextChar = (target[typedChars.length] || '').toLowerCase();
  const soundBtn = <button className="btn ghost" onClick={toggleSound} aria-pressed={soundOn} title="Toggle key sounds and spoken letters">{soundOn ? '🔊 Sound On' : '🔇 Muted'}</button>;

  return (
    <div>
      <HomeHeader user={user} soundBtn={soundBtn} onLogout={logout} onOpenAuth={() => setAuthMode('login')} />

      <HomeHero user={user} onOpenAuth={setAuthMode} lessonCount={allLessons.length} average={avg} doneCount={doneCount} minutes={minutes} />

      <main className="wrap">
        {msg && <p className="okmsg">{msg}</p>}{err && <p className="err">{err}</p>}
        <LessonCatalog lang={lang} setLang={setLang} level={level} setLevel={setLevel} allLessons={allLessons} progress={progress} shown={shown} startLesson={startLesson}>
          <PracticePanel lesson={lesson} soundBtn={soundBtn} soundOn={soundOn} startLesson={startLesson} inputRef={inputRef} target={target} typedChars={typedChars} typed={typed} onType={onType} result={result} wpm={wpm} accuracy={accuracy} elapsed={elapsed} user={user} allLessons={allLessons} nextChar={nextChar} />
        </LessonCatalog>

        <div className="grid2">
          <Leaderboard board={board} />

          <AdminPanel loadAdmin={loadAdmin} adminKey={adminKey} setAdminKey={setAdminKey} admin={admin} newLesson={newLesson} setNewLesson={setNewLesson} addLesson={addLesson} />
        </div>
      </main>

      <HomeFooter />

      <AuthModal authMode={authMode} setAuthMode={setAuthMode} err={err} form={form} setForm={setForm} submitAuth={submitAuth} />
    </div>
  );
}

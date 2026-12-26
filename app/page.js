'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { LESSONS, LEVELS, KEYBOARDS } from '../lib/lessons';

const api = async (body) => {
  const r = await fetch('/api/app', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const data = await r.json();
  if (!r.ok) throw new Error(data.error || 'Something went wrong');
  return data;
};
const chars = (s) => [...String(s)];

export default function Home() {
  const [lang, setLang] = useState('en');
  const [level, setLevel] = useState('beginner');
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
  const [newLesson, setNewLesson] = useState({ title: '', text: '', lang: 'en', level: 'beginner' });
  const inputRef = useRef(null);
  const allLessons = useMemo(() => [...LESSONS, ...custom], [custom]);
  const shown = allLessons.filter((l) => l.lang === lang && l.level === level);
  const target = chars(lesson.text);
  const typedChars = chars(typed);
  const correct = typedChars.filter((c, i) => c === target[i]).length;
  const accuracy = typedChars.length ? Math.round((correct / typedChars.length) * 100) : 100;
  const wpm = elapsed > 2 ? Math.round((correct / 5) / (elapsed / 60)) : 0;
  const doneCount = Object.keys(progress).length;
  const avg = (k) => doneCount ? Math.round(Object.values(progress).reduce((a, p) => a + (p[k] || 0), 0) / doneCount) : 0;
  const minutes = Math.round(Object.values(progress).reduce((a, p) => a + (p.seconds || 0), 0) / 60);

  useEffect(() => {
    try {
      setProgress(JSON.parse(localStorage.getItem('shika-progress') || '{}'));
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
    let value = chars(e.target.value).slice(0, target.length).join('');
    if (!started && value) setStarted(Date.now());
    setTyped(value);
    if (chars(value).length >= target.length) finish(value, started ? (Date.now() - started) / 1000 : 1);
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
      setCustom((c) => [...c, d.lesson]); setNewLesson({ title: '', text: '', lang: 'en', level: 'beginner' });
      setMsg('Lesson added: ' + d.lesson.title);
    } catch (ex) { setErr(ex.message); }
  }
  const nextChar = (target[typedChars.length] || '').toLowerCase();
  const units = [...new Set(shown.map((l) => l.unit))];

  return (
    <div>
      <header className="topbar"><div className="topbar-in">
        <a className="logo" href="#top">shika<span>type</span></a>
        <nav className="nav"><a href="#lessons">Lessons</a><a href="#practice">Practice</a><a href="#leaderboard">Leaderboard</a><a href="#admin">Admin</a></nav>
        {user ? <><span>👋 {user.name}</span><button className="btn ghost" onClick={logout}>Log Out</button></>
          : <><button className="btn ghost" onClick={() => setAuthMode('login')}>Log In</button><button className="btn" onClick={() => setAuthMode('signup')}>Sign Up Free!</button></>}
      </div></header>

      <section className="hero" id="top"><div className="hero-in">
        <div><h1>Shika Type to Learn</h1>
          <p>Learn to type free in <b>English</b> and <b>বাংলা</b>. Beginner, intermediate and advanced lessons with keyboard practice, progress tracking and a friendly leaderboard — no payment, ever.</p>
          <div className="row"><a className="btn" href="#lessons">Start Learning →</a>{!user && <button className="btn ghost" onClick={() => setAuthMode('signup')}>Create Free Account</button>}</div>
        </div>
        <div className="hero-card"><h3>Your Progress</h3><div className="stats">
          <div className="stat"><b>{avg('wpm') || '--'}</b><small>Average Speed (WPM)</small></div>
          <div className="stat"><b>{doneCount ? avg('accuracy') + '%' : '--'}</b><small>Average Accuracy</small></div>
          <div className="stat"><b>{doneCount}/{allLessons.length}</b><small>Lessons Done</small></div>
        </div><p className="muted">⚡ Daily goal: {minutes} / 15 minutes of typing</p>
        <div className="progress"><i style={{ width: Math.min(100, (minutes / 15) * 100) + '%' }} /></div></div>
      </div></section>

      <main className="wrap">
        {msg && <p className="okmsg">{msg}</p>}{err && <p className="err">{err}</p>}
        <div className="layout" id="lessons">
          <aside>
            <div className="panel"><h2>Learn to Type</h2>
              <div className="seg" style={{ marginBottom: 12 }}>
                <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>🇬🇧 English</button>
                <button className={lang === 'bn' ? 'active' : ''} onClick={() => setLang('bn')}>🇧🇩 বাংলা</button>
              </div>
              {LEVELS.map((lv) => (
                <button key={lv.id} className={'side-tab' + (level === lv.id ? ' active' : '')} onClick={() => setLevel(lv.id)}>
                  {lv.label}<small>{lv.hint} · {allLessons.filter((l) => l.lang === lang && l.level === lv.id && progress[l.id]).length}/{allLessons.filter((l) => l.lang === lang && l.level === lv.id).length} complete</small>
                </button>))}
            </div>
            <div className="panel"><h3>Typing Practice</h3><p className="muted">Reinforcement, stories and assessments are built into the lesson path. Finish a lesson to unlock your best score on the leaderboard.</p>
              <button className="btn teal" onClick={() => startLesson(shown.find((l) => !progress[l.id]) || shown[0])}>Continue {LEVELS.find((l) => l.id === level).label} →</button></div>
          </aside>

          <section>
            <div className="panel">
              <div className="row"><h2 style={{ margin: 0 }}>{lang === 'bn' ? 'বাংলা' : 'English'} · {LEVELS.find((l) => l.id === level).label}</h2><span className="spacer" />
              <span className="muted">{shown.filter((l) => progress[l.id]).length}/{shown.length} complete</span></div>
              <div className="progress" style={{ margin: '14px 0' }}><i style={{ width: (shown.length ? (shown.filter((l) => progress[l.id]).length / shown.length) * 100 : 0) + '%' }} /></div>
              {units.map((unit) => <div key={unit}><h3>{unit}</h3>
                {shown.filter((l) => l.unit === unit).map((l) => { const i = shown.indexOf(l); const p = progress[l.id]; return (
                  <div className={'lesson' + (p ? ' done' : '')} key={l.id}>
                    <div className="num">{p ? '✓' : i + 1}</div>
                    <div><h4>{l.title}</h4><p>Keys: {l.keys}{p ? ' · Best ' + p.wpm + ' WPM · ' + p.accuracy + '% accuracy' : ''}</p></div>
                    <button className="btn teal" onClick={() => startLesson(l)}>{p ? 'Practise Again' : 'Start'}</button>
                  </div>); })}
              </div>)}
            </div>

            <div className="panel" id="practice">
              <div className="row"><h2 style={{ margin: 0 }}>⌨️ {lesson.title}</h2><span className="spacer" /><button className="btn" onClick={() => startLesson(lesson)}>↻ Restart</button></div>
              <p className="muted">Click the box below and type the text. Keep your fingers on the home row and look at the screen, not the keyboard.</p>
              <div className="typing-text" onClick={() => inputRef.current?.focus()}>
                {target.map((c, i) => <span key={i} className={i < typedChars.length ? (typedChars[i] === c ? 'ok' : 'bad') : i === typedChars.length ? 'cur' : ''}>{c}</span>)}
              </div>
              <input ref={inputRef} className="typing-input" value={typed} onChange={onType} placeholder={lesson.lang === 'bn' ? 'এখানে টাইপ করুন…' : 'Start typing here…'} autoComplete="off" autoCapitalize="off" spellCheck="false" />
              <div className="metrics">
                <div className="metric"><b>{result ? result.wpm : wpm}</b><small>Speed (WPM)</small></div>
                <div className="metric"><b>{accuracy}%</b><small>Accuracy</small></div>
                <div className="metric"><b>{Math.floor(elapsed / 60)}:{String(Math.floor(elapsed % 60)).padStart(2, '0')}</b><small>Time</small></div>
                <div className="metric"><b>{Math.round((typedChars.length / target.length) * 100)}%</b><small>Complete</small></div>
              </div>
              <div className="progress"><i style={{ width: (typedChars.length / target.length) * 100 + '%' }} /></div>
              {result && <div className="okmsg" style={{ marginTop: 16 }}>🎉 Lesson complete! {result.wpm} WPM with {result.accuracy}% accuracy in {result.seconds}s. {user ? 'Saved to your account.' : 'Sign up free to save progress across devices.'}
                <div className="row" style={{ marginTop: 10 }}><button className="btn teal" onClick={() => { const list = allLessons.filter((l) => l.lang === lesson.lang && l.level === lesson.level); const n = list[list.indexOf(lesson) + 1]; if (n) startLesson(n); }}>Next Lesson →</button></div></div>}
              <div className="keyboard">
                {(KEYBOARDS[lesson.lang] || KEYBOARDS.en).map((row, ri) => <div className="krow" key={ri}>{row.map((k) => <div key={k} className={'key' + (nextChar === k ? ' next' : '')}>{k}</div>)}</div>)}
                <div className="krow"><div className={'key space' + (nextChar === ' ' ? ' next' : '')}>space</div></div>
              </div>
            </div>
          </section>
        </div>

        <div className="grid2">
          <section className="panel" id="leaderboard"><h2>🏆 Leaderboard</h2>
            {board.length ? <table><thead><tr><th>#</th><th>Student</th><th>WPM</th><th>Accuracy</th><th>Lesson</th></tr></thead>
              <tbody>{board.map((r, i) => <tr key={i}><td className="rank">{i + 1}</td><td>{r.name}</td><td><b>{r.wpm}</b></td><td>{r.accuracy}%</td><td>{r.lesson}</td></tr>)}</tbody></table>
              : <p className="muted">No scores yet — finish a lesson to be first!</p>}
          </section>

          <section className="panel" id="admin"><h2>🛠️ Admin</h2>
            <p className="muted">Site owners: enter the admin key (set <code>ADMIN_KEY</code> in Vercel; demo default <code>shika-admin</code>) to view students and add lessons.</p>
            <form onSubmit={loadAdmin}><div className="field"><label>Admin key</label><input type="password" value={adminKey} onChange={(e) => setAdminKey(e.target.value)} placeholder="Admin key" /></div>
            <button className="btn teal">Open Admin Panel</button></form>
            {admin && <div style={{ marginTop: 16 }}><p><b>Storage:</b> {admin.storage}<br /><b>Students:</b> {admin.users.length} · <b>Scores:</b> {admin.totalScores} · <b>Custom lessons:</b> {admin.customLessons}</p>
              {admin.users.length > 0 && <table><thead><tr><th>Name</th><th>Email</th><th>Lessons</th></tr></thead><tbody>{admin.users.map((u, i) => <tr key={i}><td>{u.name}</td><td>{u.email}</td><td>{Object.keys(u.progress || {}).length}</td></tr>)}</tbody></table>}
              <h3>Add a lesson</h3><form onSubmit={addLesson}>
                <div className="field"><label>Title</label><input value={newLesson.title} onChange={(e) => setNewLesson({ ...newLesson, title: e.target.value })} required /></div>
                <div className="field"><label>Text to type</label><textarea rows="3" value={newLesson.text} onChange={(e) => setNewLesson({ ...newLesson, text: e.target.value })} required /></div>
                <div className="row"><select value={newLesson.lang} onChange={(e) => setNewLesson({ ...newLesson, lang: e.target.value })}><option value="en">English</option><option value="bn">বাংলা</option></select>
                <select value={newLesson.level} onChange={(e) => setNewLesson({ ...newLesson, level: e.target.value })}><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select>
                <button className="btn">Add Lesson</button></div></form></div>}
          </section>
        </div>
      </main>

      <footer className="footer"><p><b>Shika Type to Learn</b> — free Bangla & English typing lessons for everyone.</p><p>© {new Date().getFullYear()} <b>Abu Bin Naser</b>. All rights reserved.</p></footer>

      {authMode && <div className="modal-bg" onClick={() => setAuthMode(null)}><div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{authMode === 'signup' ? 'Create Free Account' : 'Log In'}</h2>
        <p className="muted">Save your progress, scores and leaderboard place.</p>{err && <p className="err">{err}</p>}
        <form onSubmit={submitAuth}>
          {authMode === 'signup' && <div className="field"><label>Your name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>}
          <div className="field"><label>Email</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
          <div className="field"><label>Password</label><input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /></div>
          <button className="btn teal" style={{ width: '100%' }}>{authMode === 'signup' ? 'Sign Up Free' : 'Log In'}</button>
        </form>
        <p className="muted">{authMode === 'signup' ? 'Already have an account? ' : 'New here? '}<a href="#" onClick={(e) => { e.preventDefault(); setAuthMode(authMode === 'signup' ? 'login' : 'signup'); }}><b>{authMode === 'signup' ? 'Log in' : 'Sign up free'}</b></a></p>
      </div></div>}
    </div>
  );
}

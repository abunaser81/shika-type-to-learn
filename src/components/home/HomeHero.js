export default function HomeHero({ user, onOpenAuth, lessonCount, average, doneCount, minutes }) {
  return (
    <section className="hero" id="top"><div className="hero-in">
      <div><h1>Shika Type to Learn</h1>
        <p>Learn to type free in <b>English</b> and <b>বাংলা</b> with {lessonCount} lessons: Easy, Medium, Hard and Very Hard, with keyboard practice, sound, progress tracking and a friendly leaderboard — no payment, ever.</p>
        <div className="row"><a className="btn" href="#lessons">Start Learning →</a>{!user && <button className="btn ghost" onClick={() => onOpenAuth('signup')}>Create Free Account</button>}</div>
      </div>
      <div className="hero-card"><h3>Your Progress</h3><div className="stats">
        <div className="stat"><b>{average('wpm') || '--'}</b><small>Average Speed (WPM)</small></div>
        <div className="stat"><b>{doneCount ? average('accuracy') + '%' : '--'}</b><small>Average Accuracy</small></div>
        <div className="stat"><b>{doneCount}/{lessonCount}</b><small>Lessons Done</small></div>
      </div><p className="muted">⚡ Daily goal: {minutes} / 15 minutes of typing</p>
      <div className="progress"><i style={{ width: Math.min(100, (minutes / 15) * 100) + '%' }} /></div></div>
    </div></section>
  );
}

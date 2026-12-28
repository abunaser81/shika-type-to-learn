import { KEYBOARDS } from '../../lib/lessons';
import GrammarLesson from '../GrammarLesson';

export default function PracticePanel({ lesson, soundBtn, soundOn, startLesson, inputRef, target, typedChars, typed, onType, result, wpm, accuracy, elapsed, user, allLessons, nextChar }) {
  return (
    <div className="panel" id="practice">
      <div className="row"><h2 style={{ margin: 0 }}>⌨️ {lesson.title}</h2><span className="spacer" />{soundBtn}<button className="btn" onClick={() => startLesson(lesson)}>↻ Restart</button></div>
      <p className="muted">Click the box below and type the text. {soundOn ? 'You will hear a key click, a ding for correct letters, a buzz for mistakes, and each letter and word spoken aloud.' : 'Sound is muted — turn it on to hear key clicks and spoken letters.'}</p>
      {lesson.level === 'grammar' && <GrammarLesson lesson={lesson} typed={typed} elapsed={elapsed} soundOn={soundOn} onRestart={() => startLesson(lesson)} onNext={() => { const list = allLessons.filter((l) => l.lang === lesson.lang && l.level === lesson.level); const n = list[list.indexOf(lesson) + 1]; if (n) startLesson(n); }} />}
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
  );
}

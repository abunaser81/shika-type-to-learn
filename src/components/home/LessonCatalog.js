import { LEVELS } from '../../lib/lessons';

export default function LessonCatalog({ lang, setLang, level, setLevel, allLessons, progress, shown, startLesson, children }) {
  return (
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
        <div className="panel"><h3>Typing Practice</h3><p className="muted">{allLessons.length} proper-sentence lessons in English and Bangla. Finish a lesson to unlock your best score on the leaderboard.</p>
          <button className="btn teal" onClick={() => startLesson(shown.find((l) => !progress[l.id]) || shown[0])}>Continue {LEVELS.find((l) => l.id === level)?.label} →</button></div>
      </aside>

      <section>
        <div className="panel">
          <div className="row"><h2 style={{ margin: 0 }}>{lang === 'bn' ? 'বাংলা' : 'English'} · {LEVELS.find((l) => l.id === level)?.label}</h2><span className="spacer" />
          <span className="muted">{shown.filter((l) => progress[l.id]).length}/{shown.length} complete</span></div>
          <div className="progress" style={{ margin: '14px 0' }}><i style={{ width: (shown.length ? (shown.filter((l) => progress[l.id]).length / shown.length) * 100 : 0) + '%' }} /></div>
          {[...new Set(shown.map((l) => l.unit))].map((unit) => <div key={unit}><h3>{unit}</h3>
            {shown.filter((l) => l.unit === unit).map((l) => { const i = shown.indexOf(l); const p = progress[l.id]; return (
              <div className={'lesson' + (p ? ' done' : '')} key={l.id}>
                <div className="num">{p ? '✓' : i + 1}</div>
                <div><h4>{l.title}</h4><p>Focus: {l.keys}{p ? ' · Best ' + p.wpm + ' WPM · ' + p.accuracy + '% accuracy' : ''}</p></div>
                <button className="btn teal" onClick={() => startLesson(l)}>{p ? 'Practise Again' : 'Start'}</button>
              </div>); })}
          </div>)}
        </div>
        {children}
      </section>
    </div>
  );
}

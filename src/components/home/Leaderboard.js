export default function Leaderboard({ board }) {
  return (
    <section className="panel" id="leaderboard"><h2>🏆 Leaderboard</h2>
      {board.length ? <table><thead><tr><th>#</th><th>Student</th><th>WPM</th><th>Accuracy</th><th>Lesson</th></tr></thead>
        <tbody>{board.map((r, i) => <tr key={i}><td className="rank">{i + 1}</td><td>{r.name}</td><td><b>{r.wpm}</b></td><td>{r.accuracy}%</td><td>{r.lesson}</td></tr>)}</tbody></table>
        : <p className="muted">No scores yet — finish a lesson to be first!</p>}
    </section>
  );
}

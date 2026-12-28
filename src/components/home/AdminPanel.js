export default function AdminPanel({ loadAdmin, adminKey, setAdminKey, admin, newLesson, setNewLesson, addLesson }) {
  return (
    <section className="panel" id="admin"><h2>🛠️ Admin</h2>
      <p className="muted">Site owners: enter the admin key (set <code>ADMIN_KEY</code> in Vercel) to view students and add lessons.</p>
      <form onSubmit={loadAdmin}><div className="field"><label>Admin key</label><input type="password" value={adminKey} onChange={(e) => setAdminKey(e.target.value)} placeholder="Admin key" /></div>
      <button className="btn teal">Open Admin Panel</button></form>
      {admin && <div style={{ marginTop: 16 }}><p><b>Storage:</b> {admin.storage}<br /><b>Students:</b> {admin.users.length} · <b>Scores:</b> {admin.totalScores} · <b>Custom lessons:</b> {admin.customLessons}</p>
        {admin.users.length > 0 && <table><thead><tr><th>Name</th><th>Email</th><th>Lessons</th></tr></thead><tbody>{admin.users.map((u, i) => <tr key={i}><td>{u.name}</td><td>{u.email}</td><td>{Object.keys(u.progress || {}).length}</td></tr>)}</tbody></table>}
        <h3>Add a lesson</h3><form onSubmit={addLesson}>
          <div className="field"><label>Title</label><input value={newLesson.title} onChange={(e) => setNewLesson({ ...newLesson, title: e.target.value })} required /></div>
          <div className="field"><label>Text to type</label><textarea rows="3" value={newLesson.text} onChange={(e) => setNewLesson({ ...newLesson, text: e.target.value })} required /></div>
          <div className="row"><select value={newLesson.lang} onChange={(e) => setNewLesson({ ...newLesson, lang: e.target.value })}><option value="en">English</option><option value="bn">বাংলা</option></select>
          <select value={newLesson.level} onChange={(e) => setNewLesson({ ...newLesson, level: e.target.value })}><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option><option value="very-hard">Very Hard</option></select>
          <button className="btn">Add Lesson</button></div></form></div>}
    </section>
  );
}

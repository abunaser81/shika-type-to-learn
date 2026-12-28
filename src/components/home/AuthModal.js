export default function AuthModal({ authMode, setAuthMode, err, form, setForm, submitAuth }) {
  return authMode && <div className="modal-bg" onClick={() => setAuthMode(null)}><div className="modal" onClick={(e) => e.stopPropagation()}>
    <h2>{authMode === 'signup' ? 'Create Free Account' : 'Log In'}</h2>
    <p className="muted">Save your progress, scores and leaderboard place.</p>{err && <p className="err">{err}</p>}
    <form onSubmit={submitAuth}>
      {authMode === 'signup' && <div className="field"><label>Your name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>}
      <div className="field"><label>Email</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
      <div className="field"><label>Password</label><input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /></div>
      <button className="btn teal" style={{ width: '100%' }}>{authMode === 'signup' ? 'Sign Up Free' : 'Log In'}</button>
    </form>
    <p className="muted">{authMode === 'signup' ? 'Already have an account? ' : 'New here? '}<a href="#" onClick={(e) => { e.preventDefault(); setAuthMode(authMode === 'signup' ? 'login' : 'signup'); }}><b>{authMode === 'signup' ? 'Log in' : 'Sign up free'}</b></a></p>
  </div></div>;
}

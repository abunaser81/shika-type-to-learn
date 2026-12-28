export default function HomeHeader({ user, soundBtn, onLogout, onOpenAuth }) {
  return (
    <header className="topbar"><div className="topbar-in">
      <a className="logo" href="#top">shika<span>type</span></a>
      <nav className="nav"><a href="#lessons">Lessons</a><a href="#practice">Practice</a><a href="#leaderboard">Leaderboard</a>{user&&<a href="#admin">Admin</a>}</nav>
      {soundBtn}
      {user ? <><span>👋 {user.name}</span><button className="btn ghost" onClick={onLogout}>Log Out</button></>
        : <button className="btn" onClick={onOpenAuth}>Login</button>}
    </div></header>
  );
}

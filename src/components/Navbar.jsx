
function Navbar({ activePage }) {
  return (
    <header className="navbar">
      <h3>{activePage}</h3>

      <div className="navbar-right">
        <span>My Workspace</span>
        <div className="profile-circle">JT</div>
      </div>
    </header>
  );
}

export default Navbar;
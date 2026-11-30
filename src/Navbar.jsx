 
function Navbar({ search, setSearch }) {
  return (
    <nav className="navbar">

      <div className="logo">StreamVibe</div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Movies</li>
        <li>TV Shows</li>
        <li>My List</li>
      </ul>

      <div className="nav-right">
        <input
          type="text"
          placeholder="Search shows..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="profile-btn">
          Profile
        </button>
      </div>

    </nav>
  );
}

export default Navbar;

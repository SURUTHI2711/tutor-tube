import { Link } from "react-router-dom";

function Navbar({ toggleTheme, handleLogout }) {
  return (
    <nav className="navbar">
      {/* Left side - Logo & Navigation */}
      <div className="nav-left">
        <span className="logo">🎓 TutorTube</span>
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/my-learning">My Learning</Link>
        <Link to="/saved">Saved</Link>

        {/* Theme Toggle */}
        <button className="theme-btn" onClick={toggleTheme}>
          🌙 / ☀️
        </button>
      </div>

      {/* Right side - Logout Button */}
      <div className="nav-right">
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;

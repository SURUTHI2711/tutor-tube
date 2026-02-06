import { Link } from "react-router-dom";
import { useState } from "react";

function Sidebar({ toggleTheme }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Menu Button */}
      <button className="menu-btn" onClick={() => setOpen(!open)}>
        ☰
      </button>

      {/* Sidebar */}
      <div className={`sidebar ${open ? "open" : ""}`}>
        <button className="close-btn" onClick={() => setOpen(false)}>
          ❌
        </button>

        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/courses" onClick={() => setOpen(false)}>Courses</Link>
        <Link to="/my-learning" onClick={() => setOpen(false)}>My Learning</Link>
        <Link to="/saved" onClick={() => setOpen(false)}>Saved Courses</Link>

        <button className="theme-btn" onClick={toggleTheme}>
          🌙 / ☀️
        </button>
      </div>
    </>
  );
}

export default Sidebar;

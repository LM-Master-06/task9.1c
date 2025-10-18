import { Link } from "react-router-dom";
import "./Navbar.css";

function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">DEV@Deakin</div>
      <input className="navbar-search" type="text" placeholder="Search..." />
      <div className="navbar-links">
        <Link to="#" className="navbar-link">
          Post
        </Link>
        <Link to="/login" className="navbar-link">
          Login
        </Link>
      </div>
    </nav>
  );
}

export default NavBar;

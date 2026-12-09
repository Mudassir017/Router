import { NavLink } from "react-router-dom";

function Navbar() {
  const navStyle = {
    backgroundColor: "#1f2937",
    padding: "12px 24px",
  };

  const listStyle = {
    display: "flex",
    gap: "24px",
    listStyle: "none",
    margin: 0,
    padding: 0,
  };

  const linkStyle = {
    color: "#ffffff",
    textDecoration: "none",
  };

  return (
    <nav style={navStyle}>
      <ul style={listStyle}>
        <li>
          <NavLink
            className={(e) => {
              return e.isActive ? "red" : "";
            }}
            to="/"
            style={linkStyle}
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            className={(e) => {
              return e.isActive ? "red" : "";
            }}
            to="/about"
            style={linkStyle}
          >
            About
          </NavLink>
        </li>
        <li>
          <NavLink
            className={(e) => {
              return e.isActive ? "red" : "";
            }}
            to="/login"
            style={linkStyle}
          >
            Login
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;

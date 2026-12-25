import React from "react";
import "./Header.css";
import logo from "../asset/colorplus.png";
import { Link, NavLink } from "react-router-dom";

const navItemClass = ({ isActive }) =>
  isActive ? "menu-item active" : "menu-item";

const Header = () => {
  return (
    <nav className="site-nav">
      <div className="upheader">
        <Link to="/cc" aria-label="Color+ Home">
          <img className="logo" src={logo} alt="Color+ logo" />
        </Link>
      </div>
      <div className="menu">
        <NavLink className={navItemClass} to="/cc">
          Color Combination
        </NavLink>
        <NavLink className={navItemClass} to="/ce">
          Color Extraction
        </NavLink>
        <NavLink className={navItemClass} to="/coty">
          Color Of The Year
        </NavLink>
      </div>
    </nav>
  );
};

export default Header;

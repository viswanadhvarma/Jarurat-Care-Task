import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => (
  <header className="header">
    <h2 className="logo">Jarurat Care</h2>
    <nav>
      <Link to="/">Home</Link>
      <Link to="/patients">Patients</Link>
      <Link to="/about">About</Link>
    </nav>
  </header>
);

export default Header;

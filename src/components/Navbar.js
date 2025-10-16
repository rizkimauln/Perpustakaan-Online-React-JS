import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2>Perpustakaan Online</h2>
      <div className="nav-links">
        <Link to="/">Beranda</Link>
        <Link to="/books">Koleksi Buku</Link>
      </div>
    </nav>
  );
};

export default Navbar;

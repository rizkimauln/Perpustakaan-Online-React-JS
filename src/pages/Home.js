import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section className="home">
      <h1>Selamat Datang di Perpustakaan Online</h1>
      <p>
        Temukan, tambahkan, dan kelola koleksi buku Anda dengan mudah langsung di halaman ini.
      </p>
      <Link to="/books" className="btn">Lihat Koleksi Buku</Link>
    </section>
  );
};

export default Home;

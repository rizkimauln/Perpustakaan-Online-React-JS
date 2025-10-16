import React, { useState } from "react";

const BookForm = ({ onAdd }) => {
  const [book, setBook] = useState({
    title: "",
    author: "",
    publisher: "",
    year: "",
    pages: "",
    image: null,
  });

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setBook({ ...book, image: imageUrl });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (book.title && book.author && book.year && book.publisher && book.pages) {
      onAdd(book);
      setBook({
        title: "",
        author: "",
        publisher: "",
        year: "",
        pages: "",
        image: null,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="book-form">
      <input
        type="text"
        name="title"
        placeholder="Judul Buku"
        value={book.title}
        onChange={handleChange}
      />
      <input
        type="text"
        name="author"
        placeholder="Penulis"
        value={book.author}
        onChange={handleChange}
      />
      <input
        type="text"
        name="publisher"
        placeholder="Penerbit"
        value={book.publisher}
        onChange={handleChange}
      />
      <input
        type="number"
        name="year"
        placeholder="Tahun Terbit"
        value={book.year}
        onChange={handleChange}
      />
      <input
        type="text"
        name="pages"
        placeholder="Ketebalan Buku (mis. 200 halaman)"
        value={book.pages}
        onChange={handleChange}
      />
      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
      />
      <button type="submit">Tambah Buku</button>
    </form>
  );
};

export default BookForm;

import React from "react";

const BookCard = ({ book, onEdit, onDelete }) => {
  return (
    <div className="book-card">
      {book.image && (
        <div className="book-image">
          <img src={book.image} alt={book.title} />
        </div>
      )}
      <div className="book-info">
        <h3>{book.title}</h3>
        <p><strong>Penulis:</strong> {book.author}</p>
        <p><strong>Penerbit:</strong> {book.publisher}</p>
        <p><strong>Tahun:</strong> {book.year}</p>
        <p><strong>Ketebalan:</strong> {book.pages}</p>
        <div className="actions">
          <button onClick={onEdit}>Edit</button>
          <button onClick={() => onDelete(book.id)}>Hapus</button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;

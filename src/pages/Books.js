import React, { useState } from "react";
import BookForm from "../components/BookForm";

const Books = () => {
    const [books, setBooks] = useState([
        {
            id: 4,
            title: "Rindu",
            author: "Tere Liye",
            publisher: "Republika Penerbit",
            year: 2014,
            pages: "544 halaman",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNBjvHSnOtMxa8LKhd12zC-ToMiwqMnrKQoQ&s",
        },
        {
            id: 5,
            title: "Hujan",
            author: "Tere Liye",
            publisher: "Gramedia Pustaka Utama",
            year: 2016,
            pages: "320 halaman",
            image: "https://imgv2-2-f.scribdassets.com/img/document/659869360/original/4994ffc50b/1?v=1",
        },
        {
            id: 6,
            title: "Pulang",
            author: "Tere Liye",
            publisher: "Republika Penerbit",
            year: 2015,
            pages: "400 halaman",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQz9mdKGAFV5bjxuEkCAWMmj1_Y1lPJMbU4pSLbR5IvnmV4hKeU6kL2jt3YDe_O1j78JI&usqp=CAU",
        },
        {
            id: 7,
            title: "Bumi",
            author: "Tere Liye",
            publisher: "Gramedia Pustaka Utama",
            year: 2014,
            pages: "440 halaman",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFBt8WiYbY5vkF4gHhixkDLm5JmcbNKsShEQ&s",
        },
        {
            id: 8,
            title: "Tentang Kamu",
            author: "Tere Liye",
            publisher: "Republika Penerbit",
            year: 2016,
            pages: "524 halaman",
            image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSvGKh0DGdaPh3M7zpSGMJc3rMzjsVCBeNC0q2YMzrk6txIyd7PXyqDjgyUUnAJ-b5favpN2MRjBhBUYELLd-X0NwRUHv7oHBFNHx-xO5z-wSyUF8dqfqrmkA",
        },

    ]);

    const [editBook, setEditBook] = useState(null); // buku yang sedang di-edit

    // tambah buku baru
    const addBook = (book) => {
        setBooks([...books, { ...book, id: Date.now() }]);
    };

    // update buku
    const updateBook = (updatedBook) => {
        setBooks(books.map((b) => (b.id === updatedBook.id ? updatedBook : b)));
        setEditBook(null);
    };

    // hapus buku
    const deleteBook = (id) => {
        setBooks(books.filter((b) => b.id !== id));
    };

    // ubah gambar ketika edit
    const handleEditImage = (e) => {
        const file = e.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setEditBook({ ...editBook, image: imageUrl });
        }
    };

    return (
        <div className="books-page">
            <h2 style={{ textAlign: "center", marginTop: "20px" }}> Koleksi Buku</h2>
            <BookForm onAdd={addBook} />

            {/* 🔹 Grid Book List */}
            <div className="book-list">
                {books.length === 0 ? (
                    <p>Tidak ada buku tersedia.</p>
                ) : (
                    books.map((b) => (
                        <div className="book-card" key={b.id}>
                            <div className="book-image">
                                <img src={b.image} alt={b.title} />
                            </div>
                            <div className="book-info">
                                <h3>{b.title}</h3>
                                <p>
                                    <strong>Penulis:</strong> {b.author}
                                </p>
                                <p>
                                    <strong>Penerbit:</strong> {b.publisher}
                                </p>
                                <p>
                                    <strong>Tahun:</strong> {b.year}
                                </p>
                                <p>
                                    <strong>Ketebalan:</strong> {b.pages}
                                </p>
                                <div className="actions">
                                    <button onClick={() => setEditBook(b)}>Edit</button>
                                    <button onClick={() => deleteBook(b.id)}>Hapus</button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* 🟦 Modal Edit Buku */}
            {editBook && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h3>Edit Buku</h3>
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                updateBook(editBook);
                            }}
                        >
                            <div style={{ textAlign: "center", marginBottom: "10px" }}>
                                {editBook.image && (
                                    <img
                                        src={editBook.image}
                                        alt={editBook.title}
                                        style={{
                                            width: "100px",
                                            height: "140px",
                                            borderRadius: "5px",
                                            objectFit: "cover",
                                            marginBottom: "10px",
                                        }}
                                    />
                                )}
                                <input type="file" accept="image/*" onChange={handleEditImage} />
                            </div>

                            <input
                                type="text"
                                value={editBook.title}
                                onChange={(e) =>
                                    setEditBook({ ...editBook, title: e.target.value })
                                }
                                placeholder="Judul Buku"
                                required
                            />
                            <input
                                type="text"
                                value={editBook.author}
                                onChange={(e) =>
                                    setEditBook({ ...editBook, author: e.target.value })
                                }
                                placeholder="Penulis"
                                required
                            />
                            <input
                                type="text"
                                value={editBook.publisher || ""}
                                onChange={(e) =>
                                    setEditBook({ ...editBook, publisher: e.target.value })
                                }
                                placeholder="Penerbit"
                                required
                            />
                            <input
                                type="number"
                                value={editBook.year}
                                onChange={(e) =>
                                    setEditBook({ ...editBook, year: e.target.value })
                                }
                                placeholder="Tahun Terbit"
                                required
                            />
                            <input
                                type="text"
                                value={editBook.pages || ""}
                                onChange={(e) =>
                                    setEditBook({ ...editBook, pages: e.target.value })
                                }
                                placeholder="Ketebalan Buku"
                                required
                            />

                            <div className="modal-actions">
                                <button type="submit" className="btn-save">
                                    Simpan
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setEditBook(null)}
                                    className="btn-cancel"
                                >
                                    Batal
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Books;

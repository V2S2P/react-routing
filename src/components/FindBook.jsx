import { useState } from "react";
import bookFacade from "../facade/BookFacade";

export default function FindBook() {
  const [id, setId] = useState("");
  const [book, setBook] = useState(null);

  const search = () => {
    const result = bookFacade.findBook(id);
    setBook(result || null);
  };

  return (
    <>
      <h1>Find Book</h1>

      <input
        placeholder="Book ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />

      <button onClick={search}>Search</button>

      {book ? (
        <>
          <h3>Book Found:</h3>
          <p><b>ID:</b> {book.id}</p>
          <p><b>Title:</b> {book.title}</p>
          <p><b>Info:</b> {book.info}</p>
        </>
      ) : id && (
        <p>No book found</p>
      )}
    </>
  );
}

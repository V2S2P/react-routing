import { useState } from "react";
import { useNavigate } from "react-router-dom";
import bookApiFacade from "../facade/BookApiFacade";

export default function AddBook() {
  const navigate = useNavigate();

  const [book, setBook] = useState({ title: "", info: "" });

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    bookApiFacade.addBook(book, () => navigate("/books"));
  };

  return (
    <>
      <h1>Add Book</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Title"
          value={book.title}
          onChange={handleChange}
        /><br />

        <input
          name="info"
          placeholder="Info"
          value={book.info}
          onChange={handleChange}
        /><br />

        <button type="submit">Add</button>
      </form>
    </>
  );
}

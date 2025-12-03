import { useOutletContext } from "react-router-dom";
import { NavLink } from "react-router-dom";
import bookApiFacade from "../facade/BookApiFacade";
import { useEffect, useState } from "react";

export default function Books() {
  const { appMessage } = useOutletContext();
  const [books, setBooks] = useState([]);

  useEffect(() => {
    bookApiFacade.getBooks(setBooks);
  },[]);

  return (
    <>
      <h1>Books</h1>
      <p>{appMessage}</p>

      <ul>
        {books.map(book => (
          <li key={book.id}>
            <NavLink to={`/books/${book.id}`}>
              {book.title}
            </NavLink>
          </li>
        ))}
      </ul>
    </>
  );
}

import { useOutletContext } from "react-router-dom";
import { NavLink } from "react-router-dom";
import bookFacade from "../facade/BookFacade";

export default function Books() {
  const { appMessage } = useOutletContext();
  const books = bookFacade.getBooks();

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

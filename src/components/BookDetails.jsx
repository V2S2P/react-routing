import { useParams } from "react-router-dom";
import bookFacade from "../facade/BookFacade";

export default function BookDetails() {
  const { id } = useParams();
  const book = bookFacade.findBook(id);

  if (!book)
    return <h2>No book found with ID {id}</h2>;

  return (
    <>
      <h1>{book.title}</h1>
      <p><b>ID:</b> {book.id}</p>
      <p><b>Info:</b> {book.info}</p>
    </>
  );
}

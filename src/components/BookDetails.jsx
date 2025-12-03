import { useParams } from "react-router-dom";
import bookApiFacade from "../facade/BookApiFacade";
import { useEffect, useState } from "react";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    bookApiFacade.getBookById(id, setBook);
  },[id]);

  if (!book)
    return <h2>No book found with ID {id}</h2>;

  return (
    <>
      <h1>{book.title}</h1>
      <p><b>ID:</b> {book.id}</p>
      <p><b>Release Year:</b> {book.releaseYear}</p>
      <p><b>Genre:</b> {book.genre}</p>
      <p><b>Author:</b> {book.author}</p>
    </>
  );
}

import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import authorApiFacade from "../facade/AuthorApiFacade";

export default function AuthorDetails() {
  const { id } = useParams();
  const [author, setAuthor] = useState(null);

  useEffect(() => {
    authorApiFacade.getAuthorById(id, setAuthor);
  }, [id]);

  if (!author) return <p>Loading...</p>;

  return (
    <>
      <h2>{author.name}</h2>
      <p>Age: {author.age}</p>
      <p>ID: {author.id}</p>
    </>
  );
}

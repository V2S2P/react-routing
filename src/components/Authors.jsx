import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import authorApiFacade from "../facade/AuthorApiFacade";

export default function Authors() {
  const [authors, setAuthors] = useState([]);

  useEffect(() => {
    authorApiFacade.getAuthors(setAuthors);
  }, []);

  return (
    <>
      <h1>Authors</h1>

      <ul>
        {authors.map((author) => (
          <li key={author.id}>
            <NavLink to={`/authors/${author.id}`}>
              {author.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </>
  );
}

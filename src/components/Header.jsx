import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <ul className="header">
      <li><NavLink to="/books">Books</NavLink></li>
      <li><NavLink to="/add-book">Add Book</NavLink></li>
      <li><NavLink to="/find-book">Find Book</NavLink></li>
      <li><NavLink to="/authors">Authors</NavLink></li>
    </ul>
  );
}

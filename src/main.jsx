import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App";

import Books from "./components/Books";
import AddBook from "./components/AddBooks";
import FindBook from "./components/FindBook";
import BookDetails from "./components/BookDetails";
import NoMatch from "./components/NoMatch";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      {/* Layout route */}
      <Route path="/" element={<App />}>

        {/* Pages */}
        <Route path="books" element={<Books />} />

        {/* Dynamic route */}
        <Route path="books/:id" element={<BookDetails />} />

        <Route path="add-book" element={<AddBook />} />
        <Route path="find-book" element={<FindBook />} />

        {/* Wildcard / 404 */}
        <Route path="*" element={<NoMatch />} />

      </Route>
    </Routes>
  </BrowserRouter>
);

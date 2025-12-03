import { fetchData } from "../util/persistence";

const URL = "http://127.0.0.1:3000/books";

function apiFacade() {

  const getBooks = (callback) => {
    fetchData(URL, callback, "GET");
  };

  const getBookById = (id, callback) => {
    fetchData(`${URL}/${id}`, callback, "GET");
  };

  const addBook = (book, callback) => {
    fetchData(URL, callback, "POST", book);
  };

  return { getBooks, getBookById, addBook };
}

export default apiFacade();

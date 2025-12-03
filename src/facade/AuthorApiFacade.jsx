import { fetchData } from "../util/persistence";

const URL = "http://127.0.0.1:3000/author";

function apiFacade() {

  const getAuthors = (callback) => {
    fetchData(URL, callback, "GET");
  };

  const getAuthorById = (id, callback) => {
    fetchData(`${URL}/${id}`, callback, "GET");
  };

  const addAuthor = (book, callback) => {
    fetchData(URL, callback, "POST", book);
  };

  return { getAuthors, getAuthorById, addAuthor };
}

export default apiFacade();

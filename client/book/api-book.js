const list = async () => {
  const response = await fetch("/api/books");
  return await response.json();
};

const create = async (book, token) => {
  const response = await fetch("/api/books", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(book),
  });

  return await response.json();
};

const update = async (bookId, book, token) => {
  const response = await fetch(`/api/books/${bookId}`, {
    method: "PUT",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(book),
  });

  return await response.json();
};

const remove = async (bookId, token) => {
  const response = await fetch(`/api/books/${bookId}`, {
    method: "DELETE",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  return await response.json();
};

export { list, create, update, remove };
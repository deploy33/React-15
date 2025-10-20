export async function getNewBooks() {
  const res = await fetch('https://api.itbook.store/1.0/new');
  const data = await res.json();
  if (data.error !== '0') throw new Error('Failed to fetch books');
  return data.books;
}

export async function getBookByIsbn(isbn13) {
  const res = await fetch(`https://api.itbook.store/1.0/books/${isbn13}`);
  const data = await res.json();
  if (data.error !== '0') throw new Error('Book not found');
  return data;
}

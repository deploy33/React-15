// hooks/useRandomBook.js
import { useState, useEffect } from 'react';

export function useRandomBook() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch('https://api.itbook.store/1.0/new')
      .then(res => res.json())
      .then(data => setBooks(data.books || []))
      .catch(() => setBooks([]));
  }, []);

  const getRandomIsbn = () => {
    if (!books.length) return null;
    const i = Math.floor(Math.random() * books.length);
    return books[i].isbn13;
  };

  return { getRandomIsbn };
}

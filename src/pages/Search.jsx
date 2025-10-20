import { useState } from 'react';
import BookCard from '../components/BookCard';
import styles from './Search.module.css';
import { FaSpinner } from 'react-icons/fa';

export default function Search() {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');

  const isIsbn = str => /^\d{10,13}$/.test(str.replace(/-/g, ''));

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError('');
    setBooks([]);
    setSearched(true);

    try {
      let data;

      if (isIsbn(query)) {
        // Поиск по ISBN
        const res = await fetch(`https://api.itbook.store/1.0/books/${query.replace(/-/g, '')}`);
        data = await res.json();
        if (data.error !== '0') throw new Error('Book not found');
        setBooks([data]);
      } else {
        // Поиск по ключевым словам
        const res = await fetch(`https://api.itbook.store/1.0/search/${query}`);
        data = await res.json();
        if (data.error !== '0') throw new Error('Search failed');
        setBooks(data.books || []);
      }
    } catch (err) {
      console.error(err);
      setError('Nothing found. Try different keywords or check the ISBN.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.search}>
      <h2>Search Books or ISBN</h2>
      <div className={styles.controls}>
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Enter keyword or ISBN..."
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {error && <p className={styles.error}>{error}</p>}

      {!loading && searched && books.length === 0 && !error && (
        <p className={styles.noResults}>
          No results found for "<strong>{query}</strong>". Try different keywords.
        </p>
      )}

      {loading && (
        <div className={styles.loader}>
          <FaSpinner className={styles.spinner} />
          <p>Loading...</p>
        </div>
      )}

      <div className={styles.grid}>
        {books.map(b => (
          <BookCard key={b.isbn13 || b.isbn10} book={b} />
        ))}
      </div>
    </div>
  );
}

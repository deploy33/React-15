import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { FaSpinner, FaExclamationTriangle, FaExternalLinkAlt } from 'react-icons/fa';
import styles from './BookDetails.module.css';
import { useTheme } from '../context/ThemeContext';

export default function BookDetails() {
  const { isbn13 } = useParams();
  const { theme } = useTheme(); // пока не используется напрямую — но логика готова
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBook = async () => {
      setLoading(true);
      setError('');

      try {
        const res = await fetch(`https://api.itbook.store/1.0/books/${isbn13}`);
        const data = await res.json();

        if (data.error !== '0') throw new Error('Book not found');
        setBook(data);
      } catch (err) {
        console.error(err);
        setError('Book not found or an error occurred.');
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [isbn13]);

  if (loading)
    return (
      <div className={styles.center}>
        <FaSpinner className={styles.spinner} />
        <p>Loading book details...</p>
      </div>
    );

  if (error)
    return (
      <div className={styles.center}>
        <FaExclamationTriangle className={styles.errorIcon} />
        <p>{error}</p>
        <Link to="/" className="btn btn-outline">
          ← Back Home
        </Link>
      </div>
    );

  return (
    <div className={styles.details}>
      <img src={book.image} alt={book.title} className={styles.cover} />

      <div className={styles.info}>
        <h2>{book.title}</h2>
        {book.subtitle && <h4 className={styles.subtitle}>{book.subtitle}</h4>}

        <p>
          <strong>Author:</strong> {book.authors}
        </p>
        <p>
          <strong>Publisher:</strong> {book.publisher}
        </p>
        <p>
          <strong>Year:</strong> {book.year}
        </p>
        <p>
          <strong>Pages:</strong> {book.pages}
        </p>

        <p className={styles.desc}>{book.desc}</p>

        <div className={styles.links}>
          <a href={book.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            View on itbook.store <FaExternalLinkAlt />
          </a>

          <Link to="/" className="btn btn-outline">
            ← Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}

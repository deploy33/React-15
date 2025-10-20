import { Link } from 'react-router-dom';
import styles from './BookCard.module.css';

export default function BookCard({ book }) {
  return (
    <div className={styles.card}>
      <img src={book.image} alt={book.title} />
      <h3>{book.title}</h3>
      {book.subtitle && <p>{book.subtitle}</p>}
      <Link to={`/book/${book.isbn13}`}>Read more...</Link>
    </div>
  );
}

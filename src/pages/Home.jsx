import BookCard from '../components/BookCard';
import LoadMoreSection from '../components/LoadMoreSection';
import { useBooks } from '../components/hooks/useBooks';
import styles from './Home.module.css';

export default function Home() {
  const { all, visible, loading, loadMore } = useBooks('https://api.itbook.store/1.0/new', 4);

  return (
    <div className={styles.home}>
      <h2>Latest Books</h2>

      <div className={styles.grid}>
        {visible.map(b => (
          <BookCard key={b.isbn13} book={b} />
        ))}
      </div>

      <LoadMoreSection
        loading={loading}
        hasMore={visible.length < all.length}
        onLoadMore={loadMore}
        itemCount={visible.length}
      />
    </div>
  );
}

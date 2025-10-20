import { useEffect, useRef } from 'react';
import { FaSpinner } from 'react-icons/fa';
import styles from './LoadMoreSection.module.css';

export default function LoadMoreSection({ loading, hasMore, onLoadMore, itemCount }) {
  const endRef = useRef(null);
  const prevCount = useRef(itemCount);

  useEffect(() => {
    if (itemCount > prevCount.current) {
      endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    prevCount.current = itemCount;
  }, [itemCount]);

  return (
    <div ref={endRef} className={styles.loadMoreSection}>
      {loading && (
        <div className={styles.loader}>
          <FaSpinner className={styles.spinner} />
          <p>Loading...</p>
        </div>
      )}

      {!loading && hasMore && (
        <button onClick={onLoadMore} className={styles.loadMore}>
          Load more...
        </button>
      )}
    </div>
  );
}

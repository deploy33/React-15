import { useState, useEffect } from 'react';

export function useBooks(url, step = 4) {
  const [all, setAll] = useState([]);
  const [visible, setVisible] = useState([]);
  const [loading, setLoading] = useState(false);
  const [index, setIndex] = useState(step);

  useEffect(() => {
    setLoading(true);
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setAll(data.books || []);
        setVisible((data.books || []).slice(0, step));
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [url]);

  const loadMore = () => {
    const next = index + step;
    setVisible(all.slice(0, next));
    setIndex(next);
  };

  return { all, visible, loading, loadMore };
}

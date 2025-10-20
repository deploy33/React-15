import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import styles from './NotFound.module.css';
import classNames from 'classnames';

export default function NotFound() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className={classNames(styles.container, { [styles.dark]: isDark })}>
      <h1>404</h1>
      <p>Page not found.</p>
      <Link to="/" className={styles.backBtn}>
        ← Back Home
      </Link>
    </div>
  );
}
// force update

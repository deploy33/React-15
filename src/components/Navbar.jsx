import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import classNames from 'classnames';
import { FiSun, FiMoon } from 'react-icons/fi';
import { GiPerspectiveDiceSixFacesRandom } from 'react-icons/gi';
import { useRandomBook } from './hooks/useRandomBook';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const navigate = useNavigate();

  const { getRandomIsbn } = useRandomBook();

  const handleRandomClick = () => {
    const isbn = getRandomIsbn();
    if (isbn) navigate(`/book/${isbn}`);
  };

  return (
    <nav className={classNames(styles.navbar, { [styles.dark]: isDark })}>
      <div className={styles.links}>
        <Link to="/">Home</Link>
        <Link to="/search">Search</Link>
        <Link to="/about">About</Link>

        <button
          onClick={handleRandomClick}
          className={classNames(styles.randomBtn, { [styles.darkButton]: isDark })}
        >
          <GiPerspectiveDiceSixFacesRandom size={18} />
          <span>Random Book</span>
        </button>
      </div>

      <button
        onClick={toggleTheme}
        className={classNames(styles.themeToggle, { [styles.darkButton]: isDark })}
      >
        {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
      </button>
    </nav>
  );
}

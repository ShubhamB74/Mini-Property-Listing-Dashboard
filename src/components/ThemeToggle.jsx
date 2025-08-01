import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { CiDark, CiLight } from 'react-icons/ci';
import styles from '../styles/ThemeToggle.module.css';

export default function ThemeToggle() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme} className={styles.toggleButton}>
      {darkMode ? <CiLight size={24} /> : <CiDark size={24} />}
    </button>
  );
}
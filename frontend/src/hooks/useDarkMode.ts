import { useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { getSystemTheme } from '../utils';

export const useDarkMode = () => {
  const [isDarkMode, setIsDarkMode] = useLocalStorage('darkMode', getSystemTheme() === 'dark');

  useEffect(() => {
    const root = window.document.documentElement;
    
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return {
    isDarkMode,
    toggleDarkMode,
    setIsDarkMode,
  };
};

export default useDarkMode;

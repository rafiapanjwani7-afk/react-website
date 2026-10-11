// import React from 'react';
// import { useTheme } from '../context/ThemeContext';
// import { Sun, Moon } from 'lucide-react';

// const ThemeToggle = () => {
//   const { theme, toggleTheme } = useTheme();

//   return (
//     <button
//       onClick={toggleTheme}
//       className="p-2 rounded-full hover:bg-muted/20 transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
//       aria-label="Toggle Theme"
//     >
//       {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
//     </button>
//   );
// };

// export default ThemeToggle;
import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="p-2 rounded-full text-primary dark:text-secondary hover:text-accent transition-colors focus:outline-none"
    >
      {theme === 'dark' ? <Sun size={20} className="text-accent" /> : <Moon size={20} />}
    </button>
  );
};

export default ThemeToggle;

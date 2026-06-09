import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import MenuIcon from '../../assets/icon/menu.svg';
import XIcon from '../../assets/icon/x.svg';
import MoonIcon from '../../assets/icon/moon.svg';
import SunIcon from '../../assets/icon/sun.svg';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-[#F5F5F0]/95 dark:bg-gray-900/95 backdrop-blur-sm z-50 border-b border-[#7FAA84]/10 dark:border-gray-700 transition-colors">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-2xl dark:text-white transition-colors">
          Devi Hidayah
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection('home')} className="hover:text-[#7FAA84] dark:text-gray-300 dark:hover:text-[#7FAA84] transition-colors">
            Home
          </button>
          <button onClick={() => scrollToSection('about')} className="hover:text-[#7FAA84] dark:text-gray-300 dark:hover:text-[#7FAA84] transition-colors">
            About
          </button>
          <button onClick={() => scrollToSection('skills')} className="hover:text-[#7FAA84] dark:text-gray-300 dark:hover:text-[#7FAA84] transition-colors">
            Skills
          </button>
          <button onClick={() => scrollToSection('portfolio')} className="hover:text-[#7FAA84] dark:text-gray-300 dark:hover:text-[#7FAA84] transition-colors">
            Portfolio
          </button>
          <button onClick={() => scrollToSection('contact')} className="hover:text-[#7FAA84] dark:text-gray-300 dark:hover:text-[#7FAA84] transition-colors">
            Contact
          </button>

          {/* Theme Toggle */}
          {mounted && (
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-[#C8E0CC] dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <img src={SunIcon} alt="Light mode" className="w-5 h-5 text-gray-300" />
              ) : (
                <img src={MoonIcon} alt="Dark mode" className="w-5 h-5" />
              )}
            </button>
          )}

          <button
            onClick={() => scrollToSection('contact')}
            className="px-6 py-2 border-2 border-[#7FAA84] rounded-full hover:bg-[#7FAA84] hover:text-white dark:text-gray-300 dark:hover:text-white transition-all"
          >
            Let's Connect
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          {mounted && (
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-[#C8E0CC] dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <img src={SunIcon} alt="Light mode" className="w-5 h-5 text-gray-300" />
              ) : (
                <img src={MoonIcon} alt="Dark mode" className="w-5 h-5" />
              )}
            </button>
          )}
          <button
            className="text-2xl dark:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <img src={XIcon} alt="Close menu" className="w-6 h-6" />
            ) : (
              <img src={MenuIcon} alt="Open menu" className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#F5F5F0] dark:bg-gray-900 border-t border-[#7FAA84]/10 dark:border-gray-700 px-6 py-4 flex flex-col gap-4 transition-colors">
          <button onClick={() => scrollToSection('home')} className="text-left hover:text-[#7FAA84] dark:text-gray-300 dark:hover:text-[#7FAA84] transition-colors">
            Home
          </button>
          <button onClick={() => scrollToSection('about')} className="text-left hover:text-[#7FAA84] dark:text-gray-300 dark:hover:text-[#7FAA84] transition-colors">
            About
          </button>
          <button onClick={() => scrollToSection('skills')} className="text-left hover:text-[#7FAA84] dark:text-gray-300 dark:hover:text-[#7FAA84] transition-colors">
            Skills
          </button>
          <button onClick={() => scrollToSection('portfolio')} className="text-left hover:text-[#7FAA84] dark:text-gray-300 dark:hover:text-[#7FAA84] transition-colors">
            Portfolio
          </button>
          <button onClick={() => scrollToSection('contact')} className="text-left hover:text-[#7FAA84] dark:text-gray-300 dark:hover:text-[#7FAA84] transition-colors">
            Contact
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="px-6 py-2 border-2 border-[#7FAA84] rounded-full hover:bg-[#7FAA84] hover:text-white dark:text-gray-300 dark:hover:text-white transition-all text-center"
          >
            Let's Connect
          </button>
        </div>
      )}
    </header>
  );
}

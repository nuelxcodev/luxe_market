import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Search, Moon, Sun, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const { getCartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;
  
  // Initialize theme based on preference or system
  useEffect(() => {
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDark(true);
    }
  };
  
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Collection', path: '/products' },
    { name: 'New Arrivals', path: '/products' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-dark-bg/80 backdrop-blur-md border-b border-zinc-100 dark:border-dark-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold text-zinc-900 dark:text-white tracking-tighter font-display">
              LUXE<span className="text-brand-600">.</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-10 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`${
                  isActive(link.path) ? 'text-brand-600 font-semibold' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                } transition-colors duration-200 text-sm font-medium tracking-wide`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button 
                onClick={toggleTheme}
                className="text-zinc-400 hover:text-brand-600 dark:text-zinc-400 dark:hover:text-white transition-colors"
                aria-label="Toggle Dark Mode"
            >
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            <button className="text-zinc-400 hover:text-brand-600 dark:text-zinc-400 dark:hover:text-white transition-colors hidden sm:block">
              <Search className="h-5 w-5" />
            </button>

            <Link to="/wishlist" className="group flex items-center text-zinc-400 hover:text-brand-600 dark:text-zinc-400 dark:hover:text-white transition-colors relative">
              <Heart className="h-5 w-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-brand-600 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full ring-2 ring-white dark:ring-dark-bg">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link to="/cart" className="group flex items-center text-zinc-400 hover:text-brand-600 dark:text-zinc-400 dark:hover:text-white transition-colors relative">
              <ShoppingBag className="h-5 w-5" />
              {getCartCount() > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-brand-600 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full ring-2 ring-white dark:ring-dark-bg">
                  {getCartCount()}
                </span>
              )}
            </Link>

            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-zinc-900 dark:text-white focus:outline-none"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-dark-bg border-t border-zinc-100 dark:border-dark-border absolute w-full left-0 shadow-xl">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`${
                  isActive(link.path) ? 'text-brand-600 bg-brand-50 dark:bg-brand-900/10' : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                } block px-4 py-3 rounded-lg text-base font-medium`}
              >
                {link.name}
              </Link>
            ))}
             <Link
                to="/wishlist"
                onClick={() => setIsMenuOpen(false)}
                className="text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 block px-4 py-3 rounded-lg text-base font-medium"
            >
                Wishlist ({wishlistCount})
            </Link>
            <Link
                to="/cart"
                onClick={() => setIsMenuOpen(false)}
                className="text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 block px-4 py-3 rounded-lg text-base font-medium"
            >
                Cart ({getCartCount()})
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

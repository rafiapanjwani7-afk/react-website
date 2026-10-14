import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingBag, Heart, Search, Menu, X, User, LogOut, ChevronDown } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { logout } from '../features/auth/authSlice';
import Swal from 'sweetalert2';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef(null);

  const cartTotalQuantity = useSelector((state) => state.cart.totalQuantity);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Close account dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Prevent background scrolling when mobile/tablet menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleLogout = () => {
    setAccountOpen(false);
    Swal.fire({
      title: 'Logged Out',
      text: 'You have been successfully logged out.',
      icon: 'success',
      timer: 1500,
      showConfirmButton: false,
    });
    dispatch(logout());
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-light/95 dark:bg-dark/95 backdrop-blur-md border-b border-muted/20 w-full transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-between">

        {/* Brand Logo */}
        <Link 
          to="/" 
          className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold tracking-widest text-primary dark:text-secondary uppercase transition-transform active:scale-95"
        >
          LUMORA
        </Link>

        {/* Desktop Navigation Links (Large Screens) */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `text-sm font-medium uppercase tracking-widest transition-all hover:text-accent ${
                  isActive
                    ? 'text-accent font-bold underline underline-offset-8 decoration-2 decoration-accent'
                    : 'text-primary dark:text-secondary'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Action Icons Row */}
        <div className="flex items-center space-x-1 sm:space-x-2 lg:space-x-3">
          {/* Search Button */}
          <Link 
            to="/shop" 
            className="p-2 text-primary dark:text-secondary hover:text-accent transition-colors" 
            aria-label="Search"
          >
            <Search className="w-5 h-5 sm:w-6 sm:h-6" />
          </Link>

          {/* Theme Toggle Button */}
          <ThemeToggle />

          {/* Wishlist Button */}
          <Link 
            to="/wishlist" 
            className="p-2 relative text-primary dark:text-secondary hover:text-accent transition-colors" 
            aria-label="Wishlist"
          >
            <Heart className="w-5 h-5 sm:w-6 sm:h-6" />
            {wishlistItems.length > 0 && (
              <span className="absolute top-0.5 right-0.5 bg-accent text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full animate-pulse">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          {/* Cart Button */}
          <Link 
            to="/cart" 
            className="p-2 relative text-primary dark:text-secondary hover:text-accent transition-colors" 
            aria-label="Cart"
          >
            <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
            {cartTotalQuantity > 0 && (
              <span className="absolute top-0.5 right-0.5 bg-accent text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {cartTotalQuantity}
              </span>
            )}
          </Link>

          {/* Account Menu — Authenticated */}
          {isAuthenticated ? (
            <div className="relative" ref={accountRef}>
              <button
                onClick={() => setAccountOpen(!accountOpen)}
                className="flex items-center gap-1.5 p-1.5 sm:p-2 text-primary dark:text-secondary hover:text-accent transition-colors text-xs sm:text-sm font-medium focus:outline-none"
                aria-label="Account menu"
              >
                <User className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="hidden lg:inline max-w-[100px] truncate capitalize">{user?.name}</span>
                <ChevronDown size={14} className={`transition-transform duration-200 ${accountOpen ? 'rotate-180' : ''}`} />
              </button>

              {accountOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-light dark:bg-dark border border-muted/20 shadow-xl rounded-xl overflow-hidden z-50 transition-all">
                  <div className="px-4 py-3 border-b border-muted/10 bg-muted/5">
                    <p className="text-[11px] uppercase tracking-wider text-muted font-semibold">Signed in as</p>
                    <p className="text-sm font-bold truncate text-primary dark:text-secondary">{user?.email}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-500 hover:bg-red-500/10 transition-colors text-left font-medium"
                  >
                    <LogOut size={16} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Account Buttons — Guest (Desktop) */
            <div className="hidden lg:flex items-center gap-2 ml-2">
              <Link
                to="/login"
                className="text-xs uppercase tracking-wider font-semibold text-primary dark:text-secondary hover:text-accent transition-colors px-3 py-2"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="text-xs uppercase tracking-wider font-semibold bg-primary text-light dark:bg-secondary dark:text-dark px-4 py-2 hover:bg-accent transition-colors rounded shadow"
              >
                Get Started
              </Link>
            </div>
          )}

          {/* Mobile & Tablet Hamburger Button (Right Side) */}
          <button 
            className="lg:hidden p-2 text-primary dark:text-secondary hover:text-accent transition-colors focus:outline-none ml-1" 
            onClick={() => setIsOpen(!isOpen)} 
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[57px] sm:top-[65px] bg-light dark:bg-dark border-b border-muted/20 px-6 py-8 shadow-2xl z-40 max-h-[calc(100vh-65px)] overflow-y-auto transition-all animate-fadeIn">
          <nav className="flex flex-col space-y-5">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `text-base font-semibold uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'text-accent font-bold underline underline-offset-4 decoration-2 decoration-accent'
                      : 'text-primary dark:text-secondary hover:text-accent'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <div className="border-t border-muted/20 pt-6 flex flex-col gap-4">
              {isAuthenticated ? (
                <div className="space-y-3">
                  <div className="text-sm text-muted">
                    Signed in as <span className="font-bold text-primary dark:text-secondary">{user?.name}</span>
                  </div>
                  <button
                    onClick={() => { setIsOpen(false); handleLogout(); }}
                    className="flex items-center gap-2 text-sm text-red-500 font-semibold hover:text-red-600 transition-colors"
                  >
                    <LogOut size={18} /> Sign Out
                  </button>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="flex-1 text-center border border-primary dark:border-secondary py-3 text-xs uppercase tracking-wider font-bold text-primary dark:text-secondary hover:bg-primary hover:text-white dark:hover:bg-secondary dark:hover:text-dark transition-colors rounded"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setIsOpen(false)}
                    className="flex-1 text-center bg-primary text-light dark:bg-secondary dark:text-dark py-3 text-xs uppercase tracking-wider font-bold hover:bg-accent transition-colors rounded shadow"
                  >
                   SignUp
                  </Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
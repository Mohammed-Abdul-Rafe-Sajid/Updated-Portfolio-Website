import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useScrollDirection } from '../../hooks/useScrollDirection';
import { profile } from '../../data/profile';
import './TopNav.css';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/research', label: 'Research' },
  { path: '/experience', label: 'Experience' },
  { path: '/projects', label: 'Projects' },
  { path: '/leadership', label: 'Leadership' },
  { path: '/awards', label: 'Awards' },
  { path: '/contact', label: 'Contact' },
];

export default function TopNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { scrollDirection, isAtTop } = useScrollDirection();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const navClasses = [
    'top-nav',
    !isAtTop ? 'top-nav--scrolled' : '',
    scrollDirection === 'down' && !isAtTop && !mobileMenuOpen ? 'top-nav--hidden' : '',
    mobileMenuOpen ? 'top-nav--menu-open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className={navClasses}>
      <div className="container top-nav__inner">
        {/* Brand Name */}
        <Link to="/" className="top-nav__brand" onClick={() => setMobileMenuOpen(false)}>
          <span className="top-nav__name">{profile.name}</span>
        </Link>

        {/* Desktop Nav Items */}
        <nav className="top-nav__menu" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive =
              item.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`top-nav__link ${isActive ? 'top-nav__link--active' : ''}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="top-nav__mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          type="button"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="top-nav__mobile-overlay">
          <nav className="top-nav__mobile-nav">
            {navItems.map((item) => {
              const isActive =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`top-nav__mobile-link ${
                    isActive ? 'top-nav__mobile-link--active' : ''
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}


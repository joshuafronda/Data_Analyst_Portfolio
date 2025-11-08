import React, { useState, useEffect } from 'react';
import { NAV_LINKS, YOUR_NAME } from '../constants';
import type { NavLink } from '../types';
import { Bars3Icon, XMarkIcon } from './icons/Icons';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinkClasses = "text-dark-text hover:text-primary transition-colors duration-300 font-medium";

  const renderNavLinks = () => (
    NAV_LINKS.map((link: NavLink) => (
      <a key={link.href} href={link.href} className={navLinkClasses} onClick={() => setIsMenuOpen(false)}>
        {link.label}
      </a>
    ))
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-sm shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="text-xl font-bold text-dark-text">
            {YOUR_NAME.split(' ')[0]}<span className="text-primary">.</span>
          </a>
          <nav className="hidden md:flex items-center space-x-8">
            {renderNavLinks()}
          </nav>
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-sm shadow-lg">
          <nav className="flex flex-col items-center space-y-4 py-4">
            {renderNavLinks()}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
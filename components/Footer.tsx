
import React from 'react';
import { YOUR_NAME } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-dark-text text-white">
      <div className="container mx-auto py-4 px-4 sm:px-6 lg:px-8 text-center text-sm">
        <p>&copy; {currentYear} {YOUR_NAME} — Powered by Data and Design.</p>
      </div>
    </footer>
  );
};

export default Footer;

import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="p-4 bg-gray-100 text-center text-sm">
      &copy; {new Date().getFullYear()} ALX Project
    </footer>
  );
};

export default Footer;

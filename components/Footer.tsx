import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto py-4 px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} PadhaiNest. All rights reserved. Made with ❤️ for students.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
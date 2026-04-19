import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white py-8">
      <div className="container-custom text-center">
        <p>&copy; 2026 Дмитрий Разработчик. Все права защищены.</p>
        <div className="mt-4 flex justify-center space-x-6">
        </div>
      </div>
    </footer>
  );
};

export default Footer;
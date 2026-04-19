import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container-custom">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          Обо мне
        </h2>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            Я начинающий frontend-разработчик с 1 годом опыта создания современных веб-приложений.
            Специализируюсь на React, TypeScript и создании интерфейсов с адаптивной версткой.
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Изучаю новые технологии.
            Учусь тому чтобы писать код, который легко читать и поддерживать.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
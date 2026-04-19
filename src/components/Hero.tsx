import React from 'react';
import { useScrollTo } from '../hooks/useScrollTo';

const Hero: React.FC = () => {
    const {scrollTo} = useScrollTo();

  return (
    <section id="главная" className="min-h-screen flex items-center justify-center pt-16 animate-fade-in">
      <div className="container-custom text-center">
        <div className="animate-slide-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Дмитрий Разработчик
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8">
            Frontend Developer | React & TypeScript
          </p>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-12">
            Создаю современные, адаптивные веб-приложения
          </p>
          <div className="flex gap-4 justify-center">
            <button className="btn-primary" onClick={() => scrollTo('contact')}>Связаться</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
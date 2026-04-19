import React, { useState } from 'react';
import type { Product } from '../types';

const products: Product[] = [
  {
    id: 1,
    name: 'Профессиональная камера X200',
    description: 'Высококачественная камера с 50MP сенсором и 4K видео. Идеально для профессиональной съемки.',
    price: 49990,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop',
    category: 'Электроника'
  },
  {
    id: 2,
    name: 'Беспроводные наушники Pro',
    description: 'Шумоподавление, 30 часов работы, превосходное качество звука с поддержкой Hi-Res.',
    price: 12990,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
    category: 'Аудио'
  },
  {
    id: 3,
    name: 'Смарт-часы Ultra',
    description: 'Отслеживание здоровья, GPS, водонепроницаемость, 7 дней автономной работы.',
    price: 24990,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
    category: 'Гаджеты'
  }
];

const ProductCards: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="проекты" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container-custom">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900 dark:text-white">
          Товары
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
          Пример реализации карточек товаров с адаптивным дизайном и анимациями
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500"
                  style={{
                    transform: hoveredId === product.id ? 'scale(1.1)' : 'scale(1)'
                  }}
                  loading="lazy"
                />
                <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                  {product.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                  {product.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {product.price.toLocaleString()} ₽
                  </span>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105">
                    Купить
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCards;
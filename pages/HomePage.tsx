
import React from 'react';
import { Link } from 'react-router-dom';
import { PropertyCategory } from '../types';

const categories = [
  { name: PropertyCategory.Chalet, icon: '🏠', color: 'bg-blue-100' },
  { name: PropertyCategory.Farm, icon: '🌳', color: 'bg-green-100' },
  { name: PropertyCategory.Ranch, icon: '🐎', color: 'bg-yellow-100' },
  { name: PropertyCategory.RestHouse, icon: '🛋️', color: 'bg-indigo-100' },
  { name: PropertyCategory.Boat, icon: '🚤', color: 'bg-cyan-100' },
  { name: PropertyCategory.Caravan, icon: '🚐', color: 'bg-orange-100' },
];

const HomePage: React.FC = () => {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative shadow-xl sm:rounded-2xl sm:overflow-hidden">
                <div className="absolute inset-0">
                    <img className="h-full w-full object-cover" src="https://picsum.photos/1600/800?random=100" alt="عقارات ترفيهية" />
                    <div className="absolute inset-0 bg-gradient-to-r from-teal-800 to-cyan-700 mix-blend-multiply" />
                </div>
                <div className="relative px-4 py-16 sm:px-6 sm:py-24 lg:py-32 lg:px-8 text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                        <span className="block text-white">عطلتك تبدأ من هنا</span>
                        <span className="block text-cyan-200">Wiqend - ويكند</span>
                    </h1>
                    <p className="mt-6 max-w-lg mx-auto text-xl text-cyan-100 sm:max-w-3xl">
                        استكشف أفضل الشاليهات، المزارع، والاستراحات في الكويت واحجز عطلتك القادمة بكل سهولة.
                    </p>
                </div>
            </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">تصفح حسب الفئة</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/properties?category=${encodeURIComponent(category.name)}`}
              className="block group text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-transform duration-300"
            >
              <div className={`w-24 h-24 rounded-full ${category.color} flex items-center justify-center mx-auto mb-4 text-4xl`}>
                {category.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-700 group-hover:text-teal-600">{category.name}</h3>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;

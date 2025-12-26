import { useState } from 'react';

const designs = [
  {
    id: 1,
    title: 'Bridal Mehndi',
    category: 'Bridal',
    image: 'https://images.pexels.com/photos/1877808/pexels-photo-1877808.jpeg',
  },
  {
    id: 2,
    title: 'Arabic Design',
    category: 'Arabic',
    image: 'https://images.pexels.com/photos/1721934/pexels-photo-1721934.jpeg',
  },
  {
    id: 3,
    title: 'Traditional Pattern',
    category: 'Traditional',
    image: 'https://images.pexels.com/photos/1721939/pexels-photo-1721939.jpeg',
  },
  {
    id: 4,
    title: 'Modern Minimalist',
    category: 'Modern',
    image: 'https://images.pexels.com/photos/2870318/pexels-photo-2870318.jpeg',
  },
  {
    id: 5,
    title: 'Full Hand Design',
    category: 'Bridal',
    image: 'https://images.pexels.com/photos/3692056/pexels-photo-3692056.jpeg',
  },
  {
    id: 6,
    title: 'Floral Pattern',
    category: 'Traditional',
    image: 'https://images.pexels.com/photos/1721938/pexels-photo-1721938.jpeg',
  },
];

const categories = ['All', 'Bridal', 'Arabic', 'Traditional', 'Modern'];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredDesigns =
    selectedCategory === 'All'
      ? designs
      : designs.filter((design) => design.category === selectedCategory);

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-800 to-orange-700 bg-clip-text text-transparent mb-4">
            Our Portfolio
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Browse through our collection of exquisite mehndi designs, each crafted with love and attention to detail.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-amber-700 to-orange-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDesigns.map((design) => (
            <div
              key={design.id}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className="aspect-square overflow-hidden bg-gray-100">
                <img
                  src={design.image}
                  alt={design.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-semibold mb-1">{design.title}</h3>
                  <p className="text-amber-300 text-sm">{design.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

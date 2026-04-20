import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Leaf, Fish, Beef } from 'lucide-react';

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  icon: React.ReactNode;
  isPopular?: boolean;
}

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: 'Butter Chicken',
      description: 'Tender chicken in rich creamy tomato gravy with authentic Indian spices',
      price: 450,
      category: 'meat',
      icon: <Leaf className="w-4 h-4" />,
      isPopular: true
    },
    {
      id: 2,
      name: 'Paneer Tikka',
      description: 'Cottage cheese marinated in spices and grilled in tandoor',
      price: 350,
      category: 'vegetarian',
      icon: <Leaf className="w-4 h-4" />,
      isPopular: true
    },
    {
      id: 3,
      name: 'Kachumber Salad',
      description: 'Fresh cucumber, tomato, onion salad with lemon dressing',
      price: 180,
      category: 'salads',
      icon: <Leaf className="w-4 h-4" />
    },
    {
      id: 4,
      name: 'Dal Makhani',
      description: 'Creamy black lentils cooked with butter and aromatic spices',
      price: 280,
      category: 'vegetarian',
      icon: <Leaf className="w-4 h-4" />
    },
    {
      id: 5,
      name: 'Fish Curry',
      description: 'Fresh fish cooked in traditional Indian curry with coconut milk',
      price: 420,
      category: 'seafood',
      icon: <Fish className="w-4 h-4" />
    },
    {
      id: 6,
      name: 'Chicken Biryani',
      description: 'Aromatic basmati rice with tender chicken and exotic spices',
      price: 380,
      category: 'meat',
      icon: <Leaf className="w-4 h-4" />
    },
    {
      id: 7,
      name: 'Palak Paneer',
      description: 'Cottage cheese in creamy spinach gravy with Indian spices',
      price: 320,
      category: 'vegetarian',
      icon: <Leaf className="w-4 h-4" />
    },
    {
      id: 8,
      name: 'Tomato Shorba',
      description: 'Light and tangy tomato soup with aromatic Indian herbs',
      price: 220,
      category: 'soups',
      icon: <Leaf className="w-4 h-4" />
    }
  ];

  const categories = [
    { id: 'all', name: 'All Items', count: menuItems.length },
    { id: 'vegetarian', name: 'Vegetarian', count: menuItems.filter(item => item.category === 'vegetarian').length },
    { id: 'meat', name: 'Meat', count: menuItems.filter(item => item.category === 'meat').length },
    { id: 'seafood', name: 'Seafood', count: menuItems.filter(item => item.category === 'seafood').length },
    { id: 'salads', name: 'Salads', count: menuItems.filter(item => item.category === 'salads').length },
    { id: 'soups', name: 'Soups', count: menuItems.filter(item => item.category === 'soups').length }
  ];

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4">
            Our Menu
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our carefully crafted dishes made with the finest ingredients
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                activeCategory === category.id
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.name} ({category.count})
            </motion.button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 relative"
            >
              {item.isPopular && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="absolute -top-3 -right-3 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1"
                >
                  <Star className="w-3 h-3 fill-current" />
                  <span>Popular</span>
                </motion.div>
              )}

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                    <span className="text-lg font-bold text-gray-900">₹{item.price}</span>
                  </div>
                  
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="mt-4 h-0.5 bg-gradient-to-r from-gray-200 to-gray-300"
              />
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gray-900 text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-colors duration-200"
          >
            View Full Menu
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Menu;

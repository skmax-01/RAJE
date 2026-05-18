import { motion } from 'framer-motion';

const CategoryPills = () => {
  const categories = [
    { name: 'For You', active: true },
    { name: 'Season Picks', active: false },
    { name: 'Off The Trail', active: false },
    { name: 'Historical', active: false },
    { name: 'Trekking', active: false }
  ];

  return (
    <div className="flex items-center space-x-4 px-12 mb-10 overflow-x-auto no-scrollbar py-2">
      {categories.map((category, index) => (
        <motion.button
          key={index}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`px-6 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
            category.active 
              ? 'bg-gradient-to-r from-primary to-primary-hover text-white shadow-[0_0_15px_rgba(255,122,89,0.3)]' 
              : 'glass-panel text-gray-400 hover:text-white hover:bg-white/10'
          }`}
        >
          {category.name}
        </motion.button>
      ))}
    </div>
  );
};

export default CategoryPills;

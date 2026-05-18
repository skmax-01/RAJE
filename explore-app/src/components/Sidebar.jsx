import { Home, Compass, Map as MapIcon, BookOpen, LifeBuoy, User } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const navItems = [
    { icon: <Home size={24} />, label: 'Home' },
    { icon: <Compass size={24} />, label: 'Explore', active: true },
    { icon: <MapIcon size={24} />, label: 'Trails' },
    { icon: <BookOpen size={24} />, label: 'Legends' },
    { icon: <LifeBuoy size={24} />, label: 'Support' },
    { icon: <User size={24} />, label: 'Profile' },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-24 flex flex-col items-center py-8 glass-panel z-50 border-r border-white/5 bg-surface/50">
      <div className="text-xl font-serif font-bold text-white mb-12 tracking-wider">RAJE</div>
      
      <div className="flex flex-col space-y-8 flex-grow">
        {navItems.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`relative group cursor-pointer p-3 rounded-2xl transition-all duration-300 ${
              item.active ? 'text-white' : 'text-gray-500 hover:text-white'
            }`}
          >
            {item.active && (
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-hover opacity-20 rounded-2xl blur-md" />
            )}
            <div className={`relative z-10 ${item.active ? 'text-primary drop-shadow-[0_0_10px_rgba(255,122,89,0.8)]' : ''}`}>
              {item.icon}
            </div>
            
            {/* Tooltip */}
            <div className="absolute left-16 top-1/2 -translate-y-1/2 bg-surface px-3 py-1.5 rounded-lg text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/5 text-white">
              {item.label}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;

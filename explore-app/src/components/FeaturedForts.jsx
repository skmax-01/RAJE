import { Star, MapPin, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const FeaturedForts = () => {
  const forts = [
    {
      name: 'Raigad Fort',
      location: 'Mahad, Raigad',
      rating: '4.9',
      difficulty: 'Moderate',
      distance: '120 km',
      image: 'https://images.unsplash.com/photo-1594957633215-4ba29e248b6b?q=80&w=600&auto=format&fit=crop'
    },
    {
      name: 'Sinhagad Fort',
      location: 'Pune, Maharashtra',
      rating: '4.8',
      difficulty: 'Easy',
      distance: '30 km',
      image: 'https://images.unsplash.com/photo-1620295130761-0b5c1c0e3579?q=80&w=600&auto=format&fit=crop'
    },
    {
      name: 'Rajgad Fort',
      location: 'Pune, Maharashtra',
      rating: '4.9',
      difficulty: 'Hard',
      distance: '60 km',
      image: 'https://images.unsplash.com/photo-1623824163935-86641ab4e339?q=80&w=600&auto=format&fit=crop'
    },
    {
      name: 'Torna Fort',
      location: 'Pune, Maharashtra',
      rating: '4.7',
      difficulty: 'Hard',
      distance: '65 km',
      image: 'https://images.unsplash.com/photo-1590483864455-824c6e64ec64?q=80&w=600&auto=format&fit=crop'
    }
  ];

  return (
    <section className="w-full px-12 pb-20">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-serif font-bold text-white mb-2">Featured Forts</h2>
          <p className="text-gray-400 text-sm">Handpicked trails for your next adventure</p>
        </div>
        <button className="text-primary hover:text-primary-hover text-sm font-medium flex items-center transition-colors">
          View All <ArrowUpRight size={16} className="ml-1" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {forts.map((fort, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="glass-panel rounded-3xl p-3 border border-white/5 group cursor-pointer"
          >
            <div className="relative h-48 rounded-2xl overflow-hidden mb-4">
              <img 
                src={fort.image} 
                alt={fort.name} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute top-3 right-3 glass-panel px-2 py-1 rounded-lg flex items-center space-x-1 border border-white/20">
                <Star size={12} className="text-yellow-400 fill-yellow-400" />
                <span className="text-xs font-medium text-white">{fort.rating}</span>
              </div>
            </div>
            
            <div className="px-2 pb-2">
              <h3 className="text-lg font-medium text-white mb-1">{fort.name}</h3>
              <div className="flex items-center text-gray-400 text-xs mb-4">
                <MapPin size={12} className="mr-1" />
                {fort.location}
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex space-x-2">
                  <span className="bg-surface px-2 py-1 rounded border border-white/5 text-[10px] text-gray-300">
                    {fort.difficulty}
                  </span>
                  <span className="bg-surface px-2 py-1 rounded border border-white/5 text-[10px] text-gray-300">
                    {fort.distance}
                  </span>
                </div>
                <button className="bg-white/5 hover:bg-primary text-white p-2 rounded-full transition-colors border border-white/10 group-hover:border-primary">
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedForts;

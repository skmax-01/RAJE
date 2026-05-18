import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';

const MapSection = () => {
  return (
    <section className="w-full px-12 py-10 mb-20">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-serif font-bold text-white mb-2">Interactive Map</h2>
          <p className="text-gray-400 text-sm">Explore fort locations and trekking routes</p>
        </div>
        <button className="bg-surface border border-white/10 hover:bg-white/5 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors">
          <Navigation size={16} className="mr-2" /> Open Full Map
        </button>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative w-full h-[500px] rounded-[32px] overflow-hidden border border-white/10 bg-surface-lighter flex items-center justify-center group"
      >
        {/* Mock Map Background (CSS Grid/Styling to simulate a dark map) */}
        <div className="absolute inset-0 opacity-20" style={{ 
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '50px 50px' 
        }}></div>
        
        {/* Map Image Mockup */}
        <div className="absolute inset-0 mix-blend-luminosity opacity-40">
           <img 
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop" 
            alt="Map Terrain" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80 pointer-events-none"></div>

        {/* Animated Map Pins */}
        <motion.div 
          className="absolute top-[40%] left-[30%] group/pin cursor-pointer"
          whileHover={{ scale: 1.2 }}
        >
          <div className="relative">
            <div className="w-4 h-4 rounded-full bg-primary animate-ping absolute inset-0"></div>
            <div className="w-4 h-4 rounded-full bg-primary relative z-10 shadow-[0_0_15px_rgba(255,122,89,1)]"></div>
          </div>
          {/* Tooltip */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 glass-panel px-3 py-2 rounded-lg text-xs font-medium opacity-0 group-hover/pin:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-20">
            Raigad Fort
          </div>
        </motion.div>

        <motion.div 
          className="absolute top-[60%] left-[55%] group/pin cursor-pointer"
          whileHover={{ scale: 1.2 }}
        >
          <div className="relative">
            <div className="w-4 h-4 rounded-full bg-white opacity-50 animate-ping absolute inset-0"></div>
            <div className="w-4 h-4 rounded-full bg-white relative z-10 shadow-[0_0_15px_rgba(255,255,255,0.8)]"></div>
          </div>
          <div className="absolute top-6 left-1/2 -translate-x-1/2 glass-panel px-3 py-2 rounded-lg text-xs font-medium opacity-0 group-hover/pin:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-20">
            Rajgad Fort
          </div>
        </motion.div>

        <motion.div 
          className="absolute top-[25%] left-[70%] group/pin cursor-pointer"
          whileHover={{ scale: 1.2 }}
        >
          <div className="relative">
            <div className="w-3 h-3 rounded-full bg-white opacity-50 animate-ping absolute inset-0"></div>
            <div className="w-3 h-3 rounded-full bg-white relative z-10"></div>
          </div>
          <div className="absolute top-5 left-1/2 -translate-x-1/2 glass-panel px-3 py-2 rounded-lg text-xs font-medium opacity-0 group-hover/pin:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-20">
            Torna Fort
          </div>
        </motion.div>

        {/* Floating UI on Map */}
        <div className="absolute bottom-6 left-6 glass-panel p-4 rounded-2xl border border-white/10 shadow-xl">
          <div className="text-xs text-gray-400 mb-1 uppercase tracking-wider">Current View</div>
          <div className="text-white font-medium flex items-center">
            <MapPin size={14} className="text-primary mr-2" />
            Sahyadri Range
          </div>
        </div>

      </motion.div>
    </section>
  );
};

export default MapSection;

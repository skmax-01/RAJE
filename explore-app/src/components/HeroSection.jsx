import { Search, Mic, ArrowRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-[85vh] flex items-center justify-between px-12 pt-8">
      {/* Left Content */}
      <div className="w-1/2 pr-12 z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase text-primary mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span>Uncover the past</span>
          </div>
          
          <h1 className="text-6xl lg:text-7xl font-sans font-bold leading-tight mb-6 text-white">
            Discover Hidden <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-light to-white">Forts of Maharashtra</span>
          </h1>
          
          <p className="text-lg text-gray-400 mb-10 max-w-xl font-light">
            Explore ancient trails, forgotten legends, and breathtaking landscapes through an immersive digital journey.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-md mb-10">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input 
              type="text" 
              className="w-full bg-surface-lighter/50 border border-white/10 text-white text-sm rounded-full focus:ring-primary focus:border-primary block pl-12 pr-12 py-4 glass-panel transition-all placeholder-gray-500" 
              placeholder="Search forts, places, trails..." 
            />
            <div className="absolute inset-y-0 right-4 flex items-center cursor-pointer">
              <Mic className="h-5 w-5 text-gray-400 hover:text-primary transition-colors" />
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <button className="bg-gradient-to-r from-primary to-primary-hover hover:shadow-[0_0_20px_rgba(255,122,89,0.4)] text-white px-8 py-4 rounded-full font-medium transition-all flex items-center space-x-2">
              <span>Explore Now</span>
              <ArrowRight size={18} />
            </button>
            <button className="flex items-center space-x-3 text-white hover:text-primary transition-colors group">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-primary/50 transition-colors bg-white/5">
                <Play size={18} className="ml-1" />
              </div>
              <span className="font-medium">Watch Story</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Right Visual */}
      <div className="w-1/2 relative h-[70vh]">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="w-full h-full relative"
        >
          {/* Blurred background glow */}
          <div className="absolute -inset-10 bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>
          
          <div className="relative w-full h-full rounded-[32px] overflow-hidden border border-white/10 group shadow-2xl">
            {/* The image should point to the existing raje folder image or placehold it */}
            <img 
              src="../../hero_background.png" 
              alt="Rajgad Fort" 
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000"
              onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1623824163935-86641ab4e339?q=80&w=1000&auto=format&fit=crop" }}
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80"></div>
            
            {/* Floating Tags */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-8 left-8 glass-panel px-4 py-2 rounded-full border border-white/20 flex items-center space-x-2"
            >
              <div className="w-2 h-2 rounded-full bg-green-400"></div>
              <span className="text-xs font-medium text-white">Hill Fort</span>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute bottom-12 right-8 glass-panel px-4 py-3 rounded-2xl border border-white/20 flex items-center space-x-3"
            >
              <div className="text-left">
                <div className="text-xs text-gray-300">Current Weather</div>
                <div className="text-sm font-medium text-white">24°C, Clear Skies</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

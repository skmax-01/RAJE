import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const LegendsSection = () => {
  return (
    <section className="relative w-full px-12 py-24 my-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 rounded-[40px] overflow-hidden mx-12">
        <div className="absolute inset-0 bg-[#0F0F12] opacity-80 z-10 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1590483864455-824c6e64ec64?q=80&w=1200&auto=format&fit=crop" 
          alt="Legends Background" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-20 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase text-white mb-6">
            <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(255,122,89,1)]"></span>
            <span>History Comes Alive</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            Legends of the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">Maratha Empire</span>
          </h2>
          
          <p className="text-gray-300 mb-12 max-w-xl text-lg font-light leading-relaxed">
            Immerse yourself in cinematic audio stories. Walk the exact paths where epic battles were fought and history was written in stone.
          </p>

          {/* Timeline Cards */}
          <div className="space-y-6">
            <motion.div 
              whileHover={{ x: 10 }}
              className="glass-panel p-6 rounded-2xl max-w-md flex items-center space-x-6 cursor-pointer border-l-4 border-l-primary hover:bg-white/5 transition-colors"
            >
              <button className="w-14 h-14 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
                <Play size={24} className="ml-1" />
              </button>
              <div>
                <div className="text-xs text-primary mb-1 font-medium tracking-wider uppercase">Episode 1</div>
                <h4 className="text-white font-medium text-lg">The Escape from Agra</h4>
                <div className="text-xs text-gray-400 mt-1">15 mins • Narrated by Historian</div>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ x: 10 }}
              className="glass-panel p-6 rounded-2xl max-w-md flex items-center space-x-6 cursor-pointer border-l-4 border-l-transparent hover:border-l-white/20 hover:bg-white/5 transition-colors opacity-70"
            >
              <button className="w-14 h-14 rounded-full bg-white/5 text-white flex items-center justify-center shrink-0">
                <Play size={24} className="ml-1" />
              </button>
              <div>
                <div className="text-xs text-gray-400 mb-1 font-medium tracking-wider uppercase">Episode 2</div>
                <h4 className="text-white font-medium text-lg">Battle of Pratapgad</h4>
                <div className="text-xs text-gray-500 mt-1">22 mins • Available Next Week</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LegendsSection;

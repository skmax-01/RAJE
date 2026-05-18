import { Camera, MessageCircle, Video } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full px-12 pt-16 pb-8 border-t border-white/5 relative z-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
        <div>
          <div className="text-2xl font-serif tracking-wider font-bold text-white mb-2">RAJE.</div>
          <p className="text-gray-400 text-sm max-w-sm">
            A digital gateway into the legacy of the Sahyadris. Explore forts, navigate treks, and experience history.
          </p>
        </div>
        
        <div className="flex space-x-8 mt-8 md:mt-0">
          <div className="flex flex-col space-y-3 text-sm">
            <span className="text-white font-medium mb-1">Explore</span>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors">Forts</a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors">Trails</a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors">Stories</a>
          </div>
          <div className="flex flex-col space-y-3 text-sm">
            <span className="text-white font-medium mb-1">Company</span>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy</a>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gradient-to-r from-white/0 via-white/10 to-white/0">
        <p className="text-xs text-gray-500 mb-4 md:mb-0">
          &copy; 2026 RAJE Concept. All rights reserved.
        </p>
        
        <div className="flex space-x-4">
          <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
            <Camera size={14} />
          </a>
          <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
            <MessageCircle size={14} />
          </a>
          <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
            <Video size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

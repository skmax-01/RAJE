import React from 'react';
import Sidebar from './components/Sidebar';
import HeroSection from './components/HeroSection';
import CategoryPills from './components/CategoryPills';
import FeaturedForts from './components/FeaturedForts';
import LegendsSection from './components/LegendsSection';
import MapSection from './components/MapSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background text-white font-sans overflow-x-hidden selection:bg-primary selection:text-white relative">
      {/* Background ambient light */}
      <div className="fixed top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] pointer-events-none -z-10"></div>
      <div className="fixed bottom-0 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      
      <Sidebar />
      
      <main className="pl-24 w-full">
        <HeroSection />
        <CategoryPills />
        <FeaturedForts />
        <LegendsSection />
        <MapSection />
        <Footer />
      </main>
    </div>
  );
}

export default App;

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import EquipmentShowcase from './components/EquipmentShowcase';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import FeaturedMachinery from './components/FeaturedMachinery';
import Gallery from './components/Gallery';
import CtaSection from './components/CtaSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const navItems = [
    { id: 'equipment', label: 'Equipment' },
    { id: 'services', label: 'Services' },
    { id: 'gallery', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 w-full bg-construction-black/95 backdrop-blur-sm z-50 py-3 md:py-4 border-b border-construction-steel">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <div className="font-heading text-lg md:text-2xl font-bold text-white">
            <span className="text-primary-yellow">ETE</span> Ltd
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex gap-6 xl:gap-8">
            {navItems.map((item) => (
              <button 
                key={item.id} 
                onClick={() => scrollToSection(item.id)} 
                className="text-gray-300 hover:text-primary-yellow transition-colors font-body text-sm uppercase tracking-wider"
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => scrollToSection('contact')}
            className="hidden lg:block px-5 xl:px-6 py-2 bg-primary-yellow text-construction-black font-heading font-bold text-sm uppercase tracking-wider hover:bg-yellow-400 transition-colors"
          >
            Get Quote
          </button>

          {/* Hamburger Menu Button */}
          <button
            className="lg:hidden p-2 text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`w-full h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`w-full h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="py-4 flex flex-col gap-4 border-t border-construction-steel mt-4">
                {navItems.map((item) => (
                  <button 
                    key={item.id} 
                    onClick={() => scrollToSection(item.id)} 
                    className="text-gray-300 hover:text-primary-yellow transition-colors font-body text-base uppercase tracking-wider text-left py-2"
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-6 py-3 bg-primary-yellow text-construction-black font-heading font-bold text-base uppercase tracking-wider hover:bg-yellow-400 transition-colors text-center mt-2"
                >
                  Get Quote
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-construction-gray">
      <Navbar />
      <main>
        <Hero />
        <EquipmentShowcase />
        <Services />
        <WhyChooseUs />
        <FeaturedMachinery />
        <div id="gallery">
          <Gallery />
        </div>
        <CtaSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

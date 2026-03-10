import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const Hero = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const scrollToEquipment = () => {
    document.getElementById('equipment')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={ref} className="relative h-screen min-h-[600px] sm:min-h-[700px] overflow-hidden">
      <motion.div 
        style={{ y, scale }}
        className="absolute inset-0 z-0"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url('/machines/Track-1.png')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-construction-black/95 via-construction-black/80 to-construction-black/40 sm:via-construction-black/70 md:via-construction-black/60" />
      </motion.div>

      <div className="absolute inset-0 z-10 hidden sm:block">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary-yellow/30 rounded-full particle"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: '100%',
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${6 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-20 container mx-auto px-4 h-full flex items-center pt-16 sm:pt-0">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl"
        >
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="inline-block text-primary-yellow font-heading text-xs sm:text-sm md:text-lg tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-4"
          >
            <span className="hidden sm:inline">Equipment Tech Engineering & Procurement Ltd</span>
            <span className="sm:hidden">ETE Ltd</span>
          </motion.span>
          
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-heading font-bold text-white leading-[1.1] sm:leading-tight mb-4 sm:mb-6">
            HEAVY EQUIPMENT
            <br />
            <span className="text-primary-yellow">RENTAL</span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-base sm:text-xl md:text-2xl text-gray-300 font-body mb-6 sm:mb-8 max-w-lg"
          >
            Built For Performance — Reliable machinery for construction, roadworks and engineering projects.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-row gap-2 sm:gap-4"
          >
            <button
              onClick={scrollToEquipment}
              className="flex-1 px-4 sm:px-8 py-3 sm:py-4 bg-primary-yellow text-construction-black font-heading font-semibold text-xs sm:text-lg uppercase tracking-wider hover:bg-yellow-400 transition-all duration-300 hover:scale-105 text-center"
            >
              View Equipment
            </button>
            <button
              onClick={scrollToContact}
              className="flex-1 px-4 sm:px-8 py-3 sm:py-4 border-2 border-white text-white font-heading font-semibold text-xs sm:text-lg uppercase tracking-wider hover:bg-white hover:text-construction-black transition-all duration-300 text-center"
            >
              Request Quote
            </button>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        style={{ opacity }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 sm:w-6 h-8 sm:h-10 border-2 border-white/50 rounded-full flex justify-center pt-1.5 sm:pt-2"
        >
          <div className="w-1 h-2 sm:h-3 bg-white/70 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;

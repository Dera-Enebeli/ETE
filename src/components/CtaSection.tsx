import { motion } from 'framer-motion';

const CtaSection = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-construction-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('/machines/Track-1.png')] bg-cover bg-center" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-heading text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
            NEED EQUIPMENT FOR <br />
            <span className="text-primary-yellow">YOUR PROJECT?</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto mb-6 sm:mb-8 px-4">
            Get in touch with us today for a free quote. Our team is ready to help you find the perfect equipment for your needs.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={scrollToContact}
            className="px-8 sm:px-10 py-3 sm:py-5 bg-primary-yellow text-construction-black font-heading font-bold text-base sm:text-xl uppercase tracking-wider hover:bg-yellow-400 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Call Now
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaSection;

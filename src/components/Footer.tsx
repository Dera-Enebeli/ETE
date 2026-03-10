import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-construction-black py-8 sm:py-12 border-t border-construction-steel">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="font-heading text-lg sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4 px-2">
            EQUIPMENT TECH ENGINEERING & PROCUREMENT LTD
          </h3>
          <p className="text-primary-yellow font-body text-base sm:text-lg mb-4 sm:mb-6">
            Heavy Equipment Rental Services
          </p>
          <div className="flex justify-center items-center gap-2 text-gray-400">
            <span className="w-2 h-2 bg-primary-yellow rounded-full animate-pulse"></span>
            <span className="text-sm">Serving Nigeria</span>
          </div>
        </motion.div>

        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-construction-steel flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs sm:text-sm text-center md:text-left">
            © {new Date().getFullYear()} ETE Ltd. All rights reserved.
          </p>
          <div className="flex gap-4 sm:gap-6">
            <a href="#equipment" className="text-gray-400 hover:text-primary-yellow transition-colors text-xs sm:text-sm">
              Equipment
            </a>
            <a href="#services" className="text-gray-400 hover:text-primary-yellow transition-colors text-xs sm:text-sm">
              Services
            </a>
            <a href="#contact" className="text-gray-400 hover:text-primary-yellow transition-colors text-xs sm:text-sm">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

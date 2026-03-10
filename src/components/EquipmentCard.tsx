import { motion } from 'framer-motion';

interface EquipmentCardProps {
  name: string;
  price: string;
  image: string;
  index: number;
}

const EquipmentCard = ({ name, price, image, index }: EquipmentCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-construction-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <div className="p-4 sm:p-6">
        <h3 className="font-heading text-lg sm:text-xl md:text-2xl font-bold text-construction-black mb-1 sm:mb-2 group-hover:text-primary-yellow transition-colors duration-300 line-clamp-1">
          {name}
        </h3>
        <p className="text-xl sm:text-2xl font-bold text-primary-yellow mb-3 sm:mb-4">
          ₦{price}
          <span className="text-sm text-gray-500 font-normal">/day</span>
        </p>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-2.5 sm:py-3 bg-construction-black text-white font-heading font-semibold uppercase tracking-wider hover:bg-primary-yellow hover:text-construction-black transition-colors duration-300 text-sm sm:text-base"
        >
          Rent Now
        </motion.button>
      </div>
    </motion.div>
  );
};

export default EquipmentCard;

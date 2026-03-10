import { motion } from 'framer-motion';
import EquipmentCard from './EquipmentCard';

const equipment = [
  {
    name: 'CAT 312 Excavator',
    price: '380,000',
    image: '/machines/Track-1.png',
  },
  {
    name: 'CAT D6H Dozer',
    price: '330,000',
    image: '/machines/Track-2.png',
  },
  {
    name: 'Dynapac Roller',
    price: '330,000',
    image: '/machines/Track-3.png',
  },
  {
    name: 'CAT 120G Grader',
    price: '430,000',
    image: '/machines/Track-4.png',
  },
  {
    name: 'Mack Truck',
    price: '200,000',
    image: '/machines/Track-5.png',
  },
];

const EquipmentShowcase = () => {
  return (
    <section id="equipment" className="py-12 sm:py-16 md:py-20 bg-construction-gray">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-construction-black mb-3 sm:mb-4">
            OUR <span className="text-primary-yellow">EQUIPMENT</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Premium heavy machinery available for rental. All equipment maintained to the highest standards.
          </p>
          <p className="text-sm text-red-600 mt-2 font-medium">* All rentals exclude diesel</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6">
          {equipment.map((item, index) => (
            <EquipmentCard
              key={item.name}
              name={item.name}
              price={item.price}
              image={item.image}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EquipmentShowcase;

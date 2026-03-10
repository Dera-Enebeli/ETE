import { motion } from 'framer-motion';

const machines = [
  {
    name: 'CAT 312 Excavator',
    category: 'Excavator',
    image: '/machines/Track-1.png',
  },
  {
    name: 'CAT D6H Dozer',
    category: 'Bulldozer',
    image: '/machines/Track-2.png',
  },
  {
    name: 'Dynapac Roller',
    category: 'Roller',
    image: '/machines/Track-3.png',
  },
  {
    name: 'CAT 120G Grader',
    category: 'Grader',
    image: '/machines/Track-4.png',
  },
  {
    name: 'Mack Truck',
    category: 'Truck',
    image: '/machines/Track-5.png',
  },
];

const FeaturedMachinery = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-construction-gray overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-10 md:mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-construction-black mb-3 sm:mb-4">
            FEATURED <span className="text-primary-yellow">MACHINERY</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Our premium fleet of heavy equipment
          </p>
        </motion.div>

        <div className="relative -mx-4 px-4">
          <div className="flex gap-3 sm:gap-4 md:gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
            {machines.map((machine, index) => (
              <motion.div
                key={machine.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="flex-shrink-0 w-64 sm:w-72 md:w-80 lg:w-96 snap-start"
              >
                <div className="relative rounded-xl overflow-hidden shadow-2xl">
                  <div className="aspect-[4/3]">
                    <img
                      src={machine.image}
                      alt={machine.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-construction-black/90 via-construction-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                    <span className="inline-block px-2 sm:px-3 py-1 bg-primary-yellow text-construction-black text-xs font-heading font-bold uppercase tracking-wider rounded mb-2">
                      {machine.category}
                    </span>
                    <h3 className="font-heading text-lg sm:text-xl md:text-2xl font-bold text-white">
                      {machine.name}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedMachinery;

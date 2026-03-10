import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Road Construction Project',
    location: 'Lagos',
    image: '/machines/Track-1.png',
  },
  {
    title: 'Building Foundation',
    location: 'Abuja',
    image: '/machines/Track-2.png',
  },
  {
    title: 'Site Development',
    location: 'Port Harcourt',
    image: '/machines/Track-3.png',
  },
  {
    title: 'Infrastructure Work',
    location: 'Kano',
    image: '/machines/Track-4.png',
  },
  {
    title: 'Commercial Project',
    location: 'Ibadan',
    image: '/machines/Track-5.png',
  },
];

const Gallery = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-10 md:mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-construction-black mb-3 sm:mb-4">
            PROJECT <span className="text-primary-yellow">GALLERY</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Recent projects completed with our equipment
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-2 sm:gap-4">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="group relative rounded-lg overflow-hidden shadow-lg cursor-pointer"
            >
              <div className="aspect-square">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-construction-black/0 group-hover:bg-construction-black/70 transition-all duration-300 flex items-center justify-center">
                <div className="text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-2 sm:p-4">
                  <h3 className="font-heading text-xs sm:text-lg md:text-xl font-bold text-white mb-1">
                    {project.title}
                  </h3>
                  <p className="text-primary-yellow text-xs sm:text-sm">{project.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;

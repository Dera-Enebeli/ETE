import { motion } from 'framer-motion';

const benefits = [
  {
    title: 'Reliable Machinery',
    description: 'Well-maintained fleet of equipment ready for any challenge',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    stat: '100+',
    statLabel: 'Machines',
  },
  {
    title: 'Experienced Operators',
    description: 'Skilled professionals with years of industry expertise',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    stat: '50+',
    statLabel: 'Operators',
  },
  {
    title: 'Competitive Rates',
    description: 'Transparent pricing with no hidden costs',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    stat: '10+',
    statLabel: 'Years',
  },
  {
    title: 'Fast Deployment',
    description: 'Quick equipment delivery to any project site',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    stat: '24h',
    statLabel: 'Delivery',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-construction-black">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 sm:mb-4">
            WHY CHOOSE <span className="text-primary-yellow">US</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Trusted by construction companies across Nigeria
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-construction-steel p-6 sm:p-8 rounded-lg text-center group hover:bg-primary-yellow transition-all duration-300"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="inline-flex items-center justify-center text-primary-yellow mb-3 sm:mb-4 group-hover:text-construction-black"
              >
                {benefit.icon}
              </motion.div>
              <div className="text-3xl sm:text-4xl font-heading font-bold text-primary-yellow mb-1 sm:mb-2 group-hover:text-construction-black">
                {benefit.stat}
              </div>
              <div className="text-xs sm:text-sm text-gray-400 mb-3 sm:mb-4 uppercase tracking-wider group-hover:text-construction-steel">
                {benefit.statLabel}
              </div>
              <h3 className="font-heading text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 group-hover:text-construction-black">
                {benefit.title}
              </h3>
              <p className="text-gray-400 text-sm group-hover:text-construction-steel">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

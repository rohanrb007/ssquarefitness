import { motion } from 'framer-motion';
import { Dumbbell, Activity, Flame, Heart, PersonStanding } from 'lucide-react';

const services = [
  {
    icon: <PersonStanding size={32} />,
    title: "Personal Training",
    description: "One-on-one coaching tailored to your specific goals and fitness level."
  },
  {
    icon: <Flame size={32} />,
    title: "Weight Loss Programs",
    description: "Comprehensive diet and exercise plans designed to shed fat efficiently."
  },
  {
    icon: <Dumbbell size={32} />,
    title: "Strength Training",
    description: "Build muscle mass and increase raw power with our heavy lifting zones."
  },
  {
    icon: <Activity size={32} />,
    title: "Cardio & Functional",
    description: "Improve endurance and daily mobility with top-tier cardio machines."
  },
  {
    icon: <Heart size={32} />,
    title: "Group Classes",
    description: "High-energy group sessions like Zumba, HIIT, and Yoga."
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-gym-black relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gym-red font-sans font-bold uppercase tracking-wider mb-2"
          >
            What We Offer
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-white mb-6"
          >
            OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-gym-red to-red-500">SERVICES</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-gym-darkgray p-8 rounded-sm group hover:bg-gym-red transition-colors duration-300 relative overflow-hidden"
            >
              <div className="absolute -right-8 -top-8 text-white/5 transform rotate-12 group-hover:text-black/10 transition-colors duration-300 pointer-events-none">
                {service.icon}
              </div>
              
              <div className="text-gym-red mb-6 group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-heading font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 group-hover:text-gray-200 transition-colors duration-300 font-sans">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

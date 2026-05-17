import { motion } from 'framer-motion';
import { Instagram, Twitter, Facebook } from 'lucide-react';

const trainers = [
  {
    name: "John Doe",
    specialty: "Head Coach & Powerlifting",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1974&auto=format&fit=crop"
  },
  {
    name: "Jane Smith",
    specialty: "Yoga & Flexibility",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "Mike Johnson",
    specialty: "Bodybuilding & Nutrition",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
  }
];

const Trainers = () => {
  return (
    <section id="trainers" className="py-24 bg-gym-black relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gym-red font-sans font-bold uppercase tracking-wider mb-2"
          >
            Expert Team
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-white mb-6"
          >
            MEET OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-gym-red to-red-500">TRAINERS</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="group relative overflow-hidden rounded-sm"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-gym-black via-gym-black/40 to-transparent opacity-80 transition-opacity duration-300"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-heading font-bold text-white mb-1">{trainer.name}</h3>
                <p className="text-gym-red font-sans text-sm font-semibold uppercase mb-4">{trainer.specialty}</p>
                
                <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  <a href="#" className="text-white hover:text-gym-red transition-colors"><Instagram size={20} /></a>
                  <a href="#" className="text-white hover:text-gym-red transition-colors"><Twitter size={20} /></a>
                  <a href="#" className="text-white hover:text-gym-red transition-colors"><Facebook size={20} /></a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;

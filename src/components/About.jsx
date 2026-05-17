import { motion } from 'framer-motion';
import { Target, Users, Zap } from 'lucide-react';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="py-24 bg-gym-darkgray relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 p-2 bg-gym-black rounded-sm transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop" 
                alt="Gym Interior" 
                className="w-full h-auto object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <div className="absolute top-1/2 -right-8 w-64 h-64 bg-gym-red rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10"></div>
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-5 -z-10"></div>
          </motion.div>

          {/* Text Side */}
          <div className="lg:w-1/2">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.h3 variants={itemVariants} className="text-gym-red font-sans font-bold uppercase tracking-wider mb-2">Our Story</motion.h3>
              <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
                MORE THAN JUST A <span className="text-transparent bg-clip-text bg-gradient-to-r from-gym-red to-red-500">GYM</span>
              </motion.h2>
              <motion.p variants={itemVariants} className="text-gray-400 mb-8 font-sans leading-relaxed">
                At S Square Fitness, we believe that fitness is a journey, not a destination. Founded with the mission to help individuals build strength, confidence, and healthier lifestyles, we provide state-of-the-art equipment, expert guidance, and a motivating atmosphere. Whether you are a beginner or an elite athlete, you will find your community here.
              </motion.p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                <motion.div variants={itemVariants} className="flex gap-4">
                  <div className="bg-gym-black p-3 rounded-sm text-gym-red self-start">
                    <Target size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading text-xl font-bold mb-2">Our Mission</h4>
                    <p className="text-gray-400 text-sm">To empower you to reach your physical peak through science-based training.</p>
                  </div>
                </motion.div>
                
                <motion.div variants={itemVariants} className="flex gap-4">
                  <div className="bg-gym-black p-3 rounded-sm text-gym-red self-start">
                    <Users size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading text-xl font-bold mb-2">Community</h4>
                    <p className="text-gray-400 text-sm">Join a supportive network of like-minded individuals driving each other.</p>
                  </div>
                </motion.div>
                
                <motion.div variants={itemVariants} className="flex gap-4">
                  <div className="bg-gym-black p-3 rounded-sm text-gym-red self-start">
                    <Zap size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading text-xl font-bold mb-2">Energy</h4>
                    <p className="text-gray-400 text-sm">Experience high-energy workouts designed to maximize results.</p>
                  </div>
                </motion.div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;

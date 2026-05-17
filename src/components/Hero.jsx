import { motion } from 'framer-motion';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-gym-black/90 via-gym-black/70 to-transparent z-10" />
        {/* We will use a placeholder high energy gym background since we don't have images yet */}
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Gym background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-3xl">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-gym-red font-sans font-bold tracking-widest uppercase mb-4 text-sm md:text-base"
          >
            Transform Your Body, Transform Your Life.
          </motion.h2>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-white leading-tight mb-6"
          >
            BUILD YOUR <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gym-red to-red-500">
              ULTIMATE
            </span> PHYSIQUE
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-gray-300 text-lg md:text-xl mb-10 max-w-xl font-sans"
          >
            Join S Square Fitness to push your limits, build strength, and achieve the results you've always wanted with our premium facilities and expert trainers.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              to="plans"
              smooth={true}
              duration={500}
              className="bg-gym-red hover:bg-gym-darkred text-white text-center px-8 py-4 rounded-sm transition-colors cursor-pointer uppercase font-bold tracking-wider text-sm clip-path-slant"
            >
              Join Now
            </Link>
            <Link
              to="contact"
              smooth={true}
              duration={500}
              className="bg-transparent border-2 border-white hover:border-gym-red hover:text-gym-red text-white text-center px-8 py-4 rounded-sm transition-colors cursor-pointer uppercase font-bold tracking-wider text-sm"
            >
              Book Free Trial
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

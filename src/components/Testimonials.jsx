import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Alex Johnson",
    text: "Joining S Square Fitness completely changed my life. The trainers are incredible, and the community is so supportive. I've lost 30lbs and gained so much confidence.",
    role: "Member since 2023"
  },
  {
    name: "Sarah Williams",
    text: "The best facility in the city. The equipment is top-notch, and the group classes push me harder than I could ever push myself.",
    role: "Member since 2022"
  },
  {
    name: "Mike Davies",
    text: "I was intimidated to start lifting, but the personal trainers here made me feel right at home. Now I'm competing in local powerlifting meets!",
    role: "Member since 2024"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-gym-darkgray relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gym-red font-sans font-bold uppercase tracking-wider mb-2"
          >
            Success Stories
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-white mb-6"
          >
            CLIENT <span className="text-transparent bg-clip-text bg-gradient-to-r from-gym-red to-red-500">TESTIMONIALS</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="bg-gym-black p-8 rounded-sm relative border border-gray-800 hover:border-gym-red transition-colors duration-300"
            >
              <Quote className="text-gym-red/20 absolute top-4 right-4 w-16 h-16" />
              <p className="text-gray-300 font-sans italic mb-8 relative z-10">"{testimonial.text}"</p>
              <div>
                <h4 className="text-xl font-heading font-bold text-white uppercase">{testimonial.name}</h4>
                <p className="text-gym-red font-sans text-sm font-semibold">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-gym-red rounded-full mix-blend-multiply filter blur-[100px] opacity-10 -z-0"></div>
    </section>
  );
};

export default Testimonials;

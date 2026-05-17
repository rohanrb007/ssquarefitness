import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gym-darkgray relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gym-red font-sans font-bold uppercase tracking-wider mb-2"
          >
            Get In Touch
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-white mb-6"
          >
            START YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-gym-red to-red-500">JOURNEY</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-heading font-bold text-white mb-8">Contact Information</h3>
            
            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="bg-gym-black p-3 rounded-sm text-gym-red">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-1 font-heading uppercase">Location</h4>
                  <p className="text-gray-400 font-sans">123 Fitness Ave, Muscle City, NY 10001</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-gym-black p-3 rounded-sm text-gym-red">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-1 font-heading uppercase">Phone</h4>
                  <p className="text-gray-400 font-sans">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gym-black p-3 rounded-sm text-gym-red">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-1 font-heading uppercase">Email</h4>
                  <p className="text-gray-400 font-sans">info@ssquarefitness.com</p>
                </div>
              </div>
            </div>

            <div className="bg-gym-black p-6 rounded-sm border-l-4 border-gym-red">
              <h4 className="text-xl font-heading font-bold text-white mb-2 uppercase">Working Hours</h4>
              <p className="text-gray-400 font-sans mb-1">Mon - Fri: 5:00 AM - 11:00 PM</p>
              <p className="text-gray-400 font-sans">Sat - Sun: 7:00 AM - 9:00 PM</p>
            </div>
            
            {/* WhatsApp Button */}
            <a 
              href="https://wa.me/15551234567" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1DA851] text-white px-8 py-4 rounded-sm transition-colors cursor-pointer uppercase font-bold tracking-wider text-sm font-sans"
            >
              Chat on WhatsApp
            </a>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gym-black p-8 rounded-sm"
          >
            <h3 className="text-2xl font-heading font-bold text-white mb-8">Send Us a Message</h3>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-400 text-sm font-bold mb-2 font-sans uppercase">Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-gym-darkgray border border-gray-800 text-white px-4 py-3 rounded-sm focus:outline-none focus:border-gym-red transition-colors font-sans"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 text-sm font-bold mb-2 font-sans uppercase">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-gym-darkgray border border-gray-800 text-white px-4 py-3 rounded-sm focus:outline-none focus:border-gym-red transition-colors font-sans"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-gray-400 text-sm font-bold mb-2 font-sans uppercase">Subject</label>
                <input 
                  type="text" 
                  className="w-full bg-gym-darkgray border border-gray-800 text-white px-4 py-3 rounded-sm focus:outline-none focus:border-gym-red transition-colors font-sans"
                  placeholder="Free Trial Request"
                />
              </div>

              <div>
                <label className="block text-gray-400 text-sm font-bold mb-2 font-sans uppercase">Message</label>
                <textarea 
                  rows="4"
                  className="w-full bg-gym-darkgray border border-gray-800 text-white px-4 py-3 rounded-sm focus:outline-none focus:border-gym-red transition-colors font-sans resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-gym-red hover:bg-gym-darkred text-white flex items-center justify-center gap-2 px-8 py-4 rounded-sm transition-colors uppercase font-bold tracking-wider text-sm font-sans"
              >
                Send Message <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

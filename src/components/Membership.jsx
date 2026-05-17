import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
  {
    name: "Monthly Plan",
    price: "$49",
    duration: "/ month",
    features: ["Access to gym equipment", "1 Group class per week", "Locker room access", "Free Wi-Fi"],
    isPopular: false
  },
  {
    name: "Quarterly Plan",
    price: "$129",
    duration: "/ 3 months",
    features: ["All Monthly features", "Unlimited group classes", "1 Personal training session", "Nutritional guidance"],
    isPopular: true
  },
  {
    name: "Annual Plan",
    price: "$399",
    duration: "/ year",
    features: ["All Quarterly features", "Unlimited personal training", "Free guest pass monthly", "Exclusive VIP area access"],
    isPopular: false
  }
];

const Membership = () => {
  return (
    <section id="plans" className="py-24 bg-gym-darkgray relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gym-red font-sans font-bold uppercase tracking-wider mb-2"
          >
            Pricing
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-white mb-6"
          >
            MEMBERSHIP <span className="text-transparent bg-clip-text bg-gradient-to-r from-gym-red to-red-500">PLANS</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className={`bg-gym-black rounded-sm border ${
                plan.isPopular ? 'border-gym-red scale-105 shadow-2xl shadow-gym-red/20 z-10' : 'border-gray-800 hover:border-gray-600'
              } p-8 relative flex flex-col transition-all duration-300`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gym-red text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <div className="text-center mb-8 border-b border-gray-800 pb-8">
                <h3 className="text-xl font-heading font-bold text-white mb-4 uppercase">{plan.name}</h3>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-5xl font-heading font-bold text-white">{plan.price}</span>
                  <span className="text-gray-400 font-sans mb-2">{plan.duration}</span>
                </div>
              </div>

              <div className="flex-grow">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-300 font-sans">
                      <div className="bg-gym-red/20 text-gym-red p-1 rounded-full">
                        <Check size={16} strokeWidth={3} />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button className={`w-full py-4 rounded-sm font-bold uppercase tracking-wider transition-colors ${
                plan.isPopular 
                  ? 'bg-gym-red hover:bg-gym-darkred text-white' 
                  : 'bg-gym-darkgray hover:bg-gray-700 text-white'
              }`}>
                Choose Plan
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Membership;

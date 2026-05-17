import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

const BMICalculator = () => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [message, setMessage] = useState('');

  const calculateBMI = (e) => {
    e.preventDefault();
    if (height === 0 || weight === 0) return;

    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
    setBmi(bmiValue);

    if (bmiValue < 18.5) {
      setMessage('Underweight');
    } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
      setMessage('Normal weight');
    } else if (bmiValue >= 25 && bmiValue < 29.9) {
      setMessage('Overweight');
    } else {
      setMessage('Obesity');
    }
  };

  return (
    <section className="py-24 bg-gym-black relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center bg-gym-darkgray rounded-sm overflow-hidden border border-gray-800">
          
          <div className="lg:w-1/2 p-8 md:p-12">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gym-red font-sans font-bold uppercase tracking-wider mb-2"
            >
              Know Your Body
            </motion.h3>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-heading font-bold text-white mb-6"
            >
              BMI <span className="text-transparent bg-clip-text bg-gradient-to-r from-gym-red to-red-500">CALCULATOR</span>
            </motion.h2>
            <p className="text-gray-400 font-sans mb-8">
              Use our BMI calculator to check your body mass index and understand your health status. This is a great starting point for your fitness journey.
            </p>

            <form onSubmit={calculateBMI} className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="w-full">
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="Height / cm"
                    className="w-full bg-gym-black border border-gray-700 text-white px-4 py-3 rounded-sm focus:outline-none focus:border-gym-red transition-colors font-sans"
                    required
                  />
                </div>
                <div className="w-full">
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="Weight / kg"
                    className="w-full bg-gym-black border border-gray-700 text-white px-4 py-3 rounded-sm focus:outline-none focus:border-gym-red transition-colors font-sans"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                className="bg-gym-red hover:bg-gym-darkred text-white px-8 py-3 rounded-sm transition-colors uppercase font-bold tracking-wider text-sm font-sans w-full sm:w-auto"
              >
                Calculate Now
              </button>
            </form>

            {bmi && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-8 p-6 bg-gym-black border-l-4 border-gym-red rounded-sm flex items-center gap-4"
              >
                <div className="bg-gym-darkgray p-3 rounded-sm text-gym-red">
                  <Activity size={32} />
                </div>
                <div>
                  <h4 className="text-xl font-heading font-bold text-white">Your BMI is: {bmi}</h4>
                  <p className="text-gym-red font-sans font-bold uppercase">{message}</p>
                </div>
              </motion.div>
            )}
          </div>

          <div className="lg:w-1/2 h-full hidden lg:block">
            <img 
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop" 
              alt="BMI Calculator" 
              className="w-full h-full object-cover grayscale"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default BMICalculator;

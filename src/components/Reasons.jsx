import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Heart, Smile, Sun } from 'lucide-react';

const reasons = [
  {
    icon: <Heart className="w-8 h-8 text-rose-500" />,
    title: "Your Kindness",
    description: "You have the biggest heart I know. Always caring, always loving."
  },
  {
    icon: <Smile className="w-8 h-8 text-amber-500" />,
    title: "Your Smile",
    description: "It lights up my darkest days and makes everything better."
  },
  {
    icon: <Sun className="w-8 h-8 text-yellow-500" />,
    title: "Your Energy",
    description: "You bring so much joy and positivity into my life."
  },
  {
    icon: <Star className="w-8 h-8 text-purple-500" />,
    title: "Your Support",
    description: "You're my biggest cheerleader, always believing in me."
  }
];

const Reasons = () => {
    const [selectedId, setSelectedId] = useState(null);

  return (
    <section className="py-20 bg-white/50 backdrop-blur-sm rounded-3xl shadow-xl mx-4 md:mx-0">
      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-serif text-center mb-16 text-rose-800"
      >
        Why I Love You
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-8 max-w-4xl mx-auto">
        {reasons.map((reason, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ scale: 1.03 }}
            className="bg-white p-8 rounded-2xl shadow-md border-b-4 border-rose-200 flex items-start space-x-4 cursor-pointer hover:shadow-xl transition-shadow"
            onClick={() => setSelectedId(index === selectedId ? null : index)}
          >
            <div className="bg-rose-50 p-3 rounded-full">
                {reason.icon}
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{reason.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {reason.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Reasons;

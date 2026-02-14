import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const message = "My dearest,\n\nOn this special day, I just want to remind you how incredibly amazing you are. You make every day brighter just by being in it. Here's to another year of laughter, adventures, and making memories together.\n\nHappy Birthday Khargosh! ❤️";

const Wishes = () => {
    const [text, setText] = useState('');
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (isInView) {
            let i = 0;
            const timer = setInterval(() => {
                setText(message.slice(0, i));
                i++;
                if (i > message.length) {
                    clearInterval(timer);
                }
            }, 50);
            return () => clearInterval(timer);
        }
    }, [isInView]);

  return (
    <section ref={ref} className="py-20 flex justify-center items-center min-h-[60vh] bg-rose-900 text-rose-50 rounded-3xl mx-4 my-20 shadow-2xl relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-48 h-48 bg-rose-400 rounded-full blur-3xl"></div>
        </div>

      <div className="max-w-2xl px-8 z-10 text-center md:text-left">
        <h2 className="text-3xl md:text-5xl font-serif mb-8 text-rose-200">A Letter for You</h2>
        <div className="font-mono text-lg md:text-xl leading-relaxed whitespace-pre-wrap min-h-[200px]">
            {text}
            <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="inline-block w-2 h-5 bg-rose-400 ml-1 align-middle"
            />
        </div>
      </div>
    </section>
  );
};

export default Wishes;

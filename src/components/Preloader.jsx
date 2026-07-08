import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval;
    if (progress < 100) {
      interval = setInterval(() => {
        setProgress(prev => {
          const next = prev + Math.floor(Math.random() * 10) + 1;
          return next >= 100 ? 100 : next;
        });
      }, 50);
    } else {
      setTimeout(() => {
        onComplete();
      }, 800); // Wait a bit at 100% before firing complete
    }

    return () => clearInterval(interval);
  }, [progress, onComplete]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: "-100%", transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-[9999] bg-black text-white flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 overflow-hidden flex flex-col items-center">
        {/* Animated Geometric Shape */}
        <motion.svg 
          width="120" height="120" viewBox="0 0 120 120"
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="mb-8 drop-shadow-[0_0_20px_rgba(139,92,246,0.6)]"
        >
          <motion.path
            fill="transparent"
            strokeWidth="4"
            stroke="url(#gradient)"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: progress / 100 }}
            d="M 60 10 A 50 50 0 1 1 59.9 10"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="50%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
        </motion.svg>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-[8vw] md:text-[5vw] font-black leading-none tracking-tighter premium-gradient-text"
        >
          {progress}%
        </motion.div>
        
        <div className="w-[300px] h-1.5 bg-white/10 mt-6 rounded-full overflow-hidden shadow-inner relative">
          <motion.div 
            className="h-full bg-gradient-to-r from-primary via-purple-500 to-pink-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear", duration: 0.1 }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-8 text-sm font-bold tracking-widest uppercase text-white/50 animate-pulse"
        >
          Initializing Experience
        </motion.div>
      </div>

      {/* Cinematic Curtains for exit */}
      <motion.div 
        exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.1 } }}
        className="absolute inset-0 bg-[#050014] z-[-1]"
      />
    </motion.div>
  );
};

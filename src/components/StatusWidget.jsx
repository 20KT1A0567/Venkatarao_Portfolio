import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export const StatusWidget = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      // Get current time in India Standard Time (IST)
      const options = { 
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true
      };
      const formatter = new Intl.DateTimeFormat('en-US', options);
      setTime(formatter.format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000 * 60); // Update every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.8 }}
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 hidden sm:flex flex-col items-end gap-2 pointer-events-auto"
    >
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs font-medium text-white/70 shadow-lg">
        <div className="relative flex items-center justify-center w-2 h-2">
          <span className="absolute inline-flex w-full h-full rounded-full opacity-75 bg-green-400 animate-ping"></span>
          <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-green-500"></span>
        </div>
        Available for work
      </div>
      
      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs font-medium text-white/70 shadow-lg">
        <MapPin size={12} className="text-purple-400" />
        {time} IST
      </div>
    </motion.div>
  );
};

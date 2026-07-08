import { motion } from "framer-motion";

export const InfiniteMarquee = () => {
  const technologies = [
    "JAVA", "SPRING BOOT", "REACT", "AWS", "DOCKER", "MYSQL", "TAILWIND", "TYPESCRIPT", "NODE.JS", "REDUX"
  ];

  return (
    <div className="py-8 bg-[#0E1228]/50 border-y border-white/5 overflow-hidden relative flex">
      <div className="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-[#070B17] to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-[#070B17] to-transparent z-10 pointer-events-none"></div>
      
      <motion.div
        className="flex whitespace-nowrap items-center"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
      >
        <div className="flex gap-16 pr-16 items-center">
          {[...technologies, ...technologies, ...technologies, ...technologies].map((tech, index) => (
            <div key={index} className="flex items-center gap-16">
              <span className="text-4xl md:text-5xl font-black font-heading text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-white/5 uppercase tracking-widest">
                {tech}
              </span>
              <span className="w-3 h-3 rounded-full bg-purple-500/30"></span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import CountUp from "react-countup";
import { Trophy, Coffee, Code2, Users } from "lucide-react";

export const AchievementsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const achievements = [
    { icon: <Code2 className="text-purple-400" size={32} />, value: 10, suffix: "+", label: "Projects Completed" },
    { icon: <Coffee className="text-blue-400" size={32} />, value: 500, suffix: "+", label: "Cups of Coffee" },
    { icon: <Users className="text-pink-400" size={32} />, value: 100, suffix: "%", label: "Client Satisfaction" },
    { icon: <Trophy className="text-green-400" size={32} />, value: 2, suffix: "+", label: "Hackathons Won" }
  ];

  return (
    <section className="py-20 relative overflow-hidden" ref={ref}>
      <div className="container-custom relative z-10">
        <div className="glass-card p-10 md:p-16 rounded-[40px] relative overflow-hidden">
          {/* Background Glow inside card */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-gradient-to-r from-purple-600/10 via-pink-600/10 to-blue-600/10 rounded-full blur-[100px] -z-10" />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {achievements.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`flex flex-col items-center text-center ${idx !== 0 ? 'pt-8 sm:pt-0' : ''}`}
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-inner transform hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <div className="text-5xl font-bold font-heading text-white mb-2 tracking-tight">
                  {isInView ? (
                    <CountUp end={item.value} duration={2.5} separator="," />
                  ) : "0"}
                  <span className="text-purple-500">{item.suffix}</span>
                </div>
                <p className="text-white/60 font-medium tracking-wide">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

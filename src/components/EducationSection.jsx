import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GraduationCap, Award, BookOpen } from "lucide-react";
import { TextReveal } from "./TextReveal";

export const EducationSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const timelineHeight = useTransform(scrollYProgress, [0, 0.8], ["0%", "100%"]);

  const education = [
    {
      title: "B.Tech in Computer Science & Engineering",
      institution: "Jawaharlal Nehru Technological University, Kakinada",
      date: "2020 – 2024",
      icon: <GraduationCap size={20} />,
      description: "Studied core computer science fundamentals, data structures, algorithms, and software engineering. Graduated with a strong academic record and hands-on projects.",
      highlights: [
        { name: "CGPA: 7.71 / 10.0", icon: <Award size={14} className="text-yellow-500" /> },
        { name: "Core CS Fundamentals", icon: <BookOpen size={14} className="text-blue-400" /> }
      ]
    }
  ];

  return (
    <section id="education" className="py-24 relative overflow-hidden" ref={containerRef}>
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute top-40 right-20 w-24 h-24 bg-[radial-gradient(#ffffff22_2px,transparent_2px)] [background-size:16px_16px]" />

      <div className="container-custom relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-2 h-2 rounded-full bg-pink-500" />
            <span className="text-sm font-bold text-pink-400 tracking-widest uppercase">Academic Background</span>
          </div>
          
          <TextReveal 
            text="My Education" 
            className="text-5xl md:text-6xl font-bold font-heading mb-6 justify-center text-white"
          />
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            The academic foundation that shaped my technical skills and problem-solving mindset.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Central Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-white/10 transform md:-translate-x-1/2" />
          
          {/* Animated Highlight Line */}
          <motion.div 
            style={{ height: timelineHeight }}
            className="absolute left-8 md:left-1/2 top-0 w-px bg-gradient-to-b from-pink-500 via-purple-500 to-indigo-500 transform md:-translate-x-1/2 origin-top"
          />

          {/* Timeline Items */}
          <div className="space-y-12">
            {education.map((edu, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className={`relative flex flex-col md:flex-row items-start ${isEven ? 'md:flex-row-reverse' : ''} group`}>
                  
                  {/* Timeline Dot/Icon */}
                  <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 mt-1 w-12 h-12 rounded-full bg-[#0E1228] border-2 border-pink-500/50 flex items-center justify-center z-20 group-hover:bg-pink-500 group-hover:border-pink-400 transition-colors duration-300 shadow-[0_0_15px_rgba(236,72,153,0.3)]">
                    <span className="text-pink-400 group-hover:text-white transition-colors duration-300">
                      {edu.icon}
                    </span>
                  </div>

                  {/* Content Box */}
                  <div className={`ml-20 md:ml-0 w-[calc(100%-5rem)] md:w-[calc(50%-40px)] ${isEven ? 'md:pl-10' : 'md:pr-10'}`}>
                    <motion.div 
                      initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      viewport={{ once: true, margin: "-50px" }}
                      className="glass-card p-6 md:p-8 relative group-hover:border-pink-500/50 transition-colors duration-300"
                    >
                      {/* Connection Line to Dot (Desktop) */}
                      <div className={`hidden md:block absolute top-6 w-10 h-px bg-white/10 ${isEven ? '-left-10' : '-right-10'}`} />

                      <div className="flex flex-col mb-4">
                        <span className="text-pink-400 text-sm font-semibold mb-2 tracking-wider md:hidden">{edu.date}</span>
                        <h3 className="text-2xl font-bold font-heading text-white mb-1">{edu.title}</h3>
                        <h4 className="text-lg font-medium text-pink-400 mb-4">{edu.institution}</h4>
                        <p className="text-white/70 text-sm leading-relaxed mb-6">
                          {edu.description}
                        </p>
                      </div>
                      
                      <div className="flex flex-wrap gap-3">
                        {edu.highlights.map((highlight, i) => (
                          <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-white/80 hover:bg-white/10 transition-colors cursor-default">
                            {highlight.icon}
                            {highlight.name}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Date (Desktop) */}
                  <div className={`hidden md:flex w-[calc(50%-40px)] items-start mt-6 ${isEven ? 'justify-end pr-10' : 'justify-start pl-10'}`}>
                    <motion.span 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      viewport={{ once: true }}
                      className="text-pink-400 text-sm font-bold tracking-widest uppercase"
                    >
                      {edu.date}
                    </motion.span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

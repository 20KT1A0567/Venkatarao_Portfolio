import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, Code, Users, TrendingUp } from "lucide-react";
import { FaJava, FaReact, FaAws } from "react-icons/fa";
import { SiSpringboot, SiMysql, SiRazorpay } from "react-icons/si";

export const ExperienceSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const timelineHeight = useTransform(scrollYProgress, [0, 0.8], ["0%", "100%"]);

  const experiences = [
    {
      title: "Full Stack Developer",
      company: "Anusha Bazaar Technologies",
      date: "Jan 2026 – Present",
      icon: <Briefcase size={20} />,
      description: "Working on a production-level e-commerce and business platform. Building REST APIs, admin panels, user features, and cloud deployments. Working with modern technologies and best practices.",
      techStack: [
        { name: "Java", icon: <FaJava /> },
        { name: "Spring Boot", icon: <SiSpringboot /> },
        { name: "React.js", icon: <FaReact /> },
        { name: "AWS", icon: <FaAws /> },
        { name: "MySQL", icon: <SiMysql /> },
        { name: "Razorpay", icon: <SiRazorpay /> },
      ],
      type: "work"
    },
    {
      title: "Full Stack Java Developer Intern",
      company: "ExcelR Solutions",
      date: "Oct 2024 – Dec 2025",
      icon: <GraduationCap size={20} />,
      description: "Gained hands-on experience in Java Full Stack development. Worked on projects using Spring Boot, React, and MySQL. Learned about software development life cycles and best practices.",
      techStack: [
        { name: "Java", icon: <FaJava /> },
        { name: "Spring Boot", icon: <SiSpringboot /> },
        { name: "React.js", icon: <FaReact /> },
        { name: "MySQL", icon: <SiMysql /> },
      ],
      type: "work"
    }
  ];

  const bottomStats = [
    { icon: <Calendar className="text-purple-400" size={24} />, value: "1+", label: "Years of Experience" },
    { icon: <Code className="text-blue-400" size={24} />, value: "10+", label: "Projects Completed" },
    { icon: <Users className="text-pink-400" size={24} />, value: "100%", label: "Client Satisfaction" },
    { icon: <TrendingUp className="text-green-400" size={24} />, value: "Continuous", label: "Learning & Growing" }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden" ref={containerRef}>
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute top-20 left-10 w-24 h-24 bg-[radial-gradient(#ffffff22_2px,transparent_2px)] [background-size:16px_16px]" />
      <div className="absolute bottom-40 right-10 w-24 h-24 bg-[radial-gradient(#ffffff22_2px,transparent_2px)] [background-size:16px_16px]" />

      <div className="container-custom relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-2 h-2 rounded-full bg-purple-500" />
            <span className="text-sm font-bold text-purple-400 tracking-widest uppercase">My Journey</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold font-heading mb-6">
            My <span className="text-purple-500">Experience</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            My professional journey so far. Every step has helped me grow and become a better developer.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto mb-24">
          {/* Central Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-white/10 transform md:-translate-x-1/2" />
          
          {/* Animated Highlight Line */}
          <motion.div 
            style={{ height: timelineHeight }}
            className="absolute left-8 md:left-1/2 top-0 w-px bg-gradient-to-b from-purple-500 via-pink-500 to-blue-500 transform md:-translate-x-1/2 origin-top"
          />

          {/* Timeline Items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className={`relative flex flex-col md:flex-row items-start ${isEven ? 'md:flex-row-reverse' : ''} group`}>
                  
                  {/* Timeline Dot/Icon */}
                  <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 mt-1 w-12 h-12 rounded-full bg-[#0E1228] border-2 border-purple-500/50 flex items-center justify-center z-20 group-hover:bg-purple-500 group-hover:border-purple-400 transition-colors duration-300 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    <span className="text-purple-400 group-hover:text-white transition-colors duration-300">
                      {exp.icon}
                    </span>
                  </div>

                  {/* Content Box */}
                  <div className={`ml-20 md:ml-0 w-[calc(100%-5rem)] md:w-[calc(50%-40px)] ${isEven ? 'md:pl-10' : 'md:pr-10'}`}>
                    <motion.div 
                      initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      viewport={{ once: true, margin: "-50px" }}
                      className="glass-card p-6 md:p-8 relative group-hover:border-purple-500/50 transition-colors duration-300"
                    >
                      {/* Connection Line to Dot (Desktop) */}
                      <div className={`hidden md:block absolute top-6 w-10 h-px bg-white/10 ${isEven ? '-left-10' : '-right-10'}`} />

                      <div className="flex flex-col mb-4">
                        <span className="text-purple-400 text-sm font-semibold mb-2 tracking-wider md:hidden">{exp.date}</span>
                        <h3 className="text-2xl font-bold font-heading text-white mb-1">{exp.title}</h3>
                        <h4 className="text-lg font-medium text-purple-400 mb-4">{exp.company}</h4>
                        <p className="text-white/70 text-sm leading-relaxed mb-6">
                          {exp.description}
                        </p>
                      </div>
                      
                      <div className="flex flex-wrap gap-3">
                        {exp.techStack.map((tech, i) => (
                          <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-white/80 hover:bg-white/10 transition-colors cursor-default">
                            {tech.icon && <span className={exp.type === 'work' ? "text-[14px]" : ""}>{tech.icon}</span>}
                            {tech.name}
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
                      className="text-purple-400 text-sm font-bold tracking-widest uppercase"
                    >
                      {exp.date}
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

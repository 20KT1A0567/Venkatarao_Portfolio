import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaJava, FaReact, FaDocker, FaAws, FaGithub, FaHtml5, FaCss3Alt, FaNodeJs } from "react-icons/fa";
import { SiSpringboot, SiTypescript, SiJavascript, SiTailwindcss, SiMui, SiRedux, SiMysql, SiPostgresql, SiMongodb, SiFirebase, SiPostman, SiJsonwebtokens } from "react-icons/si";
import { Code2, Award, TrendingUp, CheckCircle, Server, Box, HardDrive, Database, Zap, CloudLightning, Camera, Lightbulb, Shield, Globe } from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";

// Circular Progress Component
const CircularProgress = ({ value, icon }) => {
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  
  return (
    <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
      {/* Background Circle */}
      <svg className="w-full h-full transform -rotate-90 absolute inset-0" viewBox="0 0 64 64">
        <circle
          cx="32"
          cy="32"
          r={radius}
          stroke="currentColor"
          strokeWidth="4"
          fill="transparent"
          className="text-white/10"
        />
        {/* Animated Progress Circle */}
        <motion.circle
          cx="32"
          cy="32"
          r={radius}
          stroke="url(#gradient)"
          strokeWidth="4"
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: circumference - (value / 100) * circumference }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
      </svg>
      {/* Icon in Center */}
      <div className="relative z-10 text-2xl group-hover:scale-110 transition-transform">
        {icon}
      </div>
    </div>
  );
};

export const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "Languages", "Frontend", "Backend", "Database", "Cloud & DevOps", "Tools", "Authentication"];

  const skillsData = [
    { name: "Java", category: "Languages", level: 95, icon: <FaJava className="text-orange-500" />, label: "Expert" },
    { name: "Spring Boot", category: "Backend", level: 92, icon: <SiSpringboot className="text-green-500" />, label: "Expert" },
    { name: "React.js", category: "Frontend", level: 90, icon: <FaReact className="text-cyan-400" />, label: "Advanced" },
    { name: "TypeScript", category: "Languages", level: 90, icon: <SiTypescript className="text-blue-500" />, label: "Advanced" },
    { name: "JavaScript", category: "Languages", level: 90, icon: <SiJavascript className="text-yellow-400" />, label: "Advanced" },
    { name: "HTML5 & CSS3", category: "Frontend", level: 90, icon: <FaHtml5 className="text-orange-600" />, label: "Advanced" },
    { name: "Tailwind CSS", category: "Frontend", level: 85, icon: <SiTailwindcss className="text-cyan-500" />, label: "Advanced" },
    { name: "Material UI", category: "Frontend", level: 90, icon: <SiMui className="text-blue-600" />, label: "Advanced" },
    { name: "Redux", category: "Frontend", level: 85, icon: <SiRedux className="text-purple-500" />, label: "Intermediate" },
    { name: "Node.js", category: "Backend", level: 85, icon: <FaNodeJs className="text-green-600" />, label: "Intermediate" },
    { name: "MySQL", category: "Database", level: 90, icon: <SiMysql className="text-blue-500" />, label: "Advanced" },
    { name: "PostgreSQL", category: "Database", level: 85, icon: <SiPostgresql className="text-blue-400" />, label: "Intermediate" },
    { name: "MongoDB", category: "Database", level: 80, icon: <SiMongodb className="text-green-500" />, label: "Intermediate" },
    { name: "Docker", category: "Cloud & DevOps", level: 85, icon: <FaDocker className="text-blue-500" />, label: "Intermediate" },
    { name: "AWS", category: "Cloud & DevOps", level: 85, icon: <FaAws className="text-yellow-500" />, label: "Intermediate" },
    { name: "Firebase", category: "Cloud & DevOps", level: 85, icon: <SiFirebase className="text-yellow-400" />, label: "Intermediate" },
    { name: "Git", category: "Tools", level: 95, icon: <FaGithub className="text-white" />, label: "Expert" },
    { name: "REST API", category: "Backend", level: 95, icon: <SiPostman className="text-orange-500" />, label: "Expert" },
    { name: "JWT", category: "Authentication", level: 95, icon: <SiJsonwebtokens className="text-pink-500" />, label: "Expert" },
    { name: "JDBC", category: "Database", level: 90, icon: <Database className="text-blue-500" />, label: "Advanced" },
    { name: "EC2", category: "Cloud & DevOps", level: 90, icon: <Server className="text-orange-500" />, label: "Advanced" },
    { name: "ECS", category: "Cloud & DevOps", level: 85, icon: <Box className="text-blue-400" />, label: "Intermediate" },
    { name: "ECR", category: "Cloud & DevOps", level: 85, icon: <HardDrive className="text-orange-400" />, label: "Intermediate" },
    { name: "S3", category: "Cloud & DevOps", level: 90, icon: <Database className="text-green-500" />, label: "Advanced" },
    { name: "Elastic IP", category: "Cloud & DevOps", level: 80, icon: <Zap className="text-yellow-400" />, label: "Intermediate" },
    { name: "DynamoDB", category: "Cloud & DevOps", level: 85, icon: <Database className="text-blue-600" />, label: "Intermediate" },
    { name: "Load Balancer", category: "Cloud & DevOps", level: 85, icon: <Server className="text-purple-500" />, label: "Intermediate" },
    { name: "API Gateway", category: "Cloud & DevOps", level: 85, icon: <Zap className="text-pink-500" />, label: "Intermediate" },
    { name: "EventBridge", category: "Cloud & DevOps", level: 80, icon: <CloudLightning className="text-yellow-500" />, label: "Intermediate" },
    { name: "RDS", category: "Cloud & DevOps", level: 90, icon: <Database className="text-blue-500" />, label: "Advanced" },
    { name: "Snapshots", category: "Cloud & DevOps", level: 85, icon: <Camera className="text-gray-400" />, label: "Intermediate" },
    { name: "EBS", category: "Cloud & DevOps", level: 85, icon: <HardDrive className="text-orange-500" />, label: "Intermediate" },
    { name: "Lightsail", category: "Cloud & DevOps", level: 80, icon: <Lightbulb className="text-yellow-400" />, label: "Intermediate" },
    { name: "IAM", category: "Cloud & DevOps", level: 90, icon: <Shield className="text-red-500" />, label: "Advanced" },
    { name: "GoDaddy", category: "Cloud & DevOps", level: 90, icon: <Server className="text-green-500" />, label: "Advanced" },
    { name: "DNS & Nameservers", category: "Cloud & DevOps", level: 95, icon: <Globe className="text-blue-400" />, label: "Expert" },
    { name: "Web Hosting", category: "Cloud & DevOps", level: 90, icon: <HardDrive className="text-purple-400" />, label: "Advanced" },
    { name: "Domain Management", category: "Cloud & DevOps", level: 90, icon: <Globe className="text-cyan-400" />, label: "Advanced" }
  ];

  const filteredSkills = activeFilter === "All" 
    ? skillsData 
    : skillsData.filter(skill => skill.category === activeFilter);

  const stats = [
    { icon: <Code2 className="text-purple-400" size={24} />, title: "10+", desc: "Technologies\nMastered" },
    { icon: <Award className="text-pink-400" size={24} />, title: "100%", desc: "Commitment to\nQuality" },
    { icon: <TrendingUp className="text-blue-400" size={24} />, title: "Constant", desc: "Learning &\nImprovement" },
    { icon: <CheckCircle className="text-green-400" size={24} />, title: "Problem Solving", desc: "Analytical &\nDetail Oriented" }
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Decorative Elements */}
      <div className="absolute top-40 left-10 w-32 h-32 bg-[radial-gradient(#ffffff22_2px,transparent_2px)] [background-size:24px_24px]" />
      <div className="absolute top-40 right-10 w-32 h-32 bg-[radial-gradient(#ffffff22_2px,transparent_2px)] [background-size:24px_24px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[120px] -z-10" />

      <div className="container-custom relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-purple-500" />
            <span className="text-sm font-bold text-purple-400 tracking-widest uppercase">What I work with</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold font-heading mb-6"
          >
            My <span className="text-purple-500">Skills</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/60 max-w-2xl mx-auto text-lg"
          >
            Technologies and tools I use to build modern, scalable and high-performance applications.
          </motion.p>
        </div>

        {/* Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border backdrop-blur-md
                ${activeFilter === category 
                  ? 'bg-purple-600/90 border-purple-500 text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]' 
                  : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
                }
              `}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Title */}
        <motion.h3 
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-2xl font-bold font-heading mb-8 relative inline-block"
        >
          Technical Skills
          <span className="absolute -bottom-2 left-0 w-12 h-1 bg-purple-500 rounded-full"></span>
        </motion.h3>

        {/* Skills Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-20"
        >
          {filteredSkills.map((skill, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={skill.name}
              className="h-full"
            >
              <SpotlightCard className="glass-card p-6 flex items-center gap-4 group glass-card-hover h-full">
                <CircularProgress value={skill.level} icon={skill.icon} />
              
              <div className="flex-1">
                <h4 className="font-bold text-lg text-white mb-1 group-hover:text-purple-400 transition-colors">{skill.name}</h4>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white/80">{skill.level}%</span>
                  <span className="text-xs font-medium text-purple-400 bg-purple-500/20 px-2 py-0.5 rounded-full">{skill.label}</span>
                </div>
              </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Typewriter } from "react-simple-typewriter";
import { Rocket, Mail, Github, Linkedin, Gitlab, Download, Code, Briefcase, Users, Award, Twitter } from "lucide-react";
import { FaJava, FaReact, FaAws, FaDocker } from "react-icons/fa";
import { SiSpring } from "react-icons/si";
import { MagneticWrapper } from "./MagneticWrapper";
import profileImg from "../assets/professional_profile.png";
import Tilt from "react-parallax-tilt";
import { TextReveal } from "./TextReveal";
import { ScrambleText } from "./ScrambleText";

export const HeroSection = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 300]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -300]);

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden">
      {/* Background Glow Effects (Deep Parallax) */}
      <motion.div style={{ y: y1 }} className="absolute top-1/4 left-0 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] -z-10 mix-blend-screen" />
      <motion.div style={{ y: y2 }} className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] -z-10 mix-blend-screen" />
      
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-start text-left"
          >
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-purple-400 font-bold tracking-widest uppercase mb-4 text-sm"
            >
              Hello, I'm
            </motion.p>
            
            <h1 className="text-[clamp(2.25rem,6vw,4.5rem)] font-bold mb-4 font-heading text-white leading-tight justify-start">
              <ScrambleText text="Venkatarao Dama" delay={500} duration={2000} />
            </h1>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-[clamp(1.5rem,4vw,3rem)] font-bold mb-6 font-heading text-gradient h-[60px]"
            >
              <Typewriter
                words={['Full Stack Developer', 'Java Spring Boot Expert', 'React Developer', 'Cloud Engineer']}
                loop={true}
                cursor
                cursorStyle='_'
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-white/70 text-lg max-w-lg mb-8 leading-relaxed font-sans"
            >
              I build scalable, high-performance web applications using Java, Spring Boot, React, and modern cloud technologies.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <MagneticWrapper>
                <a href="#projects" className="btn-primary">
                  <Rocket size={18} /> View My Work
                </a>
              </MagneticWrapper>
              <MagneticWrapper>
                <a href="#contact" className="btn-secondary">
                  <Mail size={18} /> Contact Me
                </a>
              </MagneticWrapper>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col gap-3"
            >
              <span className="text-sm font-bold text-white/50 tracking-wider">Follow Me</span>
              <div className="flex gap-4">
                {[
                  { icon: <Github size={20} />, href: "https://github.com/20KT1A0567" },
                  { icon: <Linkedin size={20} />, href: "https://linkedin.com/in/dama-venkataraod" },
                  { icon: <Mail size={20} />, href: "mailto:venkataraodama660@gmail.com" },
                  { icon: <Twitter size={20} />, href: "https://x.com/Dama82829884" }
                ].map((social, index) => (
                  <MagneticWrapper key={index}>
                    <a 
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 hover:border-purple-500/50 hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all duration-300"
                    >
                      {social.icon}
                    </a>
                  </MagneticWrapper>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Portrait & Floating Icons */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative flex justify-center items-center lg:justify-end mt-12 lg:mt-0"
          >
            {/* Massive Purple Circle Background */}
            <div className="absolute w-[350px] h-[350px] md:w-[450px] md:h-[450px] bg-gradient-to-tr from-purple-600 to-indigo-500 rounded-full blur-[2px] opacity-80 shadow-[0_0_80px_rgba(139,92,246,0.4)] animate-pulse-glow" />
            
            {/* The Portrait */}
            <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} perspective={1000} scale={1.05} transitionSpeed={2000}>
              <div className="relative w-[280px] h-[350px] sm:w-[320px] sm:h-[400px] md:w-[400px] md:h-[500px] z-10 overflow-hidden mask-image-b transition-transform duration-700">
                <img 
                  src={profileImg} 
                  alt="Venkatarao Dama" 
                  className="w-full h-full object-cover object-[center_top] drop-shadow-2xl brightness-110"
                />
              </div>
            </Tilt>

            {/* Floating Tech Icons */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }} 
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[10%] left-[5%] md:left-[-5%] z-20 glass-card p-3 md:p-4 rounded-2xl border-white/20"
            >
              <FaJava className="text-3xl md:text-4xl text-orange-500" />
            </motion.div>
            
            <motion.div 
              animate={{ y: [10, -10, 10] }} 
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-[30%] left-[-10%] md:left-[-15%] z-20 glass-card p-3 md:p-4 rounded-2xl border-white/20"
            >
              <FaReact className="text-3xl md:text-4xl text-cyan-400" />
            </motion.div>

            <motion.div 
              animate={{ y: [-15, 15, -15] }} 
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute top-[20%] right-[0%] md:right-[-5%] z-20 glass-card p-3 md:p-4 rounded-2xl border-white/20"
            >
              <SiSpring className="text-3xl md:text-4xl text-green-500" />
            </motion.div>

            <motion.div 
              animate={{ y: [15, -15, 15] }} 
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute bottom-[20%] left-[-5%] md:left-[5%] z-20 glass-card p-3 md:p-4 rounded-2xl border-white/20"
            >
              <FaAws className="text-3xl md:text-4xl text-yellow-500" />
            </motion.div>
            
            <motion.div 
              animate={{ y: [-10, 10, -10] }} 
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-[35%] right-[5%] md:right-[-10%] z-20 glass-card p-3 md:p-4 rounded-2xl border-white/20"
            >
              <FaDocker className="text-3xl md:text-4xl text-blue-500" />
            </motion.div>

          </motion.div>
        </div>


      </div>
      
      {/* Mask style for portrait image bottom fade */}
      <style dangerouslySetInnerHTML={{__html: `
        .mask-image-b {
          mask-image: linear-gradient(to bottom, black 80%, transparent 100%);
          -webkit-mask-image: linear-gradient(to bottom, black 80%, transparent 100%);
        }
      `}} />
    </section>
  );
};
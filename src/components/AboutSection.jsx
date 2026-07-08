import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, MapPin, Mail, GraduationCap, Phone, Globe, Target, Code2, Rocket, Users } from "lucide-react";
import profileImg from "../assets/professional_profile.png";
import { TextReveal } from "./TextReveal";

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const personalInfo = [
    { icon: <Calendar className="text-purple-400" size={20} />, label: "Name", value: "Venkatarao Dama" },
    { icon: <GraduationCap className="text-purple-400" size={20} />, label: "Degree", value: "B.Tech in CSE" },
    { icon: <MapPin className="text-purple-400" size={20} />, label: "Location", value: "Hyderabad, India" },
    { icon: <Phone className="text-purple-400" size={20} />, label: "Phone", value: "+91 9948598350" },
    { icon: <Mail className="text-purple-400" size={20} />, label: "Email", value: "venkataraodama660@gmail.com" },
    { icon: <Globe className="text-purple-400" size={20} />, label: "Languages", value: "English, Telugu" }
  ];

  const features = [
    { icon: <Target className="text-white" size={24} />, title: "Problem Solver", desc: "I love solving complex problems and finding efficient solutions." },
    { icon: <Code2 className="text-white" size={24} />, title: "Clean Code", desc: "I write maintainable, scalable, and well-documented code." },
    { icon: <Rocket className="text-white" size={24} />, title: "Quick Learner", desc: "I quickly adapt to new technologies and frameworks." },
    { icon: <Users className="text-white" size={24} />, title: "Team Player", desc: "I enjoy collaborating and building great products together." }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden" ref={ref}>
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-purple-500" />
              <span className="text-sm font-bold text-purple-400 tracking-widest uppercase">Get to know me</span>
            </div>
            
            <TextReveal 
              text="About Me" 
              className="text-5xl md:text-6xl font-bold font-heading mb-8 justify-start text-purple-500"
            />
            
            <div className="space-y-6 text-white/70 text-lg leading-relaxed mb-10">
              <p>
                I'm <span className="text-purple-400 font-semibold">Venkatarao Dama</span>, a passionate Full Stack Developer with a strong focus on building scalable, secure, and user-friendly web applications. I love turning ideas into real-world solutions using modern technologies and clean code.
              </p>
              <p>
                I enjoy working across the stack — from designing intuitive interfaces to building robust backend systems and deploying them on the cloud.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {personalInfo.map((info, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="mt-1">{info.icon}</div>
                  <div>
                    <div className="text-sm text-white/50 mb-1">{info.label}</div>
                    <div className="text-white font-medium">{info.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-purple-600/20 rounded-full blur-[100px] -z-10" />
            
            {/* Decorative Dotted Grid */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-[radial-gradient(#ffffff33_1px,transparent_1px)] [background-size:16px_16px] opacity-50" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[radial-gradient(#ffffff33_1px,transparent_1px)] [background-size:16px_16px] opacity-50" />

            {/* Image Card */}
            <div className="relative rounded-[32px] border border-white/10 overflow-hidden glass-card p-2">
              <div className="rounded-[24px] overflow-hidden relative bg-gradient-to-b from-purple-900/40 to-[#070B17]">
                <img 
                  src={profileImg} 
                  alt="Venkatarao Dama Portrait" 
                  className="w-full h-auto object-cover object-[center_top] transform hover:scale-105 transition-transform duration-700 brightness-110"
                />
              </div>

            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
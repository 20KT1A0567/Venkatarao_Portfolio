import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Layout, Server, Database, Cloud, Zap, Shield, CreditCard, Code, Settings } from "lucide-react";

export const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    { title: "Frontend Development", icon: <Layout className="text-pink-400" size={32} />, desc: "Building responsive, pixel-perfect, and highly interactive user interfaces using React, Redux, and Tailwind CSS." },
    { title: "Backend Development", icon: <Server className="text-blue-400" size={32} />, desc: "Designing robust and scalable server-side architectures with Java and Spring Boot." },
    { title: "Database Design", icon: <Database className="text-purple-400" size={32} />, desc: "Architecting efficient database schemas using MySQL, PostgreSQL, and MongoDB for optimal performance." },
    { title: "Cloud Deployment", icon: <Cloud className="text-orange-400" size={32} />, desc: "Deploying and managing applications on AWS, utilizing EC2, S3, and modern DevOps practices." },
    { title: "REST APIs", icon: <Settings className="text-green-400" size={32} />, desc: "Developing secure, well-documented, and lightning-fast RESTful APIs for seamless data exchange." },
    { title: "Authentication", icon: <Shield className="text-yellow-400" size={32} />, desc: "Implementing enterprise-grade security using JWT, OAuth, and Role-Based Access Control (RBAC)." },
    { title: "Payment Integration", icon: <CreditCard className="text-cyan-400" size={32} />, desc: "Integrating secure payment gateways like Razorpay and Stripe for smooth checkout experiences." },
    { title: "Performance Optimization", icon: <Zap className="text-red-400" size={32} />, desc: "Optimizing application speed, reducing load times, and ensuring a 99.9% uptime." },
    { title: "Full Stack Solutions", icon: <Code className="text-indigo-400" size={32} />, desc: "Delivering end-to-end web applications, handling everything from the UI to the database." }
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden" ref={ref}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[150px] -z-10" />

      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-sm font-bold text-blue-400 tracking-widest uppercase">What I Can Do</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold font-heading mb-6"
          >
            My <span className="text-blue-500">Services</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.2 + (idx * 0.1) }}
              className="glass-card p-8 rounded-3xl group hover:-translate-y-2 hover:border-blue-500/30 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity duration-300 transform group-hover:scale-150 group-hover:rotate-12">
                {service.icon}
              </div>
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold font-heading text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">{service.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed relative z-10">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

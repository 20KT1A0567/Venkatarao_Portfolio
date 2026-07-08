import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Quote, Star } from "lucide-react";

import 'swiper/css';
import 'swiper/css/pagination';

export const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Project Manager, Anusha Bazaar",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150",
      content: "Venkatarao is an exceptional Full Stack Developer. His work on our e-commerce platform was outstanding. He delivered high-quality code and always met deadlines. Highly recommended!"
    },
    {
      name: "Priya Patel",
      role: "Tech Lead, ExcelR",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150",
      content: "During his internship, Venkatarao showed great dedication and quickly grasped complex concepts. His ability to work across both frontend and backend technologies is impressive."
    },
    {
      name: "Karthik Reddy",
      role: "Client",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
      content: "I hired Venkatarao for a freelance project, and he exceeded my expectations. The web application he built is fast, secure, and visually stunning. A true professional."
    }
  ];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-600/10 rounded-full blur-[150px] -z-10" />

      <div className="container-custom relative z-10">
        
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-yellow-500" />
            <span className="text-sm font-bold text-yellow-400 tracking-widest uppercase">Client Feedback</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold font-heading mb-6"
          >
            What People <span className="text-yellow-500">Say</span>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <Swiper
            spaceBetween={30}
            centeredSlides={true}
            loop={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            modules={[Pagination, Autoplay]}
            className="w-full pb-16"
          >
            {testimonials.map((test, index) => (
              <SwiperSlide key={index}>
                <div className="glass-card p-8 md:p-12 rounded-[40px] text-center relative mx-4 border border-white/10 hover:border-yellow-500/30 transition-colors duration-500">
                  <div className="absolute top-8 left-8 text-white/5">
                    <Quote size={80} />
                  </div>
                  
                  <div className="flex justify-center gap-1 mb-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="text-yellow-500 fill-yellow-500" size={20} />
                    ))}
                  </div>

                  <p className="text-xl md:text-2xl text-white/90 font-medium leading-relaxed mb-10 relative z-10 italic">
                    "{test.content}"
                  </p>

                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-yellow-500/50 p-1 mb-4">
                      <img src={test.image} alt={test.name} className="w-full h-full rounded-full object-cover" />
                    </div>
                    <h4 className="text-xl font-bold font-heading text-white">{test.name}</h4>
                    <p className="text-yellow-400 text-sm font-medium">{test.role}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
        
        <style dangerouslySetInnerHTML={{__html: `
          #testimonials .swiper-pagination-bullet { background: rgba(255, 255, 255, 0.5); }
          #testimonials .swiper-pagination-bullet-active { background: #eab308; }
        `}} />
      </div>
    </section>
  );
};

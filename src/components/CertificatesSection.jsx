import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Navigation, Autoplay } from 'swiper/modules';
import { Award, ExternalLink } from "lucide-react";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export const CertificatesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const certificates = [
    {
      title: "AWS Certified Developer - Associate",
      issuer: "Amazon Web Services",
      date: "2025",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800&h=600",
      link: "#"
    },
    {
      title: "Java Full Stack Developer",
      issuer: "ExcelR Solutions",
      date: "2025",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800&h=600",
      link: "#"
    },
    {
      title: "React Web Developer",
      issuer: "HackerRank",
      date: "2024",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800&h=600",
      link: "#"
    },
    {
      title: "Spring Boot Mastery",
      issuer: "Udemy",
      date: "2024",
      image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=800&h=600",
      link: "#"
    }
  ];

  return (
    <section id="certificates" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[150px] -z-10" />

      <div className="container-custom relative z-10">
        
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-pink-500" />
            <span className="text-sm font-bold text-pink-400 tracking-widest uppercase">Recognition</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold font-heading mb-6"
          >
            My <span className="text-pink-500">Certificates</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/60 max-w-2xl mx-auto text-lg"
          >
            Professional certifications and achievements that validate my technical expertise.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-6xl mx-auto px-4 sm:px-0"
        >
          <Swiper
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            loop={true}
            coverflowEffect={{
              rotate: 20,
              stretch: 0,
              depth: 250,
              modifier: 1,
              slideShadows: true,
            }}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={true}
            modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
            className="w-full py-12"
          >
            {certificates.map((cert, index) => (
              <SwiperSlide key={index} className="w-[300px] sm:w-[400px] md:w-[500px] relative group">
                <div className="glass-card rounded-[32px] overflow-hidden p-2 transform group-hover:-translate-y-2 transition-transform duration-500 border border-white/10 hover:border-pink-500/30">
                  <div className="relative rounded-[24px] overflow-hidden aspect-[4/3]">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070B17] via-transparent to-transparent z-10"></div>
                    <img src={cert.image} alt={cert.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    
                    {/* Badge Overlay */}
                    <div className="absolute top-4 right-4 z-20 w-12 h-12 rounded-full bg-pink-500/20 backdrop-blur-md border border-pink-500/30 flex items-center justify-center">
                      <Award className="text-pink-400" size={24} />
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                      <h3 className="text-2xl font-bold font-heading text-white mb-2">{cert.title}</h3>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-pink-400 font-semibold">{cert.issuer}</p>
                          <p className="text-white/50 text-sm font-medium">{cert.date}</p>
                        </div>
                        <a href={cert.link} className="w-10 h-10 rounded-full bg-white/10 hover:bg-pink-500 flex items-center justify-center transition-colors">
                          <ExternalLink size={18} className="text-white" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
        
        {/* Swiper Custom Styles override */}
        <style dangerouslySetInnerHTML={{__html: `
          .swiper-pagination-bullet { background: rgba(255, 255, 255, 0.5); }
          .swiper-pagination-bullet-active { background: #ec4899; }
          .swiper-button-next, .swiper-button-prev { color: rgba(255, 255, 255, 0.8); transform: scale(0.7); }
          .swiper-button-next:hover, .swiper-button-prev:hover { color: #ec4899; }
        `}} />
      </div>
    </section>
  );
};

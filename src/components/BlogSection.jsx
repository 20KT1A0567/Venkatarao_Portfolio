import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Calendar, User, Clock } from "lucide-react";

export const BlogSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const articles = [
    {
      title: "Building Scalable Microservices with Spring Boot",
      excerpt: "Learn how to design, develop, and deploy scalable microservices architecture using Java and Spring Boot in the cloud.",
      category: "Backend",
      date: "Oct 15, 2025",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=800&h=500"
    },
    {
      title: "Mastering React 19: New Features & Best Practices",
      excerpt: "A deep dive into the latest features of React 19, including concurrent rendering, transitions, and server components.",
      category: "Frontend",
      date: "Sep 28, 2025",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800&h=500"
    },
    {
      title: "Deploying Full Stack Apps on AWS: A Complete Guide",
      excerpt: "Step-by-step guide on how to deploy a React frontend and Spring Boot backend to AWS using EC2, RDS, and S3.",
      category: "DevOps",
      date: "Sep 10, 2025",
      readTime: "12 min read",
      image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&q=80&w=800&h=500"
    }
  ];

  return (
    <section id="blog" className="py-24 relative overflow-hidden" ref={ref}>
      <div className="container-custom relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="w-2 h-2 rounded-full bg-indigo-500" />
              <span className="text-sm font-bold text-indigo-400 tracking-widest uppercase">Articles & Insights</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl font-bold font-heading"
            >
              Latest <span className="text-indigo-500">News</span>
            </motion.h2>
          </div>

          <motion.a 
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            href="#" 
            className="flex items-center gap-2 text-indigo-400 font-semibold hover:text-indigo-300 transition-colors group"
          >
            View All Articles 
            <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, idx) => (
            <motion.article 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.2 + (idx * 0.1) }}
              className="glass-card rounded-[32px] overflow-hidden group hover:border-indigo-500/30 transition-colors duration-500 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 text-xs font-bold rounded-full bg-[#0E1228]/80 text-white backdrop-blur-md border border-white/10">
                    {article.category}
                  </span>
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs font-medium text-white/50 mb-4">
                  <span className="flex items-center gap-1.5"><Calendar size={14} /> {article.date}</span>
                  <span className="flex items-center gap-1.5"><Clock size={14} /> {article.readTime}</span>
                </div>
                
                <h3 className="text-xl font-bold font-heading text-white mb-3 group-hover:text-indigo-400 transition-colors duration-300 line-clamp-2">
                  {article.title}
                </h3>
                
                <p className="text-white/60 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                  {article.excerpt}
                </p>

                <a href="#" className="flex items-center gap-2 text-indigo-400 text-sm font-semibold hover:text-indigo-300 transition-colors mt-auto w-fit">
                  Read More <ArrowRight size={16} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
};

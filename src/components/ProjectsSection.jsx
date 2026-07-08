import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Rocket, ArrowRight, X, Award } from "lucide-react";
import { FaReact, FaJava, FaAws, FaGooglePlay } from "react-icons/fa";
import { SiSpringboot, SiMysql, SiRazorpay, SiRedux, SiTailwindcss, SiChartdotjs } from "react-icons/si";
import Tilt from "react-parallax-tilt";
import { SpotlightCard } from "./SpotlightCard";
import { BrowserMockup } from "./BrowserMockup";

export const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  // Lock body scroll when modal is open to prevent background scrolling (fixes touchpad scrolling issues)
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProject]);

  const categories = ["All", "Full Stack", "Frontend", "Backend", "E-Commerce", "Web Apps"];

  const projects = [
    {
      title: "Anusha Bazaar – Backend & Cloud Architecture",
      category: "Backend",
      purpose: "Architect the core backend infrastructure and cloud deployment pipeline for a high-traffic grocery delivery ecosystem.",
      implementation: "As the lead Backend Developer, I built the entire backend ecosystem end-to-end. I engineered the secure REST APIs in Java Spring Boot that power all three platforms: the Admin Panel, the Customer Website, and the Mobile App. I also personally managed the entire cloud architecture, deploying everything on AWS and configuring the domains on GoDaddy.",
      description: "End-to-end backend development and AWS cloud deployment for the entire grocery ecosystem.",
      longDescription: "I architected and built the complete backend infrastructure for the Anusha Bazaar ecosystem from scratch. I developed secure REST APIs using Java Spring Boot to seamlessly power the mobile application, the customer website, and the admin dashboard. I single-handedly managed the entire DevOps pipeline—deploying the backend on AWS servers, managing domains and DNS routing via GoDaddy, and hosting the frontend web apps.",
      challenges: "Managing domain routing and configuring secure API communication between the AWS-hosted backend and the GoDaddy-hosted frontends required precise DNS management. I successfully configured A records, CNAMEs, and SSL certificates to ensure secure, low-latency cross-origin requests.",
      images: [
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200&h=800",
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200&h=800",
        "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=1200&h=800"
      ],
      tags: ["Backend & DevOps"],
      techStack: [
        { name: "Spring Boot", icon: <SiSpringboot className="text-green-500" /> },
        { name: "Java", icon: <FaJava className="text-orange-500" /> },
        { name: "AWS", icon: <FaAws className="text-yellow-500" /> },
        { name: "MySQL", icon: <SiMysql className="text-blue-500" /> }
      ],
      githubUrl: "https://github.com/anushatechnologies"
    },
    {
      title: "Anusha Bazaar – Consumer App & Website",
      category: "Full Stack",
      purpose: "Provide a seamless, user-friendly digital storefront for customers to browse, order, and track grocery deliveries.",
      implementation: "For the consumer side, I developed the complete React frontend for the anushabazaar.com website and architected the backend REST APIs that power both the website and the Google Play Store mobile application. While I did not build the mobile app's UI, my backend infrastructure handles all of its real-time data, cart synchronization, and secure checkout flows.",
      description: "Developed the customer website and engineered the backend APIs powering the mobile app.",
      longDescription: "I played a critical role in the customer-facing applications for Anusha Bazaar. I developed the highly optimized React web application hosted on GoDaddy, and I built the robust Spring Boot backend APIs that serve the mobile app on the Google Play Store. My backend handles real-time product browsing, a dynamic cart system, and secure checkout flows across all platforms.",
      challenges: "Ensuring a seamless user experience across the web platform and the mobile app was a primary goal. By designing highly modular and reusable API endpoints in my Spring Boot backend, I was able to rapidly serve identical data payloads to both the website and mobile app with zero redundancy.",
      images: [
        "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1200&h=800",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200&h=800",
        "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&q=80&w=1200&h=800"
      ],
      tags: ["Mobile & Web"],
      techStack: [
        { name: "React", icon: <FaReact className="text-cyan-400" /> },
        { name: "Redux", icon: <SiRedux className="text-purple-500" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-300" /> },
        { name: "Spring Boot", icon: <SiSpringboot className="text-green-500" /> }
      ],
      websiteUrl: "https://anushabazaar.com",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.anusha.deliveryapp&hl=en_IN",
      githubUrl: "https://github.com/anushatechnologies"
    },
    {
      title: "Anusha Bazaar – Admin Dashboard",
      category: "Web Apps",
      purpose: "Empower administrators with a centralized hub to monitor revenue, manage inventory, and track real-time delivery statuses.",
      implementation: "I built the entire admin panel frontend and its backing APIs end-to-end. I developed the React frontend, hosted it on GoDaddy, and engineered complex MySQL queries and server-side pagination in Spring Boot to handle large datasets efficiently. The dashboard securely communicates with the AWS backend to render real-time analytics.",
      description: "Developed the complete admin dashboard frontend and its backend APIs.",
      longDescription: "This admin dashboard acts as the central command for the Anusha Bazaar ecosystem. I developed the React frontend and its corresponding backend APIs from scratch. It provides administrators with a birds-eye view of total revenue, active orders, and customer demographics using dynamic visualizations. Hosted directly via GoDaddy, it seamlessly communicates with the AWS backend.",
      challenges: "Rendering thousands of data points on the frontend caused significant lag. I optimized this by implementing server-side pagination and filtering in the Spring Boot backend, reducing initial load time by 60%.",
      images: [
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200&h=800",
        "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=1200&h=800",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200&h=800"
      ],
      tags: ["Admin Panel"],
      techStack: [
        { name: "React", icon: <FaReact className="text-cyan-400" /> },
        { name: "Spring Boot", icon: <SiSpringboot className="text-green-500" /> },
        { name: "Chart.js", icon: <SiChartdotjs className="text-pink-500" /> },
        { name: "MySQL", icon: <SiMysql className="text-blue-500" /> }
      ],
      githubUrl: "https://github.com/anushatechnologies"
    },
    {
      title: "VenkatEstate Management System",
      category: "Full Stack",
      purpose: "To engineer a high-performance, interactive real estate platform that simplifies property discovery through geospatial mapping and guarantees atomic, secure booking transactions.",
      implementation: "I single-handedly architected the full-stack infrastructure. On the backend, I engineered robust Java Spring Boot microservices, optimizing database queries and implementing strict JWT-based Role-Based Access Control (RBAC) to separate admin operations from user actions. I integrated the Razorpay API with webhook listeners to ensure completely secure, fault-tolerant payment processing for property bookings. On the frontend, I leveraged React to build a dynamic UI, intricately weaving the Google Maps API into the state management layer to provide real-time, interactive property location visualization without performance bottlenecks.",
      description: "Real estate platform with advanced search, interactive maps, and secure payments.",
      longDescription: "VenkatEstate is a comprehensive real estate management system designed to streamline property discovery and booking. It features advanced search, filtering, and sorting options, coupled with an interactive Google Maps integration to visualize property locations instantly. The system supports secure admin and user management.",
      challenges: "Integrating the Google Maps API and synchronizing it with backend location data required careful state management in React. Additionally, ensuring secure, atomic transactions for property bookings via Razorpay was critical to prevent double-booking.",
      images: [
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1200&h=800",
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200&h=800",
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200&h=800"
      ],
      tags: ["Real Estate", "Maps API"],
      techStack: [
        { name: "Java", icon: <FaJava className="text-orange-500" /> },
        { name: "Spring Boot", icon: <SiSpringboot className="text-green-500" /> },
        { name: "React", icon: <FaReact className="text-cyan-400" /> },
        { name: "Razorpay", icon: <SiRazorpay className="text-blue-400" /> }
      ],
      websiteUrl: "https://realestatevenkatarao.netlify.app",
      githubUrl: "#"
    },
    {
      title: "Ecommerce Platform",
      category: "E-Commerce",
      purpose: "To build a highly scalable, enterprise-grade digital storefront capable of handling complex state management, secure user sessions, and high-volume transaction processing.",
      implementation: "I developed a highly resilient backend architecture using Java Spring Boot, designing RESTful APIs that facilitate lightning-fast data flow between user interfaces and administrative dashboards. I secured the entire application using advanced JWT-based authentication and granular Role-Based Access Control (RBAC). For the client-side, I crafted a modern, responsive UI using React, implementing Redux for complex global state management (handling shopping carts, user sessions, and product filtering). Furthermore, I successfully integrated Razorpay, establishing a seamless and secure checkout pipeline.",
      description: "Modern e-commerce platform with RBAC, Redux state management, and Razorpay.",
      longDescription: "This robust E-commerce platform was built to handle end-to-end shopping workflows. It includes sophisticated user and admin dashboards powered by a secure Spring Boot backend. The frontend leverages React and Redux for enhanced usability, and Razorpay is integrated for secure and seamless online payments.",
      challenges: "Managing complex global state for the shopping cart and user sessions across a large application was challenging. I utilized Redux to centralize state management, ensuring a consistent and bug-free user experience.",
      images: [
        "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1200&h=800",
        "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1200&h=800",
        "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=1200&h=800"
      ],
      tags: ["E-Commerce", "Payments"],
      techStack: [
        { name: "React", icon: <FaReact className="text-cyan-400" /> },
        { name: "Redux", icon: <SiRedux className="text-purple-500" /> },
        { name: "Spring Boot", icon: <SiSpringboot className="text-green-500" /> },
        { name: "MySQL", icon: <SiMysql className="text-blue-500" /> }
      ],
      websiteUrl: "https://ecommerce-venkat.netlify.app",
      githubUrl: "#"
    },
    {
      title: "Netflix Clone",
      category: "Web Apps",
      purpose: "To construct a high-fidelity streaming platform clone that flawlessly replicates dynamic content discovery, personalized user profiles, and complex UI animations.",
      implementation: "I engineered this application from the ground up using the complete MERN stack (MongoDB, Express, React, Node.js). I developed a highly scalable REST API using Node.js and Express to serve multimedia metadata efficiently from a MongoDB database. I implemented rigorous JWT authentication to manage secure user sessions and personalized watchlists. On the frontend, I utilized React to build a highly complex, deeply nested component tree, focusing heavily on CSS architecture to flawlessly replicate the iconic, dynamic movie carousels and immersive UI of a world-class streaming service.",
      description: "Immersive streaming platform clone with JWT auth and dynamic content discovery.",
      longDescription: "A full-featured Netflix clone built to provide an immersive streaming experience. It includes robust user profiles, dynamic movie browsing, and personalized watchlist features. The application utilizes a modern MERN stack architecture to deliver fast, responsive content discovery.",
      challenges: "Implementing a highly responsive and visually identical UI to a world-class platform required meticulous attention to CSS and component structure, particularly for the dynamic movie carousels.",
      images: [
        "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&q=80&w=1200&h=800",
        "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&q=80&w=1200&h=800",
        "https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&q=80&w=1200&h=800"
      ],
      tags: ["MERN", "Streaming"],
      techStack: [
        { name: "React", icon: <FaReact className="text-cyan-400" /> },
        { name: "Node.js", icon: <span className="text-green-500 font-black px-1">Node</span> },
        { name: "Express", icon: <span className="text-gray-300 font-black px-1">Ex</span> },
        { name: "MongoDB", icon: <span className="text-green-400 font-black px-1">DB</span> }
      ],
      websiteUrl: "https://netflix-clone-7.onrender.com",
      githubUrl: "#"
    },
    {
      title: "Weather Application",
      category: "Frontend",
      purpose: "To develop a lightning-fast, highly responsive meteorological dashboard that aggregates and visualizes complex global weather data in real-time.",
      implementation: "I designed and developed this intuitive application utilizing HTML5, CSS3, and vanilla JavaScript, focusing heavily on performance and zero-dependency architecture. I established a robust asynchronous data pipeline to interact with the OpenWeather API, retrieving and parsing complex JSON payloads for real-time meteorological data. A major focus was placed on UI/UX, ensuring graceful error handling (e.g., for invalid geolocations) and implementing dynamic loading states to maintain a perfectly smooth user interaction model.",
      description: "Real-time weather forecast app powered by the OpenWeather API.",
      longDescription: "This weather application delivers instant, accurate weather updates through a clean and engaging user interface. It focuses heavily on user-friendly interaction and easy navigation, leveraging the OpenWeather API for reliable global weather data.",
      challenges: "Handling asynchronous API calls and gracefully managing loading states and error handling (such as invalid city names) was crucial for maintaining a smooth user experience.",
      images: [
        "https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&q=80&w=1200&h=800",
        "https://images.unsplash.com/photo-1504608524841-42ce6c20b005?auto=format&fit=crop&q=80&w=1200&h=800",
        "https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&q=80&w=1200&h=800"
      ],
      tags: ["API Integration", "UI/UX"],
      techStack: [
        { name: "JavaScript", icon: <span className="text-yellow-400 font-black px-1">JS</span> },
        { name: "HTML5", icon: <span className="text-orange-500 font-black px-1">H5</span> },
        { name: "CSS3", icon: <span className="text-blue-500 font-black px-1">C3</span> }
      ],
      websiteUrl: "https://weatherapp186.netlify.app",
      githubUrl: "#"
    }
  ];

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(project => project.category === activeFilter || project.tags.includes(activeFilter));

  return (
    <section id="projects" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Decorative Elements */}
      <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] -z-10" />
      <div className="absolute top-40 left-10 w-32 h-32 bg-[radial-gradient(#ffffff22_2px,transparent_2px)] [background-size:24px_24px]" />
      <div className="absolute top-40 right-10 w-32 h-32 bg-[radial-gradient(#ffffff22_2px,transparent_2px)] [background-size:24px_24px]" />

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
            <span className="text-sm font-bold text-purple-400 tracking-widest uppercase">My Work</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold font-heading mb-6"
          >
            Featured <span className="text-purple-500">Projects</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/60 max-w-2xl mx-auto text-lg"
          >
            Here are some of the projects I've worked on. Click on any project for a deep dive into the architecture and challenges.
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

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-20"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                layoutId={`project-${project.title}`}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
                key={project.title}
                onClick={() => setSelectedProject(project)}
                className="cursor-pointer h-full"
              >
                <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={2000} className="h-full">
                  <SpotlightCard className="glass-card flex flex-col group overflow-hidden h-full rounded-[24px]" data-cursor="VIEW">
                    <BrowserMockup className="h-56 rounded-b-none border-x-0 border-t-0 shadow-none">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0E1228] to-transparent z-10 opacity-40"></div>
                      <div className="absolute top-4 left-4 z-20">
                        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-purple-500/20 text-purple-200 border border-purple-500/30 backdrop-blur-md">
                          {project.tags[0]}
                        </span>
                      </div>
                      <motion.img 
                        layoutId={`image-${project.title}`}
                        src={project.images[0]} 
                        alt={project.title} 
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
                      />
                    </BrowserMockup>
                    
                    <div className="p-8 flex flex-col flex-grow">
                      <motion.h3 layoutId={`title-${project.title}`} className="text-xl font-bold font-heading text-white mb-3 group-hover:text-purple-400 transition-colors duration-300">
                        {project.title}
                      </motion.h3>
                      <p className="text-white/60 text-sm leading-relaxed mb-6 flex-grow">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-2 mb-8">
                        {project.techStack.map((tech, i) => (
                          <div key={i} className="flex items-center gap-1.5 text-xs font-semibold text-white/70">
                            {tech.icon} {tech.name}
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between pt-5 border-t border-white/10 mt-auto relative z-20">
                        <div className="flex items-center gap-3">
                          {project.githubUrl && (
                            <a 
                              href={project.githubUrl} 
                              target={project.githubUrl !== "#" ? "_blank" : "_self"}
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                              title="Source Code"
                            >
                              <Github size={18} />
                            </a>
                          )}
                          {project.websiteUrl && project.websiteUrl !== "#" && (
                            <a 
                              href={project.websiteUrl} 
                              target="_blank" 
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="w-10 h-10 rounded-full bg-white/5 hover:bg-purple-500/20 border border-white/10 hover:border-purple-500/50 flex items-center justify-center text-white/70 hover:text-purple-400 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(168,85,247,0.4)]"
                              title="Live Website"
                            >
                              <ExternalLink size={18} />
                            </a>
                          )}
                          {project.playStoreUrl && (
                            <a 
                              href={project.playStoreUrl} 
                              target="_blank" 
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="w-10 h-10 rounded-full bg-white/5 hover:bg-green-500/20 border border-white/10 hover:border-green-500/50 flex items-center justify-center text-green-400/80 hover:text-green-400 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(34,197,94,0.4)]"
                              title="Play Store"
                            >
                              <FaGooglePlay size={16} />
                            </a>
                          )}
                        </div>
                        <span className="text-purple-400 text-sm font-semibold group-hover:bg-purple-500 group-hover:text-white transition-all duration-300 flex items-center gap-2 bg-purple-500/10 px-4 py-2.5 rounded-full border border-purple-500/20 shadow-inner">
                          Case Study <ArrowRight size={16} />
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </Tilt>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Advanced Bento Grid Modal */}
      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#070B17]/95 backdrop-blur-xl z-[100]"
            />
            <div 
              className="fixed inset-0 z-[101] p-4 md:p-8 overflow-y-scroll overscroll-contain touch-pan-y hide-scrollbar pointer-events-auto"
              onClick={(e) => {
                if (e.target === e.currentTarget) setSelectedProject(null);
              }}
              data-cursor="CLOSE"
              data-lenis-prevent
            >
              <motion.div 
                layoutId={`project-${selectedProject.title}`}
                className="w-full max-w-7xl mx-auto bg-transparent relative flex flex-col gap-6 py-12 md:py-20"
                data-cursor="DEFAULT"
              >
                
                {/* 1. Header Area: Title & Purpose */}
                <div className="glass-card p-8 md:p-12 relative overflow-hidden bg-gradient-to-r from-purple-900/40 to-transparent border-purple-500/20">
                    <button 
                      onClick={() => setSelectedProject(null)}
                      className="absolute top-4 right-4 md:top-8 md:right-8 w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/50 text-white/60 hover:text-red-400 transition-all z-50 hover:scale-110"
                      title="Close Case Study"
                    >
                      <X size={24} />
                    </button>
                    <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] -z-10" />
                    
                    <div className="flex flex-col lg:flex-row gap-8 justify-between items-start">
                        <div className="flex-1">
                            <span className="px-4 py-1.5 text-sm font-semibold rounded-full bg-purple-500/20 text-purple-200 border border-purple-500/30 backdrop-blur-md mb-6 inline-block">
                              {selectedProject.category} Case Study
                            </span>
                            <motion.h3 layoutId={`title-${selectedProject.title}`} className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-6 leading-tight">
                              {selectedProject.title}
                            </motion.h3>
                        </div>
                        <div className="flex-1 bg-black/20 p-6 rounded-2xl border-l-4 border-purple-500 shadow-inner">
                            <h4 className="text-purple-400 font-bold mb-2 uppercase tracking-widest text-sm flex items-center gap-2">
                                <Award size={16} /> Project Purpose
                            </h4>
                            <p className="text-white/80 text-lg leading-relaxed">
                                {selectedProject.purpose}
                            </p>
                        </div>
                    </div>
                </div>

                {/* 2. Main Body Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    
                    {/* Left Column (Span 7) - Visuals & Challenges */}
                    <div className="lg:col-span-7 flex flex-col gap-6">
                        {/* Browser Carousel */}
                        <BrowserMockup className="h-[300px] md:h-[450px] shrink-0 border-white/20">
                          <div className="flex overflow-x-auto snap-x snap-mandatory h-full hide-scrollbar scroll-smooth" data-cursor="DRAG">
                            {selectedProject.images.map((img, i) => (
                              <motion.div 
                                key={i} 
                                className="w-full h-full shrink-0 snap-center relative"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 * i }}
                              >
                                {i === 0 && <div className="absolute inset-0 bg-gradient-to-t from-[#0E1228] via-transparent to-transparent z-10 opacity-30"></div>}
                                <img 
                                  src={img} 
                                  alt={`${selectedProject.title} screenshot ${i+1}`} 
                                  className="w-full h-full object-cover" 
                                />
                              </motion.div>
                            ))}
                          </div>
                          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20 pointer-events-none">
                             <span className="text-xs font-bold text-white/50 bg-black/50 px-3 py-1 rounded-full backdrop-blur-md border border-white/10">
                                Scroll images →
                             </span>
                          </div>
                        </BrowserMockup>

                        {/* Challenges & Overview */}
                        <div className="glass-card p-8 border-pink-500/20 bg-gradient-to-tr from-pink-900/10 to-transparent h-full">
                          <h4 className="text-xl md:text-2xl font-bold text-pink-400 mb-4 flex items-center gap-3">
                            <Rocket className="text-pink-400" />
                            Challenges & Solutions
                          </h4>
                          <p className="text-white/80 leading-relaxed text-base">
                            {selectedProject.challenges}
                          </p>
                          <div className="mt-6 pt-6 border-t border-white/10">
                            <p className="text-white/60 leading-relaxed text-sm">
                                {selectedProject.longDescription}
                            </p>
                          </div>
                        </div>
                    </div>

                    {/* Right Column (Span 5) - Role, Tech Stack & Links */}
                    <div className="lg:col-span-5 flex flex-col gap-6">
                        
                        {/* Action Buttons */}
                        <div className="glass-card p-6 flex flex-col sm:flex-row lg:flex-col gap-3 bg-gradient-to-b from-purple-900/20 to-transparent border-purple-500/20">
                            {selectedProject.websiteUrl && (
                              <a href={selectedProject.websiteUrl} target="_blank" rel="noreferrer" className="btn-primary w-full justify-center py-4 text-base shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]">
                                View Live Website <ExternalLink size={18} />
                              </a>
                            )}
                            {selectedProject.playStoreUrl && (
                              <a href={selectedProject.playStoreUrl} target="_blank" rel="noreferrer" className="btn-secondary w-full justify-center py-4 text-base border-green-500/40 hover:bg-green-500/20 hover:border-green-500 text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.1)]">
                                Open in Play Store <ExternalLink size={18} />
                              </a>
                            )}
                            {selectedProject.githubUrl && (
                              <a href={selectedProject.githubUrl} target="_blank" rel="noreferrer" className="btn-secondary w-full justify-center py-4 text-base">
                                Source Code <Github size={18} />
                              </a>
                            )}
                        </div>

                        {/* End to End Implementation */}
                        <div className="glass-card p-8 border-cyan-500/20 bg-gradient-to-tl from-cyan-900/10 to-transparent">
                          <h4 className="text-xl md:text-2xl font-bold text-cyan-400 mb-4 flex items-center gap-3">
                            <Award className="text-cyan-400" />
                            My Role & Implementation
                          </h4>
                          <p className="text-white/80 leading-relaxed text-base">
                            {selectedProject.implementation}
                          </p>
                        </div>

                        {/* Tech Stack */}
                        <div className="glass-card p-8 overflow-hidden relative flex-grow flex flex-col">
                          <h4 className="text-lg font-bold text-white mb-6">Technologies Used</h4>
                          <div className="flex flex-wrap gap-2.5">
                            {selectedProject.techStack.map((tech, i) => (
                              <div key={i} className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-purple-500/20 hover:scale-105 transition-all cursor-default shadow-inner">
                                <span className="text-xl">{tech.icon}</span>
                                <span className="text-sm font-semibold">{tech.name}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                    </div>
                </div>

              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

    </section>
  );
};
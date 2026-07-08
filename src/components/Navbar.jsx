import { useState, useEffect } from "react";
import { Menu, X, Download, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { MagneticWrapper } from "./MagneticWrapper";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Home");
  const [showResume, setShowResume] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // ScrollSpy logic
      const scrollPosition = window.scrollY + 300; // offset to trigger active state early
      
      for (let i = navItems.length - 1; i >= 0; i--) {
        const sectionId = navItems[i].href.substring(1);
        const section = document.getElementById(sectionId);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveItem(navItems[i].name);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-transparent",
          isScrolled
            ? "py-4 bg-[#0E1228]/80 backdrop-blur-xl border-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            : "py-6 bg-transparent"
        )}
      >
        <div className="container-custom flex items-center justify-between">
          {/* Logo */}
          {/* Custom Integrated SVG Monogram */}
          <a href="#home" className="flex items-center gap-4 group" onClick={() => setActiveItem("Home")}>
            <div className="relative flex items-center justify-center w-12 h-12 shrink-0 group-hover:scale-105 transition-transform duration-500">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full blur-[12px] opacity-30 group-hover:opacity-70 transition-opacity duration-500"></div>
              
              <svg 
                className="w-10 h-10 relative z-10 drop-shadow-[0_0_8px_rgba(168,85,247,0.6)]" 
                viewBox="0 0 110 100" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* V Shape */}
                <path 
                  d="M15 20 L45 80 L75 20" 
                  stroke="url(#v-grad)" 
                  strokeWidth="14" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
                {/* D Curve */}
                <path 
                  d="M75 20 C 115 20 115 80 45 80" 
                  stroke="url(#d-grad)" 
                  strokeWidth="14" 
                  strokeLinecap="round" 
                />
                <defs>
                  <linearGradient id="v-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#a855f7" /> {/* purple-500 */}
                    <stop offset="100%" stopColor="#ec4899" /> {/* pink-500 */}
                  </linearGradient>
                  <linearGradient id="d-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#06b6d4" /> {/* cyan-500 */}
                    <stop offset="100%" stopColor="#3b82f6" /> {/* blue-500 */}
                  </linearGradient>
                </defs>
              </svg>
            </div>
            
            <div className="hidden sm:flex flex-col">
              <span className="font-heading font-black text-xl text-white tracking-tight leading-none mb-1">
                Venkatarao Dama
              </span>
              <span className="text-xs text-purple-400 font-bold tracking-widest uppercase group-hover:text-pink-400 transition-colors">
                Full Stack Developer
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setActiveItem(item.name)}
                className="relative group py-2"
              >
                <span className={cn(
                  "text-sm font-medium transition-colors duration-300",
                  activeItem === item.name ? "text-white" : "text-white/60 group-hover:text-white"
                )}>
                  {item.name}
                </span>
                <span className={cn(
                  "absolute bottom-0 left-0 w-full h-[2px] rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300",
                  activeItem === item.name ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100"
                )} />
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <MagneticWrapper>
              <button onClick={() => setShowResume(true)} className="btn-primary py-2.5 px-6 text-sm">
                <FileText size={16} /> View Resume
              </button>
            </MagneticWrapper>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden relative z-[60] p-2 text-white/80 hover:text-white transition-colors"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-[#070B17]/98 flex flex-col items-center justify-center gap-8 lg:hidden pt-20"
          >
            {navItems.map((item, i) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => {
                  setActiveItem(item.name);
                  setIsMenuOpen(false);
                }}
                className="text-3xl font-heading font-bold text-white/70 hover:text-white transition-colors"
              >
                {item.name}
              </motion.a>
            ))}
            <motion.button
              onClick={() => {
                setShowResume(true);
                setIsMenuOpen(false);
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navItems.length * 0.1 }}
              className="btn-primary mt-4"
            >
              <FileText size={18} /> View Resume
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Resume Modal */}
      <AnimatePresence>
        {showResume && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#070B17]/90 backdrop-blur-md"
              onClick={() => setShowResume(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl h-[85vh] bg-[#0E1228] border border-white/10 shadow-[0_0_50px_rgba(139,92,246,0.3)] rounded-[24px] overflow-hidden flex flex-col z-10"
            >
              <div className="flex items-center justify-between p-4 md:px-8 border-b border-white/10 bg-white/5 backdrop-blur-md shrink-0">
                <h3 className="text-xl font-heading font-bold text-white flex items-center gap-3">
                  <FileText size={24} className="text-purple-400" /> Venkatarao_Dama_Resume.pdf
                </h3>
                <div className="flex items-center gap-3 md:gap-6">
                  <a href="/projects/venkat_resume.pdf" download="Venkatarao_Dama_Resume.pdf" className="btn-primary py-2 px-4 text-sm hidden md:flex">
                    <Download size={16} /> Download PDF
                  </a>
                  <a href="/projects/venkat_resume.pdf" download="Venkatarao_Dama_Resume.pdf" className="w-10 h-10 rounded-full bg-purple-500/20 hover:bg-purple-500/40 border border-purple-500/30 flex items-center justify-center text-purple-400 md:hidden transition-colors">
                    <Download size={18} />
                  </a>
                  <button onClick={() => setShowResume(false)} className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors">
                    <X size={20} />
                  </button>
                </div>
              </div>
              <div className="flex-1 bg-white/5 relative">
                {/* Fallback for browsers that don't support PDF inline viewing */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 z-0">
                  <FileText size={64} className="text-white/20 mb-4" />
                  <p className="text-white/60 mb-6 max-w-md">Your browser might not support inline PDF viewing. You can download the resume directly using the button above.</p>
                </div>
                <iframe 
                  src="/projects/venkat_resume.pdf" 
                  className="w-full h-full border-none relative z-10" 
                  title="Resume" 
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

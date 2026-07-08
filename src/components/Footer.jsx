import { Github, Linkedin, Mail, Heart, ArrowUp, Twitter } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="relative pt-20 pb-10 overflow-hidden border-t border-white/5 bg-[#070B17]">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-purple-600/10 blur-[100px] -z-10" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-6 w-fit">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center text-white font-heading font-bold text-xl shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                VD
              </div>
              <span className="font-heading font-bold text-xl text-white tracking-tight">Venkatarao Dama</span>
            </a>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm mb-8">
              A passionate Full Stack Developer building world-class web applications with Java, React, and cloud technologies. Always focused on quality, performance, and user experience.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com/20KT1A0567" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-purple-600 hover:border-purple-500 transition-all duration-300">
                <Github size={18} />
              </a>
              <a href="https://linkedin.com/in/dama-venkataraod" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-purple-600 hover:border-purple-500 transition-all duration-300">
                <Linkedin size={18} />
              </a>
              <a href="mailto:venkataraodama660@gmail.com" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-purple-600 hover:border-purple-500 transition-all duration-300">
                <Mail size={18} />
              </a>
              <a href="https://x.com/Dama82829884" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-purple-600 hover:border-purple-500 transition-all duration-300">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold font-heading mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Skills', 'Experience', 'Projects'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-white/60 hover:text-purple-400 text-sm font-medium transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold font-heading mb-6">Services</h4>
            <ul className="space-y-4">
              {['Frontend Development', 'Backend Development', 'REST API Design', 'Cloud Deployment', 'Database Architecture'].map((service) => (
                <li key={service}>
                  <span className="text-white/60 text-sm font-medium">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm font-medium flex items-center gap-1">
            © {currentYear} Venkatarao Dama. Built with <Heart size={14} className="text-pink-500 fill-pink-500" />
          </p>
          
          <button 
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all group"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} className="transform group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

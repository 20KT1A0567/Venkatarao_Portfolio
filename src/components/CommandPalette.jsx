import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, TerminalSquare, FileText, Code, Mail, Github, Linkedin, Home, Twitter } from "lucide-react";

const commands = [
  { id: "home", title: "Go to Home", icon: <Home size={16} />, action: () => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" }) },
  { id: "about", title: "Go to About", icon: <TerminalSquare size={16} />, action: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }) },
  { id: "projects", title: "Go to Projects", icon: <Code size={16} />, action: () => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }) },
  { id: "contact", title: "Send a Message", icon: <Mail size={16} />, action: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) },
  { id: "resume", title: "Download Resume", icon: <FileText size={16} />, action: () => window.open("/projects/venkat_resume.pdf", "_blank") },
  { id: "github", title: "View GitHub", icon: <Github size={16} />, action: () => window.open("https://github.com/anushatechnologies", "_blank") },
  { id: "linkedin", title: "View LinkedIn", icon: <Linkedin size={16} />, action: () => window.open("https://linkedin.com/in/dama-venkataraod", "_blank") },
  { id: "twitter", title: "View Twitter", icon: <Twitter size={16} />, action: () => window.open("https://x.com/Dama82829884", "_blank") },
];

export const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      setSearch("");
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  const filteredCommands = commands.filter((cmd) =>
    cmd.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (action) => {
    action();
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[20vh] sm:pt-[25vh]">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-[#070B17]/80 backdrop-blur-sm"
          />

          {/* Palette */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative w-[90%] max-w-xl bg-[#0E1228] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Search Input */}
            <div className="flex items-center px-4 py-4 border-b border-white/10">
              <Search className="text-white/40 mr-3" size={20} />
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Type a command or search..."
                className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-white/40 text-lg"
              />
              <div className="text-xs text-white/30 bg-white/5 px-2 py-1 rounded border border-white/10">ESC</div>
            </div>

            {/* Command List */}
            <div className="max-h-[300px] overflow-y-auto p-2 hide-scrollbar">
              {filteredCommands.length === 0 ? (
                <div className="py-8 text-center text-white/40 text-sm">No results found.</div>
              ) : (
                filteredCommands.map((cmd) => (
                  <button
                    key={cmd.id}
                    onClick={() => handleSelect(cmd.action)}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-purple-500/20 text-left group transition-colors"
                  >
                    <div className="text-white/40 group-hover:text-purple-400 transition-colors">
                      {cmd.icon}
                    </div>
                    <span className="text-white/70 group-hover:text-white font-medium transition-colors">
                      {cmd.title}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

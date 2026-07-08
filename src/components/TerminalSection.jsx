import { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon, Maximize2, X, Minus } from "lucide-react";
import { motion } from "framer-motion";
import { TextReveal } from "./TextReveal";

const initialHistory = [
  { type: "input", text: "whoami" },
  { type: "output", text: "Venkatarao Dama" },
  { type: "output", text: "Full Stack Developer | Java Spring Boot | React | AWS" },
  { type: "output", text: "Type 'help' to see available commands." }
];

export const TerminalSection = () => {
  const [history, setHistory] = useState(initialHistory);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    const newHistory = [...history, { type: "input", text: cmd }];
    
    if (trimmed === "clear") {
      setHistory([]);
      return;
    }
    
    switch (trimmed) {
      case "help":
        newHistory.push({ type: "output", text: "Available commands: whoami, skills, projects, contact, clear, npm run dev, sudo" });
        break;
      case "whoami":
        newHistory.push({ type: "output", text: "Venkatarao Dama. A passionate Full Stack Developer building scalable applications." });
        newHistory.push({ type: "output", text: "Navigating to About Section..." });
        setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 800);
        break;
      case "skills":
        newHistory.push({ type: "output", text: "[FRONTEND]: React, HTML, CSS, TailwindCSS, Bootstrap" });
        newHistory.push({ type: "output", text: "[BACKEND]: Java, Spring Boot, REST APIs, Microservices" });
        newHistory.push({ type: "output", text: "[CLOUD/DB]: AWS, Docker, MySQL, Firebase" });
        newHistory.push({ type: "output", text: "Navigating to Skills Section..." });
        setTimeout(() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }), 800);
        break;
      case "projects":
        newHistory.push({ type: "output", text: "Fetching active projects..." });
        newHistory.push({ type: "output", text: "1. E-Commerce Platform (React + Spring Boot)" });
        newHistory.push({ type: "output", text: "2. Business Platform (Microservices architecture)" });
        newHistory.push({ type: "output", text: "Navigating to Projects Section..." });
        setTimeout(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }), 800);
        break;
      case "contact":
        newHistory.push({ type: "output", text: "Email: venkataraodama660@gmail.com" });
        newHistory.push({ type: "output", text: "Phone: +91 9948598350" });
        newHistory.push({ type: "output", text: "Navigating to Contact Section..." });
        setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 800);
        break;
      case "npm run dev":
        newHistory.push({ type: "output", text: "> beautiful-portfolio@1.0.0 dev" });
        newHistory.push({ type: "output", text: "> vite" });
        newHistory.push({ type: "output", text: "" });
        newHistory.push({ type: "output", text: "  VITE v5.4.0  ready in 150 ms" });
        newHistory.push({ type: "output", text: "" });
        newHistory.push({ type: "output", text: "  ➜  Local:   http://localhost:5173/" });
        newHistory.push({ type: "output", text: "✨ You are already running the dev server! You're inside it right now. Matrix style." });
        break;
      case "sudo":
        newHistory.push({ type: "output", text: "Nice try. This incident will be reported." });
        break;
      case "":
        break;
      default:
        newHistory.push({ type: "output", text: `Command not found: ${trimmed}. Type 'help' for a list of commands.` });
    }
    
    setHistory(newHistory);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleCommand(input);
      setInput("");
    }
  };

  return (
    <section id="terminal" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-green-500/10 rounded-full blur-[120px] -z-10" />
      
      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-sm font-bold text-green-400 tracking-widest uppercase">Interactive</span>
          </div>
          
          <TextReveal 
            text="Developer Terminal" 
            className="text-4xl md:text-5xl font-bold font-heading mb-6 justify-center text-white"
          />
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            A command-line interface to my portfolio. Go ahead, type a command.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto rounded-xl overflow-hidden border border-white/10 shadow-[0_0_30px_rgba(34,197,94,0.15)] bg-[#0A0D18]"
        >
          {/* Terminal Header */}
          <div className="h-10 bg-white/5 border-b border-white/10 flex items-center px-4 justify-between select-none">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 cursor-pointer transition-colors" />
              <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 cursor-pointer transition-colors" />
              <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 cursor-pointer transition-colors" />
            </div>
            <div className="flex items-center gap-2 text-white/40 text-xs font-mono">
              <TerminalIcon size={14} />
              <span>venkat@portfolio:~</span>
            </div>
            <div className="flex gap-2 text-white/40">
              <Minus size={14} className="hover:text-white cursor-pointer" />
              <Maximize2 size={14} className="hover:text-white cursor-pointer" />
              <X size={14} className="hover:text-white cursor-pointer" />
            </div>
          </div>

          {/* Terminal Body */}
          <div className="p-6 h-[400px] overflow-y-auto font-mono text-sm md:text-base custom-scrollbar bg-[#050810]" onClick={() => document.getElementById("terminal-input").focus()}>
            {history.map((line, i) => (
              <div key={i} className="mb-2">
                {line.type === "input" ? (
                  <div className="flex gap-2 text-white">
                    <span className="text-green-400">venkat@portfolio</span>
                    <span className="text-purple-400">~</span>
                    <span className="text-white">$</span>
                    <span>{line.text}</span>
                  </div>
                ) : (
                  <div className="text-white/70 whitespace-pre-wrap">{line.text}</div>
                )}
              </div>
            ))}
            
            <div className="flex gap-2 text-white mt-2">
              <span className="text-green-400">venkat@portfolio</span>
              <span className="text-purple-400">~</span>
              <span className="text-white">$</span>
              <input 
                id="terminal-input"
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="bg-transparent border-none outline-none flex-1 text-white caret-green-400"
                autoComplete="off"
                spellCheck="false"
              />
            </div>
            <div ref={bottomRef} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

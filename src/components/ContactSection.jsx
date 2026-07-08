import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, MapPin, Phone, Github, Linkedin, MessageSquare, Terminal as TerminalIcon, Twitter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(0);
  const [terminalHistory, setTerminalHistory] = useState([
    { type: 'system', text: 'Initializing secure connection to Venkatarao Server...' },
    { type: 'system', text: 'Connection established.' },
    { type: 'prompt', text: 'Please enter your name:' }
  ]);
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef(null);
  const terminalBodyRef = useRef(null);

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [terminalHistory]);

  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim() && step < 3) return;

    const currentInput = inputValue.trim();
    const newHistory = [...terminalHistory];
    
    if (currentInput) {
      newHistory.push({ type: 'input', text: currentInput });
    }

    if (step === 0) {
      setFormData({ ...formData, name: currentInput });
      newHistory.push({ type: 'prompt', text: 'Please enter your email address:' });
      setStep(1);
    } else if (step === 1) {
      setFormData({ ...formData, email: currentInput });
      newHistory.push({ type: 'prompt', text: 'Enter your message:' });
      setStep(2);
    } else if (step === 2) {
      const finalFormData = { ...formData, message: currentInput };
      setFormData(finalFormData);
      newHistory.push({ type: 'system', text: 'Encrypting payload and transmitting...' });
      setStep(3);
      setIsSubmitting(true);
      
      // Make real HTTP POST request to Web3Forms
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY || "YOUR_ACCESS_KEY_HERE",
          name: finalFormData.name,
          email: finalFormData.email,
          message: finalFormData.message,
        }),
      })
      .then(async (res) => {
        const data = await res.json();
        if (data.success) {
          setTerminalHistory(prev => [
            ...prev, 
            { type: 'success', text: 'SUCCESS: Message successfully dispatched to Venkatarao.' },
            { type: 'prompt', text: 'Type "reset" to send another message, or close terminal.' }
          ]);
          toast({
            title: "Transmission Successful",
            description: "Your message has been delivered to Venkatarao's email.",
          });
        } else {
          throw new Error(data.message);
        }
      })
      .catch((err) => {
        setTerminalHistory(prev => [
          ...prev, 
          { type: 'system', text: `ERROR: Transmission failed. ${err.message}` },
          { type: 'prompt', text: 'Type "reset" to try again.' }
        ]);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
    } else if (step === 3 && currentInput.toLowerCase() === 'reset') {
       setFormData({ name: "", email: "", message: "" });
       setStep(0);
       newHistory.push({ type: 'system', text: 'Terminal reset.' });
       newHistory.push({ type: 'prompt', text: 'Please enter your name:' });
    }

    setTerminalHistory(newHistory);
    setInputValue("");
  };

  const contactInfo = [
    { icon: <Mail className="text-purple-400" size={24} />, label: "Email", value: "venkataraodama660@gmail.com", href: "mailto:venkataraodama660@gmail.com" },
    { icon: <Phone className="text-pink-400" size={24} />, label: "Phone", value: "+91 9948598350", href: "tel:+919948598350" },
    { icon: <MapPin className="text-blue-400" size={24} />, label: "Location", value: "Hyderabad, India", href: "#" }
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-purple-600/10 rounded-full blur-[150px] -z-10" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-purple-500" />
              <span className="text-sm font-bold text-purple-400 tracking-widest uppercase">Get In Touch</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-bold font-heading mb-6">
              Let's <span className="text-purple-500">Connect</span>
            </h2>
            
            <p className="text-white/60 text-lg leading-relaxed mb-12 max-w-md mx-auto lg:mx-0">
              Ready to start a project? Access my secure terminal to send an encrypted message directly to my inbox.
            </p>

            <div className="space-y-8 mb-12 flex flex-col items-center lg:items-start w-full">
              {contactInfo.map((info, idx) => (
                <a key={idx} href={info.href} className="flex items-center gap-6 group w-fit text-left">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:border-purple-500/50 transition-all duration-300 shadow-inner">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-sm text-white/50 mb-1 font-medium">{info.label}</p>
                    <p className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="flex gap-4 justify-center lg:justify-start">
              <a href="https://github.com/anushatechnologies" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 hover:bg-purple-600 flex items-center justify-center text-white/80 hover:text-white transition-colors duration-300">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com/in/dama-venkataraod" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 hover:bg-purple-600 flex items-center justify-center text-white/80 hover:text-white transition-colors duration-300">
                <Linkedin size={20} />
              </a>
              <a href="mailto:venkataraodama660@gmail.com" className="w-12 h-12 rounded-full bg-white/5 hover:bg-purple-600 flex items-center justify-center text-white/80 hover:text-white transition-colors duration-300">
                <MessageSquare size={20} />
              </a>
              <a href="https://x.com/Dama82829884" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 hover:bg-purple-600 flex items-center justify-center text-white/80 hover:text-white transition-colors duration-300">
                <Twitter size={20} />
              </a>
            </div>
          </motion.div>

          {/* Right Column - Terminal Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[500px] w-full max-w-[600px] mx-auto lg:mx-0"
          >
            <div 
              className="w-full h-full rounded-2xl overflow-hidden bg-[#0A0A0A] border border-white/10 flex flex-col font-mono shadow-[0_0_50px_rgba(139,92,246,0.15)] cursor-text"
              onClick={handleTerminalClick}
            >
              {/* Terminal Header */}
              <div className="bg-[#1A1A1A] px-4 py-3 flex items-center gap-2 border-b border-white/5">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                <div className="flex-1 flex justify-center items-center gap-2 text-white/40 text-xs">
                  <TerminalIcon size={14} /> contact_terminal.exe
                </div>
              </div>

              {/* Terminal Body */}
              <div 
                ref={terminalBodyRef}
                className="flex-1 p-6 overflow-y-auto hide-scrollbar flex flex-col gap-3 text-sm md:text-base scroll-smooth"
              >
                {terminalHistory.map((line, idx) => (
                  <div key={idx} className="flex items-start">
                    {line.type === 'prompt' && <span className="text-purple-400 mr-2 shrink-0">visitor@venkat:~$</span>}
                    {line.type === 'input' && <span className="text-purple-400 mr-2 shrink-0">visitor@venkat:~$</span>}
                    <span className={`
                      ${line.type === 'system' ? 'text-white/40' : ''}
                      ${line.type === 'input' ? 'text-white' : ''}
                      ${line.type === 'prompt' ? 'text-blue-400' : ''}
                      ${line.type === 'success' ? 'text-green-400' : ''}
                      break-words flex-1
                    `}>
                      {line.text}
                    </span>
                  </div>
                ))}
                
                {/* Active Input Line */}
                {step < 4 && !isSubmitting && (
                  <form onSubmit={handleTerminalSubmit} className="flex items-start mt-2">
                    <span className="text-purple-400 mr-2 shrink-0">visitor@venkat:~$</span>
                    <input
                      ref={inputRef}
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      className="flex-1 bg-transparent border-none outline-none text-white font-mono caret-purple-500 focus:ring-0 p-0"
                      autoFocus
                      autoComplete="off"
                      spellCheck="false"
                    />
                  </form>
                )}
                
                {isSubmitting && (
                  <div className="flex items-center gap-2 text-yellow-400 mt-2">
                    <div className="w-2 h-4 bg-yellow-400 animate-pulse"></div>
                    Transmitting data...
                  </div>
                )}
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

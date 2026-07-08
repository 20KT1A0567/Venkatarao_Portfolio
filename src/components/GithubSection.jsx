import { motion } from "framer-motion";
import { GitHubCalendar } from "react-github-calendar";
import { Github } from "lucide-react";
import { TextReveal } from "./TextReveal";

export const GithubSection = () => {
  // We can customize the color theme of the calendar
  const theme = {
    light: ['#161B22', '#0e4429', '#006d32', '#26a641', '#39d353'],
    dark: ['#161B22', '#0e4429', '#006d32', '#26a641', '#39d353'],
  };

  return (
    <section id="github" className="py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-green-600/10 rounded-full blur-[120px] -z-10" />
      
      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-sm font-bold text-green-400 tracking-widest uppercase">Consistency</span>
          </div>
          
          <TextReveal 
            text="Days I Code" 
            className="text-4xl md:text-5xl font-bold font-heading mb-6 justify-center text-white"
          />
          <p className="text-white/60 max-w-2xl mx-auto text-lg flex items-center justify-center gap-2">
            <Github size={20} /> My open-source contributions on GitHub
          </p>
        </div>

        {/* Calendar Container */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex justify-center max-w-5xl mx-auto glass-card p-6 md:p-10 rounded-2xl hover:border-green-500/30 transition-colors"
        >
          <div className="w-full overflow-x-auto custom-scrollbar pb-4 flex justify-center">
            <div className="min-w-[800px]">
              <GitHubCalendar 
                username="20KT1A0567" 
                colorScheme="dark"
                theme={theme}
                fontSize={16}
                blockSize={14}
                blockMargin={5}
                blockRadius={4}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

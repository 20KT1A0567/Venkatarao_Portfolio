import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export const FloatingDock = () => {
  const mouseX = useMotionValue(Infinity);

  const icons = [
    { name: "GitHub", icon: <Github />, href: "https://github.com/anushatechnologies" },
    { name: "LinkedIn", icon: <Linkedin />, href: "https://linkedin.com/in/dama-venkataraod" },
    { name: "Email", icon: <Mail />, href: "mailto:venkataraodama660@gmail.com" },
    { name: "Twitter", icon: <Twitter />, href: "https://x.com/Dama82829884" },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] pointer-events-auto">
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="flex items-center gap-4 px-4 py-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-[0_0_30px_rgba(139,92,246,0.15)]"
      >
        {icons.map((item, i) => (
          <DockIcon key={i} mouseX={mouseX} href={item.href}>
            {item.icon}
          </DockIcon>
        ))}
      </motion.div>
    </div>
  );
};

const DockIcon = ({ mouseX, children, href }) => {
  const ref = useRef(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-150, 0, 150], [40, 70, 40]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noreferrer"
      style={{ width, height: width }}
      className="flex items-center justify-center rounded-full bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border border-white/10 hover:border-purple-500/50 hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-colors"
    >
      <div className="scale-75 origin-center pointer-events-none flex items-center justify-center w-full h-full">
        {children}
      </div>
    </motion.a>
  );
};

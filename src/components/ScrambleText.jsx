import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+{}|[]\\:;\"'<>,.?/";

export const ScrambleText = ({ text, className = "", delay = 0, duration = 1500 }) => {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let timeoutId;
    let intervalId;

    const scramble = () => {
      let iteration = 0;
      const totalIterations = text.length * 3;
      const step = duration / totalIterations;

      clearInterval(intervalId);

      intervalId = setInterval(() => {
        setDisplayText((prev) =>
          text
            .split("")
            .map((char, index) => {
              if (index < iteration / 3) return char;
              if (char === " ") return " ";
              return CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
            })
            .join("")
        );

        if (iteration >= totalIterations) {
          clearInterval(intervalId);
          setDisplayText(text);
        }
        iteration += 1;
      }, step);
    };

    timeoutId = setTimeout(scramble, delay);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [text, delay, duration]);

  return (
    <motion.span className={`inline-block cursor-default ${className}`}>
      {displayText || text.replace(/./g, "\u00A0")}
    </motion.span>
  );
};

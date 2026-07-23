"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          aria-label="Volver al inicio"
          onClick={scrollToTop}
          initial={{
            opacity: 0,
            scale: 0.8,
            y: 20,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.8,
            y: 20,
          }}
          whileHover={{
            y: -4,
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.94,
          }}
          transition={{
            duration: 0.25,
          }}
          className="
            fixed bottom-6 right-6 z-[60]
            flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center
            rounded-2xl
            border border-lime-400/20
            bg-[#0f1e17]/85
            text-lime-400
            shadow-[0_12px_40px_rgba(0,0,0,0.35)]
            backdrop-blur-xl
            transition-colors
            hover:border-lime-400/50
            hover:bg-lime-400
            hover:text-[#07120d]
            sm:bottom-8 sm:right-8
          "
        >
          <ChevronUp size={22} strokeWidth={2.4} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
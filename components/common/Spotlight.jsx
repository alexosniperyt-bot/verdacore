"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export default function Spotlight() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 45,
    damping: 20,
    mass: 0.8,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 45,
    damping: 20,
    mass: 0.8,
  });

  useEffect(() => {
    const handleMouseMove = (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 45;
      const y = (event.clientY / window.innerHeight - 0.5) * 35;

      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Luz principal detrás del contenido */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
        }}
        className="absolute left-[8%] top-[14%] h-[520px] w-[520px] rounded-full bg-lime-400/[0.07] blur-[170px]"
      />

      {/* Luz detrás del dashboard */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.35, 0.55, 0.35],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[4%] top-[12%] h-[620px] w-[620px] rounded-full bg-emerald-500/[0.07] blur-[190px]"
      />

      {/* Luz inferior */}
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[-280px] left-[35%] h-[500px] w-[700px] rounded-full bg-lime-300/[0.035] blur-[190px]"
      />
    </div>
  );
}
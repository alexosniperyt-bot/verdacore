"use client";

import { motion } from "framer-motion";

export default function BackgroundGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#07120d]"
    >
      {/* Degradado base */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#102419_0%,#07120d_48%,#040b07_100%)]" />

      {/* Cuadrícula sutil */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px)
          `,
          backgroundSize: "54px 54px",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
        }}
      />

      {/* Glow superior izquierdo */}
      <motion.div
        animate={{
          x: [0, 35, 0],
          y: [0, 25, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-52 top-24 h-[520px] w-[520px] rounded-full bg-lime-400/[0.08] blur-[170px]"
      />

      {/* Glow superior derecho */}
      <motion.div
        animate={{
          x: [0, -30, 0],
          y: [0, 40, 0],
          scale: [1, 1.12, 1],
        }}
        transition={{
          duration: 19,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-56 top-[12%] h-[560px] w-[560px] rounded-full bg-emerald-500/[0.07] blur-[190px]"
      />

      {/* Glow central */}
      <div className="absolute left-1/2 top-[45%] h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-lime-300/[0.025] blur-[180px]" />

      {/* Glow inferior */}
      <motion.div
        animate={{
          x: [0, 45, 0],
          y: [0, -25, 0],
        }}
        transition={{
          duration: 21,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-64 right-[5%] h-[620px] w-[620px] rounded-full bg-green-500/[0.07] blur-[200px]"
      />

      {/* Línea lateral izquierda */}
      <div className="absolute left-[4%] top-40 hidden h-[65vh] w-px bg-gradient-to-b from-transparent via-lime-400/10 to-transparent xl:block" />

      <div className="absolute left-[calc(4%-3px)] top-[42%] hidden h-[7px] w-[7px] rounded-full bg-lime-400/40 shadow-[0_0_18px_rgba(163,230,53,0.45)] xl:block" />

      {/* Línea lateral derecha */}
      <div className="absolute right-[4%] top-[35%] hidden h-[55vh] w-px bg-gradient-to-b from-transparent via-emerald-400/10 to-transparent xl:block" />

      <div className="absolute right-[calc(4%-3px)] top-[62%] hidden h-[7px] w-[7px] rounded-full bg-emerald-400/30 shadow-[0_0_18px_rgba(52,211,153,0.35)] xl:block" />

      {/* Partículas decorativas */}
      <motion.span
        animate={{
          y: [0, -14, 0],
          opacity: [0.18, 0.5, 0.18],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[9%] top-[28%] hidden h-1.5 w-1.5 rounded-full bg-lime-300 xl:block"
      />

      <motion.span
        animate={{
          y: [0, 18, 0],
          opacity: [0.15, 0.4, 0.15],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[10%] top-[48%] hidden h-1 w-1 rounded-full bg-emerald-300 xl:block"
      />

      <motion.span
        animate={{
          y: [0, -12, 0],
          opacity: [0.12, 0.35, 0.12],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[18%] left-[13%] hidden h-1 w-1 rounded-full bg-lime-200 xl:block"
      />

      {/* Viñeta para enfocar el contenido */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.22)_100%)]" />
    </div>
  );
}
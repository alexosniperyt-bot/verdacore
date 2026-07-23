"use client";

import { motion } from "framer-motion";

import Spotlight from "@/components/common/Spotlight";
import HeroBadges from "@/components/hero/HeroBadges";
import HeroButtons from "@/components/hero/HeroButtons";
import HeroStats from "@/components/hero/HeroStats";
import HeroDashboard from "@/components/hero/HeroDashboard";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden bg-transparent"
    >
      {/* Iluminación dinámica */}
      <Spotlight />

      {/* Decoración adicional */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-[6%] top-[32%] hidden h-px w-20 bg-gradient-to-r from-transparent via-lime-400/30 to-transparent xl:block" />

        <div className="absolute right-[5%] top-[26%] hidden h-1.5 w-1.5 rounded-full bg-lime-400/50 shadow-[0_0_18px_rgba(163,230,53,0.5)] xl:block" />

        <div className="absolute bottom-[20%] left-[8%] hidden h-1 w-1 rounded-full bg-emerald-300/40 shadow-[0_0_14px_rgba(110,231,183,0.35)] xl:block" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-6 py-28 xl:grid-cols-2 xl:px-10">
        {/* Texto */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
        >
          <span className="inline-flex rounded-full border border-lime-400/30 bg-lime-400/10 px-4 py-2 text-sm text-lime-300 backdrop-blur-md">
            Plataforma inteligente de reciclaje
          </span>

          <h1 className="mt-8 text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            Transformamos

            <span className="block text-lime-400">
              residuos PET
            </span>

            en datos e impacto.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-300">
            VerdaCore conecta contenedores inteligentes, analítica en tiempo
            real y economía circular para universidades, empresas y ciudades.
          </p>

          <HeroBadges />

          <HeroButtons />

          <HeroStats />
        </motion.div>

        {/* Dashboard */}
        <motion.div
          initial={{
            opacity: 0,
            x: 45,
            scale: 0.97,
          }}
          animate={{
            opacity: 1,
            x: 0,
            scale: 1,
          }}
          transition={{
            duration: 0.9,
            delay: 0.15,
          }}
          className="relative"
        >
          <div
            aria-hidden="true"
            className="absolute inset-8 -z-10 rounded-[40px] bg-lime-400/[0.08] blur-[90px]"
          />

          <HeroDashboard />
        </motion.div>
      </div>
    </section>
  );
}
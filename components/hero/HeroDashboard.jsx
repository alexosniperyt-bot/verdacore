"use client";

import { motion } from "framer-motion";
import { Activity, BarChart3, Leaf, Recycle } from "lucide-react";

import GlassCard from "@/components/common/GlassCard";
import AnimatedCounter from "@/components/common/AnimatedCounter";
import HeroChart from "@/components/hero/HeroChart";

export default function HeroDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1 }}
      className="flex items-center justify-center"
    >
      <GlassCard className="relative w-full max-w-lg overflow-hidden rounded-[35px] p-8">
        {/* Glow decorativo */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-lime-400/10 blur-3xl" />

        <div className="relative z-10">
          {/* Encabezado */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">Dashboard</h2>

              <p className="text-sm text-gray-400">
                Monitoreo en tiempo real
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/10 px-3 py-1 text-sm text-lime-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-lime-400" />
              Live
            </div>
          </div>

          {/* Impacto ambiental */}
          <div className="rounded-2xl border border-white/5 bg-[#0f1e17] p-5 transition duration-300 hover:border-lime-400/20">
            <div className="mb-2 flex items-center gap-2 text-lime-400">
              <Leaf size={18} />
              <span>Impacto ambiental</span>
            </div>

            <h3 className="text-4xl font-bold text-white">
              <AnimatedCounter
                value={18.4}
                decimals={1}
                suffix=" T"
              />
            </h3>

            <p className="mt-1 text-sm text-gray-400">
              CO₂ evitado este mes
            </p>
          </div>

          {/* Métricas */}
          <div className="mt-5 grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/5 bg-[#0f1e17] p-4 transition duration-300 hover:-translate-y-1 hover:border-lime-400/20">
              <Recycle className="mb-3 text-lime-400" size={21} />

              <p className="text-sm text-gray-400">PET reciclado</p>

              <h4 className="mt-1 text-2xl font-bold text-white">
                <AnimatedCounter value={250} suffix="K" />
              </h4>
            </div>

            <div className="rounded-2xl border border-white/5 bg-[#0f1e17] p-4 transition duration-300 hover:-translate-y-1 hover:border-lime-400/20">
              <BarChart3 className="mb-3 text-lime-400" size={21} />

              <p className="text-sm text-gray-400">Meta mensual</p>

              <h4 className="mt-1 text-2xl font-bold text-white">
                <AnimatedCounter value={76} suffix="%" />
              </h4>
            </div>
          </div>

          {/* Gráfico */}
          <div className="mt-5 rounded-2xl border border-white/5 bg-[#0f1e17] p-5">
            <div className="mb-3 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-gray-300">
                  Reciclaje semanal
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Actividad registrada durante los últimos siete días
                </p>
              </div>

              <span className="shrink-0 rounded-full bg-lime-400/10 px-3 py-1 text-sm font-semibold text-lime-400">
                +18%
              </span>
            </div>

            <HeroChart />
          </div>

          {/* Actividad reciente */}
          <div className="mt-5 rounded-2xl border border-white/5 bg-[#0f1e17] p-5">
            <div className="mb-4 flex items-center gap-2 text-lime-400">
              <Activity size={18} />
              <span>Actividad reciente</span>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-gray-300">Campus Norte</p>
                  <p className="text-xs text-gray-500">Hace 4 minutos</p>
                </div>

                <span className="shrink-0 font-medium text-lime-400">
                  +320 PET
                </span>
              </div>

              <div className="h-px bg-white/5" />

              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-gray-300">Biblioteca</p>
                  <p className="text-xs text-gray-500">Hace 12 minutos</p>
                </div>

                <span className="shrink-0 font-medium text-lime-400">
                  +215 PET
                </span>
              </div>

              <div className="h-px bg-white/5" />

              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-gray-300">Ingeniería</p>
                  <p className="text-xs text-gray-500">Hace 21 minutos</p>
                </div>

                <span className="shrink-0 font-medium text-lime-400">
                  +142 PET
                </span>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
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
  className="relative mx-auto w-full max-w-2xl xl:max-w-none"
></motion.div>
"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Cloud,
  Cpu,
  FileCheck2,
  RadioTower,
} from "lucide-react";

import GlassCard from "@/components/common/GlassCard";

const technologies = [
  {
    number: "01",
    title: "Contenedor inteligente",
    description:
      "Los sensores detectan el depósito de botellas PET, registran el peso y controlan el nivel de llenado.",
    icon: Cpu,
  },
  {
    number: "02",
    title: "Conectividad IoT",
    description:
      "Cada contenedor transmite información operativa para supervisar su actividad y disponibilidad.",
    icon: RadioTower,
  },
  {
    number: "03",
    title: "Plataforma en la nube",
    description:
      "Los registros se almacenan de forma centralizada para mantener la trazabilidad de cada operación.",
    icon: Cloud,
  },
  {
    number: "04",
    title: "Analítica ambiental",
    description:
      "La plataforma convierte los datos en indicadores de reciclaje, participación y eficiencia logística.",
    icon: BarChart3,
  },
  {
    number: "05",
    title: "Reportes verificables",
    description:
      "Las instituciones acceden a métricas y reportes que respaldan sus compromisos ambientales y ESG.",
    icon: FileCheck2,
  },
];

export default function Technology() {
  return (
    <section
      id="tecnologia"
      className="relative overflow-hidden bg-[#07120d] px-6 py-24 sm:py-32"
    >
      {/* Iluminación */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-emerald-500/[0.08] blur-[150px]" />
        <div className="absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-lime-500/[0.06] blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-lime-400">
            Tecnología VerdaCore
          </span>

          <h2 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            De una botella reciclada a un dato verificable
          </h2>

          <p className="mt-6 text-lg leading-8 text-white/60">
            Una infraestructura conectada que permite registrar, analizar y
            demostrar el impacto ambiental de cada institución.
          </p>
        </motion.div>

        {/* Flujo tecnológico */}
        <div className="relative mt-16">
          {/* Línea central en escritorio */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-lime-400/10 via-lime-400/40 to-lime-400/10 lg:block" />

          <div className="space-y-6 lg:space-y-10">
            {technologies.map((technology, index) => {
              const Icon = technology.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={technology.number}
                  initial={{
                    opacity: 0,
                    x: isLeft ? -40 : 40,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.08,
                  }}
                  className="relative grid items-center gap-6 lg:grid-cols-[1fr_80px_1fr]"
                >
                  {/* Tarjeta izquierda */}
                  <div
                    className={
                      isLeft
                        ? "lg:col-start-1"
                        : "lg:col-start-3"
                    }
                  >
                    <GlassCard
                      hover
                      className="group relative overflow-hidden p-7 sm:p-8"
                    >
                      <div className="absolute right-5 top-3 text-7xl font-bold text-white/[0.025]">
                        {technology.number}
                      </div>

                      <div className="relative z-10">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-lime-400/20 bg-lime-400/10 text-lime-400">
                          <Icon size={25} />
                        </div>

                        <p className="mt-7 text-xs font-semibold uppercase tracking-[0.22em] text-lime-400/70">
                          Etapa {technology.number}
                        </p>

                        <h3 className="mt-3 text-2xl font-semibold text-white">
                          {technology.title}
                        </h3>

                        <p className="mt-4 leading-7 text-white/55">
                          {technology.description}
                        </p>
                      </div>

                      <div className="absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-lime-400/30 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                    </GlassCard>
                  </div>

                  {/* Punto central */}
                  <div className="absolute left-1/2 top-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-lime-400/30 bg-[#0b1912] shadow-[0_0_30px_rgba(163,230,53,0.16)] lg:flex">
                    <span className="h-3 w-3 rounded-full bg-lime-400 shadow-[0_0_14px_rgba(163,230,53,0.9)]" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Resumen */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mt-16"
        >
          <GlassCard className="grid gap-8 p-7 sm:p-9 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-lime-400">
                Una plataforma integral
              </span>

              <h3 className="mt-4 text-3xl font-semibold tracking-tight text-white">
                Tecnología aplicada a la eficiencia operativa
              </h3>

              <p className="mt-5 max-w-2xl leading-7 text-white/55">
                VerdaCore utiliza la tecnología como una herramienta para
                reducir costos, optimizar recolecciones y entregar información
                confiable a universidades y empresas.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <TechnologyMetric value="24/7" label="Supervisión" />
              <TechnologyMetric value="100%" label="Trazabilidad" />
              <TechnologyMetric value="IoT" label="Conectividad" />
              <TechnologyMetric value="ESG" label="Reportes" />
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}

function TechnologyMetric({ value, label }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0b1912] p-5 text-center">
      <p className="text-2xl font-semibold text-lime-400">{value}</p>
      <p className="mt-1 text-sm text-white/45">{label}</p>
    </div>
  );
}
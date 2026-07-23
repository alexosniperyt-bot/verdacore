"use client";

import { motion } from "framer-motion";
import {
  PackageOpen,
  Cpu,
  Cloud,
  BarChart3,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Deposita el PET",
    description:
      "El usuario introduce botellas PET en el contenedor inteligente de VerdaCore.",
    icon: PackageOpen,
  },
  {
    number: "02",
    title: "Detectamos el residuo",
    description:
      "Los sensores identifican, pesan y registran automáticamente el material depositado.",
    icon: Cpu,
  },
  {
    number: "03",
    title: "Procesamos los datos",
    description:
      "La información se envía de forma segura a la nube para ser organizada y analizada.",
    icon: Cloud,
  },
  {
    number: "04",
    title: "Medimos el impacto",
    description:
      "El dashboard transforma los datos en métricas ambientales claras y verificables.",
    icon: BarChart3,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="relative overflow-hidden bg-[#07120d] px-6 py-24 sm:py-32"
    >
      <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-lime-400/30 to-transparent" />

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-lime-400">
            Cómo funciona
          </span>

          <h2 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Del residuo a una decisión inteligente
          </h2>

          <p className="mt-6 text-lg leading-8 text-white/60">
            VerdaCore convierte cada botella reciclada en información útil
            para mejorar la gestión ambiental de instituciones, empresas y
            ciudades.
          </p>
        </motion.div>

        <div className="relative mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div className="absolute left-[12%] right-[12%] top-14 hidden h-px bg-gradient-to-r from-lime-400/10 via-lime-400/50 to-lime-400/10 xl:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className="group relative rounded-3xl border border-white/10 bg-white/[0.035] p-7 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-lime-400/30 hover:bg-white/[0.06]"
              >
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-lime-400/20 bg-lime-400/10 text-lime-400 shadow-[0_0_30px_rgba(163,230,53,0.08)]">
                  <Icon size={24} />
                </div>

                <span className="mt-8 block text-sm font-semibold tracking-[0.2em] text-lime-400/70">
                  PASO {step.number}
                </span>

                <h3 className="mt-3 text-xl font-semibold text-white">
                  {step.title}
                </h3>

                <p className="mt-4 leading-7 text-white/55">
                  {step.description}
                </p>

                {index < steps.length - 1 && (
                  <ArrowRight
                    size={20}
                    className="absolute -right-4 top-12 z-20 hidden text-lime-400/70 xl:block"
                  />
                )}

                <div className="absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-lime-400/20 to-transparent opacity-0 transition group-hover:opacity-100" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
"use client";

import { motion } from "framer-motion";
import {
  Leaf,
  Recycle,
  Building2,
  Cpu,
} from "lucide-react";

import GlassCard from "@/components/common/GlassCard";
import AnimatedCounter from "@/components/common/AnimatedCounter";

const impacts = [
  {
    icon: Recycle,
    value: 250,
    suffix: "K+",
    title: "Botellas PET",
    subtitle: "Recuperadas mediante nuestra red inteligente",
  },
  {
    icon: Leaf,
    value: 18.4,
    decimals: 1,
    suffix: " T",
    title: "CO₂ evitado",
    subtitle: "Impacto ambiental acumulado este mes",
  },
  {
    icon: Building2,
    value: 35,
    title: "Instituciones",
    subtitle: "Universidades y empresas conectadas",
  },
  {
    icon: Cpu,
    value: 98,
    suffix: "%",
    title: "Precisión IoT",
    subtitle: "Monitoreo y clasificación automática",
  },
];

export default function Impact() {
  return (
    <section
      id="impacto"
      className="relative bg-[#07120d] py-28"
    >
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="rounded-full border border-lime-400/30 bg-lime-400/10 px-4 py-2 text-sm text-lime-300">
            Nuestro impacto
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            Tecnología que genera resultados
            <span className="block text-lime-400">
              medibles.
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Cada botella reciclada representa menos residuos,
            menos emisiones y mejores decisiones gracias a los
            datos generados en tiempo real.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          {impacts.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
              >
                <GlassCard className="h-full rounded-3xl p-8 transition duration-300 hover:-translate-y-2 hover:border-lime-400/20">

                  <div className="mb-6 inline-flex rounded-2xl bg-lime-400/10 p-4">
                    <Icon
                      size={28}
                      className="text-lime-400"
                    />
                  </div>

                  <h3 className="text-4xl font-bold text-white">
                    <AnimatedCounter
                      value={item.value}
                      decimals={item.decimals || 0}
                      suffix={item.suffix || ""}
                    />
                  </h3>

                  <h4 className="mt-4 text-xl font-semibold text-white">
                    {item.title}
                  </h4>

                  <p className="mt-3 leading-7 text-gray-400">
                    {item.subtitle}
                  </p>

                </GlassCard>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
"use client";

import { Cpu, Cloud, BarChart3, Recycle } from "lucide-react";
import { motion } from "framer-motion";

const badges = [
  {
    icon: Cpu,
    label: "IoT",
  },
  {
    icon: Cloud,
    label: "Cloud",
  },
  {
    icon: BarChart3,
    label: "Analytics",
  },
  {
    icon: Recycle,
    label: "Circular Economy",
  },
];

export default function HeroBadges() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="mt-8 flex flex-wrap gap-3"
    >
      {badges.map((badge) => {
        const Icon = badge.icon;

        return (
          <div
            key={badge.label}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-gray-300 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-lime-400/40 hover:text-lime-300"
          >
            <Icon size={16} className="text-lime-400" />
            {badge.label}
          </div>
        );
      })}
    </motion.div>
  );
}
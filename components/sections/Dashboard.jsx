"use client";

import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  Building2,
  Container,
  Leaf,
  Recycle,
  TrendingUp,
} from "lucide-react";

import GlassCard from "@/components/common/GlassCard";

const chartData = [
  { day: "Lun", bottles: 120 },
  { day: "Mar", bottles: 190 },
  { day: "Mié", bottles: 165 },
  { day: "Jue", bottles: 260 },
  { day: "Vie", bottles: 310 },
  { day: "Sáb", bottles: 280 },
  { day: "Dom", bottles: 390 },
];

const metrics = [
  {
    title: "Botellas registradas",
    value: "250K",
    change: "+12.5%",
    icon: Recycle,
  },
  {
    title: "CO₂ evitado",
    value: "18.4 T",
    change: "+8.2%",
    icon: Leaf,
  },
  {
    title: "Instituciones",
    value: "35",
    change: "+4 este mes",
    icon: Building2,
  },
  {
    title: "Contenedores activos",
    value: "128",
    change: "96.9% online",
    icon: Container,
  },
];

const activity = [
  {
    title: "25 botellas registradas",
    place: "Campus principal",
    time: "Hace 2 min",
  },
  {
    title: "Contenedor recolectado",
    place: "Pabellón de Ingeniería",
    time: "Hace 8 min",
  },
  {
    title: "Meta semanal superada",
    place: "Universidad asociada",
    time: "Hace 24 min",
  },
];

export default function Dashboard() {
  return (
    <section
      id="dashboard"
      className="relative overflow-hidden bg-[#07120d] px-6 py-24 sm:py-32"
    >
      {/* Iluminación */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-lime-500/[0.07] blur-[150px]" />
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
            Plataforma central
          </span>

          <h2 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Datos ambientales para tomar mejores decisiones
          </h2>

          <p className="mt-6 text-lg leading-8 text-white/60">
            Visualiza el reciclaje de PET, supervisa los contenedores y genera
            métricas verificables desde un dashboard centralizado.
          </p>
        </motion.div>

        {/* Contenedor del dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
          className="mt-16"
        >
          <GlassCard className="overflow-hidden rounded-[36px] p-4 sm:p-6 lg:p-8">
            {/* Barra superior */}
            <div className="flex flex-col gap-5 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-400/10 text-lime-400">
                    <Recycle size={21} />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      VerdaCore Analytics
                    </h3>

                    <p className="text-sm text-white/45">
                      Resumen de impacto institucional
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/10 px-4 py-2 text-sm text-lime-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-lime-400" />
                Sistema operativo
              </div>
            </div>

            {/* KPIs */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {metrics.map((metric, index) => {
                const Icon = metric.icon;

                return (
                  <motion.div
                    key={metric.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                    }}
                    className="rounded-3xl border border-white/[0.08] bg-[#0b1912] p-5"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lime-400/10 text-lime-400">
                        <Icon size={20} />
                      </div>

                      <span className="flex items-center gap-1 text-xs font-medium text-lime-300">
                        <TrendingUp size={13} />
                        {metric.change}
                      </span>
                    </div>

                    <p className="mt-6 text-sm text-white/45">
                      {metric.title}
                    </p>

                    <p className="mt-2 text-3xl font-semibold tracking-tight text-white">
                      {metric.value}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Gráfico y estado */}
            <div className="mt-4 grid gap-4 xl:grid-cols-[1.7fr_0.8fr]">
              <div className="rounded-3xl border border-white/[0.08] bg-[#0b1912] p-5 sm:p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h4 className="font-semibold text-white">
                      Reciclaje semanal
                    </h4>

                    <p className="mt-1 text-sm text-white/45">
                      Botellas PET registradas durante los últimos 7 días
                    </p>
                  </div>

                  <span className="text-sm font-medium text-lime-400">
                    +18.6% esta semana
                  </span>
                </div>

                <div className="mt-8 h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={chartData}
                      margin={{
                        top: 10,
                        right: 8,
                        left: -25,
                        bottom: 0,
                      }}
                    >
                      <defs>
                        <linearGradient
                          id="dashboardGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#a3e635"
                            stopOpacity={0.35}
                          />
                          <stop
                            offset="95%"
                            stopColor="#a3e635"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>

                      <CartesianGrid
                        strokeDasharray="4 4"
                        stroke="rgba(255,255,255,0.07)"
                        vertical={false}
                      />

                      <XAxis
                        dataKey="day"
                        axisLine={false}
                        tickLine={false}
                        tick={{
                          fill: "rgba(255,255,255,0.45)",
                          fontSize: 12,
                        }}
                      />

                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{
                          fill: "rgba(255,255,255,0.35)",
                          fontSize: 12,
                        }}
                      />

                      <Tooltip
                        cursor={{
                          stroke: "rgba(163,230,53,0.35)",
                          strokeWidth: 1,
                        }}
                        contentStyle={{
                          background: "#0f1e17",
                          border: "1px solid rgba(255,255,255,0.1)",
                          borderRadius: "14px",
                          color: "#ffffff",
                        }}
                        labelStyle={{
                          color: "#a3e635",
                          marginBottom: "4px",
                        }}
                      />

                      <Area
                        type="monotone"
                        dataKey="bottles"
                        name="Botellas"
                        stroke="#a3e635"
                        strokeWidth={3}
                        fill="url(#dashboardGradient)"
                        activeDot={{
                          r: 5,
                          fill: "#a3e635",
                          stroke: "#07120d",
                          strokeWidth: 3,
                        }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Estado de contenedores */}
              <div className="rounded-3xl border border-white/[0.08] bg-[#0b1912] p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-400/10 text-lime-400">
                    <Activity size={20} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-white">
                      Estado de la red
                    </h4>

                    <p className="text-sm text-white/45">
                      Contenedores conectados
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-center">
                  <div className="relative flex h-44 w-44 items-center justify-center rounded-full border-[14px] border-white/[0.06]">
                    <div className="absolute inset-[-14px] rounded-full border-[14px] border-lime-400 border-l-transparent border-b-transparent rotate-45" />

                    <div className="text-center">
                      <p className="text-4xl font-semibold text-white">97%</p>
                      <p className="mt-1 text-sm text-white/45">Disponibilidad</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  <StatusRow
                    label="Operativos"
                    value="124"
                    dotClassName="bg-lime-400"
                  />

                  <StatusRow
                    label="Mantenimiento"
                    value="3"
                    dotClassName="bg-amber-400"
                  />

                  <StatusRow
                    label="Sin conexión"
                    value="1"
                    dotClassName="bg-red-400"
                  />
                </div>
              </div>
            </div>

            {/* Actividad reciente */}
            <div className="mt-4 rounded-3xl border border-white/[0.08] bg-[#0b1912] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-white">
                    Actividad reciente
                  </h4>

                  <p className="mt-1 text-sm text-white/45">
                    Registros recibidos desde la red VerdaCore
                  </p>
                </div>

                <span className="hidden text-sm text-lime-400 sm:block">
                  Actualización en vivo
                </span>
              </div>

              <div className="mt-6 grid gap-3 lg:grid-cols-3">
                {activity.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-lime-400 shadow-[0_0_12px_rgba(163,230,53,0.8)]" />

                      <div>
                        <p className="font-medium text-white">
                          {item.title}
                        </p>

                        <p className="mt-1 text-sm text-white/45">
                          {item.place}
                        </p>

                        <p className="mt-3 text-xs text-lime-400/70">
                          {item.time}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}

function StatusRow({ label, value, dotClassName }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <span className={`h-2.5 w-2.5 rounded-full ${dotClassName}`} />
        <span className="text-sm text-white/55">{label}</span>
      </div>

      <span className="font-medium text-white">{value}</span>
    </div>
  );
}
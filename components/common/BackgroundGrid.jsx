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
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.16) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.16) 1px, transparent 1px)
          `,
          backgroundSize: "56px 56px",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 68%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 68%, transparent 100%)",
        }}
      />

      {/* Glow superior izquierdo */}
      <div className="absolute -left-36 top-20 h-[340px] w-[340px] rounded-full bg-lime-400/[0.07] blur-[95px]" />

      {/* Glow superior derecho */}
      <div className="absolute -right-40 top-[14%] h-[380px] w-[380px] rounded-full bg-emerald-500/[0.06] blur-[105px]" />

      {/* Glow central */}
      <div className="absolute left-1/2 top-[46%] h-[260px] w-[520px] -translate-x-1/2 rounded-full bg-lime-300/[0.02] blur-[100px]" />

      {/* Glow inferior */}
      <div className="absolute -bottom-44 right-[8%] h-[420px] w-[420px] rounded-full bg-green-500/[0.055] blur-[110px]" />

      {/* Línea lateral izquierda */}
      <div className="absolute left-[4%] top-40 hidden h-[65vh] w-px bg-gradient-to-b from-transparent via-lime-400/10 to-transparent xl:block" />

      <div className="absolute left-[calc(4%-3px)] top-[42%] hidden h-[7px] w-[7px] rounded-full bg-lime-400/40 shadow-[0_0_14px_rgba(163,230,53,0.35)] xl:block" />

      {/* Línea lateral derecha */}
      <div className="absolute right-[4%] top-[35%] hidden h-[55vh] w-px bg-gradient-to-b from-transparent via-emerald-400/10 to-transparent xl:block" />

      <div className="absolute right-[calc(4%-3px)] top-[62%] hidden h-[7px] w-[7px] rounded-full bg-emerald-400/30 shadow-[0_0_14px_rgba(52,211,153,0.3)] xl:block" />

      {/* Partículas estáticas */}
      <span className="absolute left-[9%] top-[28%] hidden h-1.5 w-1.5 rounded-full bg-lime-300/40 xl:block" />

      <span className="absolute right-[10%] top-[48%] hidden h-1 w-1 rounded-full bg-emerald-300/35 xl:block" />

      <span className="absolute bottom-[18%] left-[13%] hidden h-1 w-1 rounded-full bg-lime-200/30 xl:block" />

      {/* Viñeta */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_38%,rgba(0,0,0,0.2)_100%)]" />
    </div>
  );
}
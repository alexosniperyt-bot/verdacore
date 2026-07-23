export default function GlassCard({
  children,
  className = "",
  hover = false,
}) {
  return (
    <div
      className={`
        rounded-3xl
        border border-white/10
        bg-white/[0.04]
        backdrop-blur-none md:backdrop-blur-md
        shadow-[0_0_60px_rgba(163,230,53,0.05)]
        ${hover ? "transition duration-300 hover:-translate-y-1 hover:border-lime-400/30 hover:bg-white/[0.06]" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
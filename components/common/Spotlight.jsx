export default function Spotlight() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Luz principal */}
      <div className="absolute left-[8%] top-[14%] h-[340px] w-[340px] rounded-full bg-lime-400/[0.06] blur-[100px]" />

      {/* Luz detrás del dashboard */}
      <div className="absolute right-[4%] top-[12%] h-[420px] w-[420px] rounded-full bg-emerald-500/[0.055] blur-[110px]" />

      {/* Luz inferior */}
      <div className="absolute bottom-[-180px] left-[35%] h-[320px] w-[480px] rounded-full bg-lime-300/[0.025] blur-[105px]" />
    </div>
  );
}
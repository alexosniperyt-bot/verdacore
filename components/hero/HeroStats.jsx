import AnimatedCounter from "@/components/common/AnimatedCounter";

export default function HeroStats() {
  return (
    <div className="mt-16 grid grid-cols-3 gap-5">
      <div>
        <h3 className="text-3xl font-bold text-lime-400">
          <AnimatedCounter value={250} prefix="+" suffix="K" />
        </h3>

        <p className="text-sm text-gray-400">
          Botellas recicladas
        </p>
      </div>

      <div>
        <h3 className="text-3xl font-bold text-lime-400">
          <AnimatedCounter value={98} suffix="%" />
        </h3>

        <p className="text-sm text-gray-400">
          Precisión IoT
        </p>
      </div>

      <div>
        <h3 className="text-3xl font-bold text-lime-400">
          <AnimatedCounter value={35} />
        </h3>

        <p className="text-sm text-gray-400">
          Instituciones
        </p>
      </div>
    </div>
  );
}
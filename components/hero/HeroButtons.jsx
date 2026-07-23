import { ArrowRight } from "lucide-react";

export default function HeroButtons() {
  return (
    <div className="mt-10 flex flex-wrap gap-4">
      <a
        href="#contacto"
        className="flex items-center gap-2 rounded-full bg-lime-400 px-8 py-4 font-semibold text-[#07120d] shadow-[0_0_30px_rgba(163,230,53,0.18)] transition duration-300 hover:-translate-y-1 hover:bg-lime-300"
      >
        Solicitar demo
        <ArrowRight size={18} />
      </a>

      <a
        href="#como-funciona"
        className="rounded-full border border-white/10 px-8 py-4 font-medium text-white transition duration-300 hover:-translate-y-1 hover:border-lime-400/40 hover:bg-white/[0.04]"
      >
        Conocer más
      </a>
    </div>
  );
}
"use client";

import Image from "next/image";
import { Leaf, Mail, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#07120d]">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Logo */}
          <div>
            <Image
              src="/logo/logo-horizontal.png"
              alt="VerdaCore"
              width={220}
              height={60}
              className="h-auto w-[190px]"
            />

            <p className="mt-6 leading-7 text-gray-400">
              Plataforma tecnológica para monitorear, optimizar y medir el
              impacto del reciclaje PET mediante IoT, analítica y economía
              circular.
            </p>
          </div>

          {/* Producto */}
          <div>
            <h3 className="font-semibold text-white">Producto</h3>

            <ul className="mt-6 space-y-4 text-gray-400">
              <li>
                <a
                  href="#dashboard"
                  className="transition hover:text-lime-400"
                >
                  Dashboard
                </a>
              </li>

              <li>
                <a
                  href="#tecnologia"
                  className="transition hover:text-lime-400"
                >
                  Analytics
                </a>
              </li>

              <li>
                <a
                  href="#tecnologia"
                  className="transition hover:text-lime-400"
                >
                  IoT
                </a>
              </li>

              <li>
                <a
                  href="#impacto"
                  className="transition hover:text-lime-400"
                >
                  Reportes ESG
                </a>
              </li>
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h3 className="font-semibold text-white">Empresa</h3>

            <ul className="mt-6 space-y-4 text-gray-400">
              <li>
                <a
                  href="#inicio"
                  className="transition hover:text-lime-400"
                >
                  Nosotros
                </a>
              </li>

              <li>
                <a
                  href="#impacto"
                  className="transition hover:text-lime-400"
                >
                  Impacto
                </a>
              </li>

              <li>
                <a
                  href="#contacto"
                  className="transition hover:text-lime-400"
                >
                  Contacto
                </a>
              </li>

              <li>
                <span className="cursor-default text-gray-600">Blog</span>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-semibold text-white">Contáctanos</h3>

            <div className="mt-6 space-y-5">
              <a
                href="mailto:contacto@verdacore.com"
                className="flex items-center gap-3 text-gray-400 transition hover:text-lime-400"
              >
                <Mail size={18} />
                contacto@verdacore.com
              </a>

              <div className="flex gap-3">
                <a
                  href="#"
                  aria-label="LinkedIn de VerdaCore"
                  className="rounded-2xl border border-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:border-lime-400 hover:bg-white/5 hover:text-lime-400"
                >
                  LinkedIn
                </a>

                <a
                  href="#contacto"
                  aria-label="Ir a contacto"
                  className="flex items-center gap-2 rounded-2xl border border-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:border-lime-400 hover:bg-white/5 hover:text-lime-400"
                >
                  Contacto
                  <ExternalLink size={16} />
                </a>
              </div>

              <div className="rounded-2xl border border-lime-400/10 bg-lime-400/5 p-5">
                <div className="flex items-center gap-2">
                  <Leaf size={18} className="text-lime-400" />

                  <span className="font-medium text-lime-400">
                    Impacto proyectado
                  </span>
                </div>

                <h2 className="mt-3 text-4xl font-bold text-white">+1M</h2>

                <p className="mt-2 text-gray-400">
                  Botellas PET recicladas proyectadas para finales de este año.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-sm text-gray-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} VerdaCore. Todos los derechos
            reservados.
          </p>

          <p>Diseñado para impulsar la economía circular.</p>
        </div>
      </div>
    </footer>
  );
}
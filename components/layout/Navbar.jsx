"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";

const navigation = [
  {
    name: "Inicio",
    href: "#inicio",
  },
  {
    name: "Cómo funciona",
    href: "#como-funciona",
  },
  {
    name: "Tecnología",
    href: "#tecnologia",
  },
  {
    name: "Impacto",
    href: "#impacto",
  },
  {
    name: "Contacto",
    href: "#contacto",
  },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = navigation
        .map((item) => item.href.replace("#", ""))
        .map((id) => document.getElementById(id))
        .filter(Boolean);

      const scrollPosition = window.scrollY + 160;

      let currentSection = "inicio";

      sections.forEach((section) => {
        if (section.offsetTop <= scrollPosition) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled ? "py-3" : "py-4"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <nav
            className={`flex items-center justify-between rounded-2xl px-4 transition-all duration-300 sm:px-5 ${
              isScrolled
                ? "border border-white/10 bg-[#07120d]/80 py-3 shadow-[0_16px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl"
                : "border border-transparent bg-transparent py-2"
            }`}
          >
            {/* Logo */}
            <a
              href="#inicio"
              onClick={closeMenu}
              aria-label="Ir al inicio de VerdaCore"
              className="relative z-50 flex shrink-0 items-center"
            >
              <Image
                src="/logo/logo-horizontal-final.png"
                alt="VerdaCore"
                width={260}
                height={82}
                priority
                className="h-auto w-[175px] object-contain sm:w-[195px] lg:w-[215px]"
              />
            </a>

            {/* Navegación de escritorio */}
            <div className="hidden items-center gap-1 lg:flex">
              {navigation.map((item) => {
                const sectionId = item.href.replace("#", "");
                const isActive = activeSection === sectionId;

                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                      isActive
                        ? "text-lime-300"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-navbar-link"
                        className="absolute inset-0 rounded-full border border-lime-400/20 bg-lime-400/10"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                      />
                    )}

                    <span className="relative z-10">{item.name}</span>
                  </a>
                );
              })}
            </div>

            {/* Botón de escritorio */}
            <div className="hidden lg:block">
              <a
                href="#contacto"
                className="group inline-flex items-center gap-2 rounded-full bg-lime-400 px-5 py-3 text-sm font-semibold text-[#07120d] shadow-[0_0_30px_rgba(163,230,53,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-lime-300 hover:shadow-[0_0_35px_rgba(163,230,53,0.3)]"
              >
                Solicitar demo

                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>

            {/* Botón móvil */}
            <button
              type="button"
              aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((current) => !current)}
              className="relative z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white backdrop-blur-lg transition hover:border-lime-400/30 hover:bg-white/[0.08] lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isMenuOpen ? (
                  <motion.span
                    key="close"
                    initial={{
                      opacity: 0,
                      rotate: -90,
                      scale: 0.8,
                    }}
                    animate={{
                      opacity: 1,
                      rotate: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      rotate: 90,
                      scale: 0.8,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                  >
                    <X size={22} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{
                      opacity: 0,
                      rotate: 90,
                      scale: 0.8,
                    }}
                    animate={{
                      opacity: 1,
                      rotate: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      rotate: -90,
                      scale: 0.8,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                  >
                    <Menu size={22} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </nav>
        </div>
      </header>

      {/* Menú móvil */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 0.25,
            }}
            className="fixed inset-0 z-40 bg-[#07120d]/95 px-4 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -left-20 top-24 h-64 w-64 rounded-full bg-lime-400/10 blur-[110px]" />

              <div className="absolute -bottom-20 right-0 h-72 w-72 rounded-full bg-emerald-500/10 blur-[120px]" />
            </div>

            <motion.div
              initial={{
                opacity: 0,
                y: 24,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: 24,
              }}
              transition={{
                duration: 0.3,
              }}
              className="relative mx-auto max-w-md"
            >
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-3 shadow-[0_20px_70px_rgba(0,0,0,0.4)] backdrop-blur-xl">
                <div className="space-y-1">
                  {navigation.map((item, index) => {
                    const sectionId = item.href.replace("#", "");
                    const isActive = activeSection === sectionId;

                    return (
                      <motion.a
                        key={item.name}
                        href={item.href}
                        onClick={closeMenu}
                        initial={{
                          opacity: 0,
                          x: -18,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          delay: index * 0.05,
                          duration: 0.25,
                        }}
                        className={`flex items-center justify-between rounded-2xl px-5 py-4 text-base font-medium transition ${
                          isActive
                            ? "border border-lime-400/20 bg-lime-400/10 text-lime-300"
                            : "border border-transparent text-white/75 hover:bg-white/[0.05] hover:text-white"
                        }`}
                      >
                        {item.name}

                        <span
                          className={`h-2 w-2 rounded-full transition ${
                            isActive
                              ? "bg-lime-400 shadow-[0_0_14px_rgba(163,230,53,0.8)]"
                              : "bg-white/15"
                          }`}
                        />
                      </motion.a>
                    );
                  })}
                </div>

                <div className="mt-3 border-t border-white/10 pt-3">
                  <a
                    href="#contacto"
                    onClick={closeMenu}
                    className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-lime-400 px-5 py-4 font-semibold text-[#07120d] transition hover:bg-lime-300"
                  >
                    Solicitar demo

                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </a>
                </div>
              </div>

              <p className="mt-6 text-center text-sm text-white/35">
                Tecnología, sostenibilidad y economía circular.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone } from "lucide-react";

import GlassCard from "@/components/common/GlassCard";

const initialForm = {
  name: "",
  email: "",
  organization: "",
  message: "",
};

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((current) => ({
        ...current,
        [name]: "",
      }));
    }

    if (status) {
      setStatus("");
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Ingresa tu nombre.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Ingresa tu correo.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Ingresa un correo válido.";
    }

    if (!formData.organization.trim()) {
      newErrors.organization = "Ingresa el nombre de tu organización.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Cuéntanos brevemente qué necesitas.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "El mensaje debe tener al menos 10 caracteres.";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      return;
    }

    const subject = encodeURIComponent(
      `Solicitud de demostración - ${formData.organization}`
    );

    const body = encodeURIComponent(
      `Nombre: ${formData.name}
Correo: ${formData.email}
Organización: ${formData.organization}

Mensaje:
${formData.message}`
    );

    setStatus("success");

    window.location.href = `mailto:contacto@verdacore.com?subject=${subject}&body=${body}`;
  };

  const scrollToForm = () => {
    document.getElementById("formulario-contacto")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-transparent py-24 sm:py-28"
    >
      {/* Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime-400/[0.08] blur-[170px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: 0.7,
          }}
        >
          <GlassCard className="overflow-hidden rounded-[32px] p-6 sm:p-10 md:rounded-[40px] md:p-14 lg:p-16">
            <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Texto */}
              <div className="lg:sticky lg:top-32">
                <span className="inline-flex rounded-full border border-lime-400/30 bg-lime-400/10 px-4 py-2 text-sm text-lime-300">
                  Comienza hoy
                </span>

                <h2 className="mt-8 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                  ¿Listo para impulsar
                  <span className="block text-lime-400">
                    el reciclaje inteligente?
                  </span>
                </h2>

                <p className="mt-6 max-w-lg text-base leading-8 text-gray-400 sm:text-lg">
                  Agenda una demostración y descubre cómo VerdaCore puede
                  ayudarte a medir, optimizar y visualizar el impacto ambiental
                  de tus programas de reciclaje.
                </p>

                <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                  <button
                    type="button"
                    onClick={scrollToForm}
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-lime-400 px-7 py-4 font-semibold text-[#07120d] shadow-[0_0_35px_rgba(163,230,53,0.22)] transition-all duration-300 hover:-translate-y-1 hover:bg-lime-300"
                  >
                    Solicitar demo

                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>

                  <a
                    href="mailto:contacto@verdacore.com"
                    className="inline-flex items-center justify-center rounded-full border border-white/10 px-7 py-4 font-medium text-white transition-all duration-300 hover:border-lime-400/50 hover:bg-white/5"
                  >
                    Contactar
                  </a>
                </div>

                <div className="mt-10 space-y-4">
                  <a
                    href="mailto:contacto@verdacore.com"
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-lime-400/30 hover:bg-white/[0.05]"
                  >
                    <div className="rounded-xl bg-lime-400/10 p-3">
                      <Mail size={20} className="text-lime-400" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm text-gray-500">Correo</p>
                      <p className="truncate font-semibold text-white">
                        contacto@verdacore.com
                      </p>
                    </div>
                  </a>

                  <a
                    href="tel:+51999999999"
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-lime-400/30 hover:bg-white/[0.05]"
                  >
                    <div className="rounded-xl bg-lime-400/10 p-3">
                      <Phone size={20} className="text-lime-400" />
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">Teléfono</p>
                      <p className="font-semibold text-white">
                        +51 999 999 999
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Formulario */}
              <div id="formulario-contacto">
                <GlassCard className="rounded-3xl p-5 sm:p-7">
                  <div className="mb-7">
                    <p className="text-sm font-medium text-lime-400">
                      Solicitud de demostración
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-white">
                      Cuéntanos sobre tu organización
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-400">
                      Completa tus datos y prepararemos una demostración
                      adaptada a tus necesidades.
                    </p>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-medium text-gray-300"
                      >
                        Nombre completo
                      </label>

                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Tu nombre"
                        autoComplete="name"
                        className={`w-full rounded-2xl border bg-[#07120d]/60 px-4 py-3.5 text-white outline-none transition placeholder:text-white/25 ${
                          errors.name
                            ? "border-red-400/60 focus:border-red-400"
                            : "border-white/10 focus:border-lime-400/60"
                        }`}
                      />

                      {errors.name && (
                        <p className="mt-2 text-sm text-red-300">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium text-gray-300"
                      >
                        Correo electrónico
                      </label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="nombre@empresa.com"
                        autoComplete="email"
                        className={`w-full rounded-2xl border bg-[#07120d]/60 px-4 py-3.5 text-white outline-none transition placeholder:text-white/25 ${
                          errors.email
                            ? "border-red-400/60 focus:border-red-400"
                            : "border-white/10 focus:border-lime-400/60"
                        }`}
                      />

                      {errors.email && (
                        <p className="mt-2 text-sm text-red-300">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="organization"
                        className="mb-2 block text-sm font-medium text-gray-300"
                      >
                        Organización
                      </label>

                      <input
                        id="organization"
                        name="organization"
                        type="text"
                        value={formData.organization}
                        onChange={handleChange}
                        placeholder="Universidad, empresa o institución"
                        autoComplete="organization"
                        className={`w-full rounded-2xl border bg-[#07120d]/60 px-4 py-3.5 text-white outline-none transition placeholder:text-white/25 ${
                          errors.organization
                            ? "border-red-400/60 focus:border-red-400"
                            : "border-white/10 focus:border-lime-400/60"
                        }`}
                      />

                      {errors.organization && (
                        <p className="mt-2 text-sm text-red-300">
                          {errors.organization}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-sm font-medium text-gray-300"
                      >
                        ¿Qué necesitas?
                      </label>

                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Cuéntanos sobre tu programa de reciclaje..."
                        rows={5}
                        className={`w-full resize-none rounded-2xl border bg-[#07120d]/60 px-4 py-3.5 text-white outline-none transition placeholder:text-white/25 ${
                          errors.message
                            ? "border-red-400/60 focus:border-red-400"
                            : "border-white/10 focus:border-lime-400/60"
                        }`}
                      />

                      <div className="mt-2 flex items-center justify-between gap-4">
                        {errors.message ? (
                          <p className="text-sm text-red-300">
                            {errors.message}
                          </p>
                        ) : (
                          <span />
                        )}

                        <span className="text-xs text-gray-500">
                          {formData.message.length} caracteres
                        </span>
                      </div>
                    </div>

                    {status === "error" && (
                      <p
                        role="alert"
                        className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-200"
                      >
                        Revisa los campos indicados antes de continuar.
                      </p>
                    )}

                    {status === "success" && (
                      <p
                        role="status"
                        className="rounded-xl border border-lime-400/20 bg-lime-400/10 px-4 py-3 text-sm text-lime-200"
                      >
                        Tus datos están listos. Se abrirá tu aplicación de
                        correo para completar el envío.
                      </p>
                    )}

                    <button
                      type="submit"
                      className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-lime-400 px-6 py-4 font-semibold text-[#07120d] shadow-[0_0_30px_rgba(163,230,53,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-lime-300"
                    >
                      Solicitar demostración

                      <ArrowRight
                        size={18}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </button>

                    <p className="text-center text-xs leading-5 text-gray-500">
                      Al enviar el formulario se abrirá tu aplicación de correo
                      con la información completada.
                    </p>
                  </form>
                </GlassCard>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
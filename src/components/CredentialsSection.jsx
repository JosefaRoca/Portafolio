import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GraduationCap, Award, Trophy } from "lucide-react";

const tabs = [
  { id: "estudios", label: "Estudios" },
  { id: "certificaciones", label: "Certificaciones" },
  { id: "logros", label: "Logros y reconocimientos" },
];

const studiesData = [
  {
    period: "2023 — Presente",
    degree: "Ingeniería Desarrollo de Software",
    institution: "Duoc UC",
    detail: "Enfoque en desarrollo web full stack, bases de datos y arquitectura de software.",
  },
  {
    period: "2013 - 2024",
    degree: "Enseñanza Media Científico-Humanista",
    institution: "Colegio Domingo Matte Mesías",
  },
];

const certificationsData = [
  {
    title: "Certificación Profesional Scrum Product Owner",
    year: "2026",
  },
];

const achievementsData = [
  {
    metric: "Proyecto Institucional",
    title: "Veterinaria San Marcos",
    description: "Desarrollo de una solución pensada para un negocio real, estructurando información y servicios de forma clara para sus clientes",
  },
  {
    metric: "Proyecto Personal",
    title: "Mi lista de deseos",
    description: "Proyecto personal llevado de una idea propia a una aplicación funcional, priorizando la experiencia de uso",
  },
  {
    metric: "React + Vite",
    title: "Interfaces Modernas",
    description: "Construcción de sitios responsivos con animaciones fluidas, componentes reutilizables y control de versiones en GitHub",
  },
];

export default function CredentialsSection() {
  const [activeTab, setActiveTab] = useState(null);

  return (
    <section id="credenciales" className="mx-auto max-w-6xl px-6 pb-24">
      <nav
        aria-label="Estudios, certificaciones y logros"
        className="mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full border border-[var(--mint)]/45 bg-white/85 px-3 py-2 shadow-[0_12px_32px_-12px_rgba(127,178,173,0.45)] backdrop-blur-md sm:gap-2 sm:px-4"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() =>
              setActiveTab((current) => (current === tab.id ? null : tab.id))
            }
            aria-pressed={activeTab === tab.id}
            aria-controls="credenciales-panel"
            className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors sm:px-5 sm:text-sm ${
              activeTab === tab.id
                ? "bg-gradient-to-r from-[var(--mint)]/45 to-[var(--pink)]/45 text-[var(--ink)]"
                : "text-[var(--ink)]/70 hover:bg-gradient-to-r hover:from-[var(--mint)]/45 hover:to-[var(--pink)]/45 hover:text-[var(--ink)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <div
        id="credenciales-panel"
        aria-live="polite"
        className="mt-10 rounded-[40px] bg-gradient-to-b from-[var(--pink-soft)]/50 to-[var(--mint-soft)]/50 px-6 py-16"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab ?? "sin-seleccion"}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {activeTab === null && (
              <div className="rounded-[28px] border border-dashed border-[var(--mint)]/55 bg-white/60 p-10 text-center">
                <p className="text-sm font-medium text-[var(--ink)]/60">
                  Elige una opción para ver más detalles
                </p>
              </div>
            )}

            {activeTab === "estudios" && (
              <section
                id="estudios"
                className="mx-auto max-w-3xl rounded-[28px] border border-[var(--mint)]/40 bg-[var(--mint-soft)]/70 p-7 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-2xl bg-[var(--mint)] text-[var(--ink)] flex items-center justify-center">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black tracking-tight text-[var(--ink)]">
                      Estudios
                    </h2>
                  </div>
                </div>

                <div className="relative ml-3 space-y-8 border-l-2 border-[var(--mint-deep)] pl-6">
                  {studiesData.map((item, idx) => (
                    <div key={idx} className="relative">
                      <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-[var(--mint-deep)] ring-4 ring-[var(--mint-soft)]" />
                      <span className="text-xs font-mono text-[var(--coffee)]">
                        {item.period}
                      </span>
                      <h3 className="text-base font-bold text-[var(--ink)] mt-0.5">
                        {item.degree}
                      </h3>
                      <p className="text-sm font-medium text-[var(--ink)]/75">
                        {item.institution}
                      </p>
                      {item.detail && (
                        <p className="text-xs text-[var(--ink)]/55 mt-1.5 leading-relaxed">
                          {item.detail}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {activeTab === "certificaciones" && (
              <section
                id="certificaciones"
                className="mx-auto max-w-3xl flex flex-col justify-between rounded-[28px] border border-[var(--pink)]/40 bg-[var(--pink-soft)]/70 p-7 shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-2xl bg-[var(--pink)] text-[var(--ink)] flex items-center justify-center">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black tracking-tight text-[var(--ink)]">
                        Certificaciones
                      </h2>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {certificationsData.map((cert, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--pink)]/50 bg-white/80 p-4"
                      >
                        <div>
                          <h3 className="font-bold text-sm sm:text-base text-[var(--ink)]">
                            {cert.title}
                          </h3>
                          <p className="text-xs text-[var(--coffee)] mt-0.5">
                            {cert.year}
                          </p>
                        </div>
                        <span className="text-[11px] font-mono uppercase tracking-widest text-[var(--coffee)] shrink-0">
                          Certificación
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {activeTab === "logros" && (
              <section
                id="logros"
                className="rounded-[32px] border border-[var(--pink)]/50 bg-gradient-to-br from-[var(--pink)]/70 via-white/70 to-[var(--mint)]/70 p-8 text-[var(--ink)] shadow-[0_25px_60px_rgba(177,212,208,0.35)] sm:p-10"
              >
                <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[var(--coffee)] text-[var(--paper)] flex items-center justify-center">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-[var(--coffee)]">
                        04 / Hitos
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--ink)]">
                        Logros y reconocimientos
                      </h2>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {achievementsData.map((ach, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-[var(--mint)]/35 bg-white/80 p-6 transition-colors hover:bg-[var(--mint-soft)]"
                    >
                      <span className="inline-block bg-gradient-to-r from-[var(--mint-deep)] to-[var(--pink-deep)] bg-clip-text font-black text-3xl tracking-tighter text-transparent sm:text-4xl">
                        {ach.metric}
                      </span>
                      <h3 className="text-base font-bold text-[var(--ink)] mt-3">
                        {ach.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--ink)]/60 mt-1.5 leading-relaxed">
                        {ach.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

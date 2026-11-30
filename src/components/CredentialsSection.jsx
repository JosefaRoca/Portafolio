import { motion } from "framer-motion";
import { GraduationCap, Award, Trophy } from "lucide-react";

const studiesData = [
  {
    period: "2025 — Presente",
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
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:space-y-24 sm:px-6 sm:py-16">
      {/* BLOQUE: ESTUDIOS + CERTIFICACIONES CON EFECTO CARD */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* ESTUDIOS (5 columnas) */}
        <motion.section
          id="estudios"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="card lg:col-span-5 scroll-mt-28"
        >
          <div className="first-content">
            <div className="w-14 h-14 rounded-2xl bg-[var(--accent)] text-[var(--ink)] flex items-center justify-center mb-4">
              <GraduationCap className="w-7 h-7" />
            </div>
            <h2 className="text-3xl font-black tracking-tight text-[var(--ink)]">
              Estudios
            </h2>
          </div>

          <div className="second-content">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-[var(--accent)] text-[var(--ink)] flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h2 className="min-w-0 break-words text-xl font-black tracking-tight text-[var(--ink)] sm:text-2xl">
                Estudios
              </h2>
            </div>

            <div className="relative ml-2 space-y-6 border-l-2 border-[var(--accent)] pl-5">
              {studiesData.map((item, idx) => (
                <div key={idx} className="relative">
                  <span className="absolute -left-[26px] top-1.5 h-3 w-3 rounded-full bg-[var(--ink)] ring-4 ring-[var(--surface)]" />
                  <span className="text-xs font-mono text-[var(--ink)]">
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
          </div>
        </motion.section>

        {/* CERTIFICACIONES (7 columnas) */}
        <motion.section
          id="certificaciones"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.1 }}
          className="card lg:col-span-7 scroll-mt-28"
        >
          <div className="first-content">
            <div className="w-14 h-14 rounded-2xl bg-[var(--accent)] text-[var(--ink)] flex items-center justify-center mb-4">
              <Award className="w-7 h-7" />
            </div>
            <h2 className="text-3xl font-black tracking-tight text-[var(--ink)]">
              Certificaciones
            </h2>
          </div>

          <div className="second-content">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-[var(--accent)] text-[var(--ink)] flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <h2 className="min-w-0 break-words text-xl font-black tracking-tight text-[var(--ink)] sm:text-2xl">
                Certificaciones
              </h2>
            </div>

            <div className="space-y-3">
              {certificationsData.map((cert, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-start gap-3 rounded-2xl border border-[var(--accent)]/40 bg-[var(--surface)] p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <h3 className="break-words text-sm font-bold text-[var(--ink)] sm:text-base">
                      {cert.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--ink)]">
                      {cert.year}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink)] sm:shrink-0 sm:tracking-widest">
                    Certificación
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      </div>

      {/* LOGROS (sin cambios) */}
      <motion.section
        id="logros"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="rounded-[24px] border border-[var(--accent)]/40 bg-gradient-to-br from-[var(--surface)] to-[var(--accent)]/30 p-5 text-[var(--ink)] shadow-[0_25px_60px_rgba(82,53,45,0.12)] sm:rounded-[32px] sm:p-10"
      >
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[var(--ink)] text-[var(--surface)] flex items-center justify-center">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[var(--ink)]">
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
              className="bg-[var(--surface)]/70 border border-[var(--ink)]/10 rounded-2xl p-6 hover:bg-[var(--surface)] transition-colors"
            >
              <span className="inline-block max-w-full break-words text-2xl font-black tracking-tighter text-[var(--ink)] sm:text-4xl">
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
      </motion.section>
    </div>
  );
}

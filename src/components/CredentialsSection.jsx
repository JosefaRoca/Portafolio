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
    <div className="max-w-6xl mx-auto px-6 py-16 space-y-24">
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
            <div className="w-14 h-14 rounded-2xl bg-[var(--mint)] text-[var(--ink)] flex items-center justify-center mb-4">
              <GraduationCap className="w-7 h-7" />
            </div>
            <h2 className="text-3xl font-black tracking-tight text-[var(--ink)]">
              Estudios
            </h2>
          </div>

          <div className="second-content">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-[var(--mint)] text-[var(--ink)] flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-black tracking-tight text-[var(--ink)]">
                Estudios
              </h2>
            </div>

            <div className="relative border-l-2 border-[var(--mint)] ml-3 pl-6 space-y-6">
              {studiesData.map((item, idx) => (
                <div key={idx} className="relative">
                  <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-[var(--coffee)] ring-4 ring-[var(--paper)]" />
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
            <div className="w-14 h-14 rounded-2xl bg-[var(--pink)] text-[var(--ink)] flex items-center justify-center mb-4">
              <Award className="w-7 h-7" />
            </div>
            <h2 className="text-3xl font-black tracking-tight text-[var(--ink)]">
              Certificaciones
            </h2>
          </div>

          <div className="second-content">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-[var(--pink)] text-[var(--ink)] flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-black tracking-tight text-[var(--ink)]">
                Certificaciones
              </h2>
            </div>

            <div className="space-y-3">
              {certificationsData.map((cert, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[var(--pink-soft)] border border-[var(--pink)]/40"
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
        </motion.section>
      </div>

      {/* LOGROS (sin cambios) */}
      <motion.section
        id="logros"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="bg-gradient-to-br from-[var(--pink-soft)] to-[var(--mint-soft)] text-[var(--ink)] rounded-[32px] p-8 sm:p-10 shadow-[0_25px_60px_rgba(111,78,55,0.12)] border border-[var(--pink)]/40"
      >
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[var(--coffee)] text-[var(--paper)] flex items-center justify-center">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[var(--coffee)]">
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
              className="bg-[rgba(250,250,250,0.7)] border border-[var(--coffee)]/10 rounded-2xl p-6 hover:bg-[var(--paper)] transition-colors"
            >
              <span className="inline-block font-black text-3xl sm:text-4xl tracking-tighter bg-gradient-to-r from-[var(--coffee)] to-[var(--mint-deep)] bg-clip-text text-transparent">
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
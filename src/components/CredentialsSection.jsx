import { motion } from "framer-motion";
import { GraduationCap, Award, Trophy } from "lucide-react";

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
  return (
    <div className="mx-auto max-w-6xl space-y-24 rounded-[40px] bg-gradient-to-b from-[var(--pink-soft)]/50 to-[var(--mint-soft)]/50 px-6 py-16">
      {/* BLOQUE: ESTUDIOS + CERTIFICACIONES */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* ESTUDIOS (5 columnas) */}
        <motion.section
          id="estudios"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-[28px] border border-[var(--mint)]/40 bg-[var(--mint-soft)]/70 p-7 shadow-sm lg:col-span-5"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-[var(--mint)] text-[var(--ink)] flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[var(--coffee)]">
              </span>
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
                <p className="text-xs text-[var(--ink)]/55 mt-1.5 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* CERTIFICACIONES (7 columnas) */}
        <motion.section
          id="certificaciones"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col justify-between rounded-[28px] border border-[var(--pink)]/40 bg-[var(--pink-soft)]/70 p-7 shadow-sm lg:col-span-7"
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-[var(--pink)] text-[var(--ink)] flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[var(--coffee)]">

                </span>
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
        </motion.section>
      </div>

      {/* LOGROS */}
      <motion.section
        id="logros"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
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
      </motion.section>
    </div>
  );
}
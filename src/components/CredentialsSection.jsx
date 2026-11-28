import { motion } from "framer-motion";
import { GraduationCap, Award, Trophy, ExternalLink } from "lucide-react";

const studiesData = [
  {
    period: "2023 — Presente",
    degree: "Ingeniería / Técnico en Desarrollo de Software",
    institution: "Tu Institución o Universidad",
    detail: "Enfoque en desarrollo web full stack, bases de datos y arquitectura de software.",
  },
  {
    period: "2021 — 2022",
    degree: "Formación Complementaria / Especialidad",
    institution: "Instituto / Liceo Técnico",
    detail: "Fundamentos de programación, lógica computacional y diseño de interfaces.",
  },
];

const certificationsData = [
  {
    title: "Desarrollo Frontend con React",
    issuer: "Plataforma / Academia (ej. Meta / Platzi / freeCodeCamp)",
    year: "2025",
    credentialUrl: "#",
  },
  {
    title: "JavaScript Moderno & Algoritmos",
    issuer: "Plataforma / Academia",
    year: "2024",
    credentialUrl: "#",
  },
  {
    title: "Diseño UI/UX & Sistemas de Diseño",
    issuer: "Plataforma / Academia",
    year: "2024",
    credentialUrl: "#",
  },
];

const achievementsData = [
  {
    metric: "1er Lugar",
    title: "Hackathon / Proyecto Destacado",
    description: "Desarrollo de solución web funcional en equipo en menos de 48 horas.",
  },
  {
    metric: "+10",
    title: "Proyectos Desplegados",
    description: "Aplicaciones web construidas con React, Vite y consumo de APIs REST.",
  },
  {
    metric: "Top 5%",
    title: "Rendimiento Académico",
    description: "Reconocimiento por excelencia en asignaturas de programación y desarrollo.",
  },
];

export default function CredentialsSection() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16 space-y-24">
      {/* BLOQUE: ESTUDIOS + CERTIFICACIONES */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* ESTUDIOS (5 columnas) */}
        <motion.section
          id="estudios"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="lg:col-span-5 bg-white/90 border border-black/5 rounded-[28px] p-7 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-[#161616] text-white flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                02 / Formación
              </span>
              <h2 className="text-2xl font-black tracking-tight text-neutral-900">
                Estudios
              </h2>
            </div>
          </div>

          <div className="relative border-l-2 border-neutral-200 ml-3 pl-6 space-y-8">
            {studiesData.map((item, idx) => (
              <div key={idx} className="relative">
                <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-[#161616] ring-4 ring-white" />
                <span className="text-xs font-mono text-neutral-500">
                  {item.period}
                </span>
                <h3 className="text-base font-bold text-neutral-900 mt-0.5">
                  {item.degree}
                </h3>
                <p className="text-sm font-medium text-neutral-700">
                  {item.institution}
                </p>
                <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed">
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
          className="lg:col-span-7 bg-white/90 border border-black/5 rounded-[28px] p-7 shadow-sm flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-[#161616] text-white flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                  03 / Credenciales
                </span>
                <h2 className="text-2xl font-black tracking-tight text-neutral-900">
                  Certificaciones
                </h2>
              </div>
            </div>

            <div className="space-y-3">
              {certificationsData.map((cert, idx) => (
                <a
                  key={idx}
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#F5F5F5] hover:bg-[#161616] hover:text-white transition-colors"
                >
                  <div>
                    <h3 className="font-bold text-sm sm:text-base">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-neutral-500 group-hover:text-neutral-400 mt-0.5">
                      {cert.issuer} • {cert.year}
                    </p>
                  </div>

                  <span className="w-8 h-8 rounded-full bg-white group-hover:bg-white/15 text-neutral-800 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </motion.section>
      </div>

      {/* BLOQUE OSCURO: LOGROS */}
      <motion.section
        id="logros"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="bg-[#161616] text-white rounded-[32px] p-8 sm:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.2)] border border-white/10"
      >
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 text-white flex items-center justify-center">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                04 / Hitos
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                Logros y reconocimientos
              </h2>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {achievementsData.map((ach, idx) => (
            <div
              key={idx}
              className="bg-white/[0.04] border border-white/10 rounded-2xl p-6 hover:bg-white/[0.07] transition-colors"
            >
              <span className="inline-block font-black text-3xl sm:text-4xl tracking-tighter bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent">
                {ach.metric}
              </span>
              <h3 className="text-base font-bold text-white mt-3">
                {ach.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 mt-1.5 leading-relaxed">
                {ach.description}
              </p>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
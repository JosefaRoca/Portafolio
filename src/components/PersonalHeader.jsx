import { motion } from "framer-motion";
import { MapPin, Mail, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

export default function PersonalHeader() {
  return (
    <header
      id="sobre-mi"
      className="relative overflow-hidden bg-gradient-to-br from-[var(--accent)]/35 via-[var(--surface)] to-[var(--accent)]/30 px-4 py-14 sm:px-10 sm:py-28"
    >
      {/* Acentos de color sutiles que conectan con la portada */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-[var(--accent)]/55 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[var(--accent)]/55 blur-[100px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto grid max-w-5xl items-center gap-6 rounded-3xl border border-[var(--accent)]/30 bg-[var(--surface)]/85 p-5 shadow-[0_20px_60px_-20px_rgba(82,53,45,0.35)] backdrop-blur-md sm:gap-10 sm:p-12 md:grid-cols-[200px_1fr]"
      >
        {/* Espacio para tu foto (puedes reemplazar el div por una etiqueta <img>) */}
        <div className="mx-auto flex h-32 w-32 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--accent)] via-[var(--surface)] to-[var(--accent)] p-1 shadow-inner sm:h-48 sm:w-48 sm:rounded-3xl">
          <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[var(--surface)]/80 text-center sm:rounded-[20px]">
            {/* Si tienes foto, borra este span y usa:
                <img src="/tu-foto.jpg" alt="Josefa" className="h-full w-full object-cover rounded-[20px]" /> */}
            <span
              style={{ fontFamily: "'Pinyon Script', cursive" }}
              className="text-5xl text-[var(--ink)] sm:text-6xl"
            >
              J.
            </span>
          </div>
        </div>

        {/* Tu información personal */}
        <div className="min-w-0 text-center md:text-left">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--accent)] bg-[var(--accent)]/20 px-3 py-1 text-center text-[11px] font-medium text-[var(--ink)]/80 sm:px-3.5 sm:text-xs">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
            Disponible para proyectos y oportunidades
          </div>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
            <span className="type text-[clamp(0.875rem,4.2vw,1.15rem)] sm:text-[clamp(1.25rem,3.2vw,2rem)] md:text-4xl">
              Hola, soy Josefa Roca Liberon !
            </span>
          </h2>

          <p className="mt-1 text-[13px] font-medium text-[var(--ink)]/55 sm:text-base">
            Desarrolladora Frontend &amp; Diseño de Interfaces Web
          </p>

          <p className="mt-4 max-w-2xl text-[13px] leading-relaxed text-[var(--ink)]/70 sm:text-base">
            Construyo aplicaciones web modernas con foco en el detalle visual, la experiencia de
            usuario y el código limpio. Me apasiona transformar ideas reales —como plataformas para
            negocios y proyectos personales— en interfaces fluidas con React y Tailwind CSS.
          </p>

          {/* Datos rápidos + enlaces */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3 md:justify-start">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)]/20 px-3 py-2 text-[11px] font-medium text-[var(--ink)]/70 sm:px-3.5 sm:text-xs">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              Chile
            </span>

            <a
              href="mailto:tu-correo@ejemplo.com"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--surface)] px-3.5 py-2.5 text-[11px] font-medium text-[var(--ink)] transition hover:opacity-90 sm:px-4 sm:py-2 sm:text-xs"
            >
              <Mail className="h-3.5 w-3.5" />
              Contáctame
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href="https://github.com/tu-usuario"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--accent)]/35 bg-[var(--surface)] text-[var(--ink)]/75 transition hover:border-[var(--accent)] hover:bg-[var(--accent)]/35 hover:text-[var(--ink)] sm:h-9 sm:w-9"
            >
              <GithubIcon className="h-4 w-4" />
            </a>

            <a
              href="https://linkedin.com/in/tu-usuario"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--accent)]/35 bg-[var(--surface)] text-[var(--ink)]/75 transition hover:border-[var(--accent)] hover:bg-[var(--accent)]/40 hover:text-[var(--ink)] sm:h-9 sm:w-9"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </header>
  );
}

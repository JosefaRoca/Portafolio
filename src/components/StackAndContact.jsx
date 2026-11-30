import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";
import {
  SiReact,
  SiVite,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiPostgresql,
  SiMysql,
  SiOpenapiinitiative,
  SiGit,
  SiGithub,
  SiFigma,
  SiVercel,
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const stackGroups = [
  {
    category: "Frontend",
    tone: "mint",
    items: [
      { name: "React", Icon: SiReact, color: "#61DAFB" },
      { name: "Vite", Icon: SiVite, color: "#646CFF" },
      { name: "JavaScript (ES6+)", Icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Framer Motion", Icon: SiFramer, color: "#0055FF" },
    ],
  },
  {
    category: "Backend & Datos",
    tone: "pink",
    items: [
      { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
      { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
      { name: "APIs REST", Icon: SiOpenapiinitiative, color: "#001B4D" },
    ],
  },
  {
    category: "Herramientas & Diseño",
    tone: "coffee",
    items: [
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "GitHub", Icon: SiGithub, color: "#181717" },
      { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
      { name: "VS Code", Icon: VscCode, color: "#007ACC" },
      { name: "Vercel", Icon: SiVercel, color: "#000000" },
    ],
  },
];

const chipTones = {
  mint: "border-[var(--accent)]/40 bg-[var(--surface)]/80 hover:border-[var(--accent)] hover:bg-[var(--accent)]/30 hover:shadow-[0_14px_28px_-10px_rgba(138,154,91,0.8)]",
  pink: "border-[var(--accent)]/45 bg-[var(--surface)]/80 hover:border-[var(--accent)] hover:bg-[var(--accent)]/35 hover:shadow-[0_14px_28px_-10px_rgba(138,154,91,0.8)]",
  coffee: "border-[var(--ink)]/20 bg-[var(--surface)]/80 hover:border-[var(--ink)]/60 hover:bg-[var(--accent)]/25 hover:shadow-[0_14px_28px_-10px_rgba(82,53,45,0.7)]",
};

const cardTones = {
  mint: "border-[var(--accent)]/40",
  pink: "border-[var(--accent)]/45",
  coffee: "border-[var(--ink)]/20",
};

export default function StackAndContact() {
  const [copyState, setCopyState] = useState("idle");
  const [activeChip, setActiveChip] = useState(null);
  const resetTimer = useRef(null);
  const email = "josefarocaliberon@gmail.com";

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const handleCopyEmail = async () => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, email.length);
      copied = document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopyState(copied ? "copied" : "error");
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopyState("idle"), 2200);
  };

  return (
    <>
      {/* TECNOLOGÍA */}
      <section id="stack" className="mx-auto max-w-6xl rounded-[28px] bg-gradient-to-br from-[var(--accent)]/30 to-[var(--accent)]/25 px-4 py-12 sm:rounded-[40px] sm:px-6 sm:py-16">
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--ink)]">
          </span>
          <h2 className="mt-1 text-2xl font-black tracking-tight text-[var(--ink)] sm:text-3xl">
            Tecnologías
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stackGroups.map((group) => (
            <div
              key={group.category}
              className={`rounded-[26px] border bg-[var(--surface)]/80 p-6 shadow-[0_2px_10px_rgba(82,53,45,0.12)] ${cardTones[group.tone]}`}
            >
              <h3 className="text-sm font-mono uppercase tracking-wider text-[var(--ink)] mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {group.items.map(({ name, Icon, color }) => (
                  <motion.button
                    key={name}
                    type="button"
                    onClick={() => setActiveChip((prev) => (prev === name ? null : name))}
                    aria-label={name}
                    aria-pressed={activeChip === name}
                    whileHover={{ y: -6, scale: 1.12, rotate: -6 }}
                    whileFocus={{ y: -6, scale: 1.12, rotate: -6 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 18 }}
                    className={`group relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-2xl border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]/40 ${chipTones[group.tone]}`}
                  >
                    <Icon color={color} className="h-7 w-7" aria-hidden="true" />
                    <span
                      role="tooltip"
                      className={`pointer-events-none absolute -top-9 left-1/2 z-10 w-max max-w-[10rem] -translate-x-1/2 whitespace-normal rounded-full bg-[var(--ink)] px-2.5 py-1 text-center text-[11px] font-medium text-[var(--surface)] shadow-[0_10px_25px_-8px_rgba(82,53,45,0.4)] transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 ${activeChip === name ? "opacity-100" : "opacity-0"}`}
                    >
                      {name}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACTO */}
      <footer id="contacto" className="mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 sm:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[24px] border border-[var(--accent)]/35 bg-gradient-to-br from-[var(--accent)]/25 via-[var(--surface)] to-[var(--accent)]/25 p-5 text-center shadow-[0_2px_10px_rgba(82,53,45,0.12)] sm:rounded-[32px] sm:p-12"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--ink)]">
          </span>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-[var(--ink)] sm:text-5xl">
            Construyamos algo juntos.
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink)]/60 max-w-md mx-auto mt-3">
            Disponible para proyectos, prácticas profesionales o colaboraciones web.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="inline-flex w-full max-w-full cursor-pointer items-center justify-center gap-2 truncate rounded-full border border-[var(--accent)]/45 bg-[var(--accent)]/50 px-4 py-3 text-[13px] font-medium text-[var(--ink)] transition-colors hover:bg-[var(--accent)] active:scale-[0.98] sm:w-auto sm:px-5 sm:text-sm"
            >
              {copyState === "copied" ? (
                <>
                  <Check className="w-4 h-4 text-[var(--ink)]" />
                  ¡Correo copiado!
                </>
              ) : copyState === "error" ? (
                <>
                  <Copy className="w-4 h-4" />
                  No se pudo copiar
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 shrink-0" />
                  <span className="hidden truncate sm:inline">{email}</span>
                  <span className="truncate sm:hidden">Copiar correo</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 border-t border-[var(--accent)]/30 pt-6 text-xs text-[var(--ink)]/55 sm:gap-4 sm:pt-8 sm:text-sm">
            <a
              href="https://github.com/JosefaRoca/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 px-2 py-2 transition-colors hover:text-[var(--accent)] active:text-[var(--ink)]"
            >
              <GithubIcon className="h-4 w-4" /> GitHub
            </a>
            <span>•</span>
            <a
              href="https://www.linkedin.com/in/josefa-paz-roca-liberon-396a2733a/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 px-2 py-2 transition-colors hover:text-[var(--accent)] active:text-[var(--ink)]"
            >
              <LinkedinIcon className="h-4 w-4" /> LinkedIn
            </a>
          </div>
        </motion.div>
      </footer>
    </>
  );
}

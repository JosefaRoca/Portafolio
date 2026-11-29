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
      <section id="stack" className="mx-auto max-w-6xl rounded-[40px] bg-gradient-to-br from-[var(--accent)]/30 to-[var(--accent)]/25 px-6 py-16">
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--ink)]">
          </span>
          <h2 className="text-3xl font-black tracking-tight text-[var(--ink)] mt-1">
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
                  <motion.div
                    key={name}
                    tabIndex={0}
                    role="img"
                    aria-label={name}
                    whileHover={{ y: -6, scale: 1.12, rotate: -6 }}
                    whileFocus={{ y: -6, scale: 1.12, rotate: -6 }}
                    transition={{ type: "spring", stiffness: 400, damping: 18 }}
                    className={`group relative flex h-14 w-14 cursor-default items-center justify-center rounded-2xl border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]/40 ${chipTones[group.tone]}`}
                  >
                    <Icon color={color} className="h-7 w-7" aria-hidden="true" />
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-[var(--ink)] px-2.5 py-1 text-[11px] font-medium text-[var(--surface)] opacity-0 shadow-[0_10px_25px_-8px_rgba(82,53,45,0.4)] transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                    >
                      {name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACTO */}
      <footer id="contacto" className="max-w-6xl mx-auto px-6 pt-12 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[32px] border border-[var(--accent)]/35 bg-gradient-to-br from-[var(--accent)]/25 via-[var(--surface)] to-[var(--accent)]/25 p-8 text-center shadow-[0_2px_10px_rgba(82,53,45,0.12)] sm:p-12"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--ink)]">
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[var(--ink)] mt-2">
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
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--accent)]/45 bg-[var(--accent)]/50 px-5 py-3 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--accent)]"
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
                  <Copy className="w-4 h-4" />
                  {email}
                </>
              )}
            </button>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4 border-t border-[var(--accent)]/30 pt-8 text-sm text-[var(--ink)]/55">
            <a
              href="https://github.com/JosefaRoca/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
            >
              <GithubIcon className="w-4 h-4" /> GitHub
            </a>
            <span>•</span>
            <a
              href="https://www.linkedin.com/in/josefa-paz-roca-liberon-396a2733a/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
            >
              <LinkedinIcon className="w-4 h-4" /> LinkedIn
            </a>
          </div>
        </motion.div>
      </footer>
    </>
  );
}

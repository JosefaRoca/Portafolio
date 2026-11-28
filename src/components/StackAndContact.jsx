import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const stackGroups = [
  {
    category: "Frontend",
    tone: "mint",
    items: ["React", "Vite", "JavaScript (ES6+)", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend & Datos",
    tone: "pink",
    items: ["Node.js", "PostgreSQL", "MySQL", "APIs REST"],
  },
  {
    category: "Herramientas & Diseño",
    tone: "coffee",
    items: ["Git", "GitHub", "Figma", "VS Code", "Vercel"],
  },
];

const chipTones = {
  mint: "bg-[var(--mint-soft)] text-[var(--coffee)]",
  pink: "bg-[var(--pink-soft)] text-[var(--coffee)]",
  coffee: "bg-[var(--coffee-soft)] text-[var(--coffee)]",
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
      {/* STACK TECNOLÓGICO */}
      <section id="stack" className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--coffee)]">
            05 / Herramientas
          </span>
          <h2 className="text-3xl font-black tracking-tight text-[var(--ink)] mt-1">
            Stack tecnológico
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stackGroups.map((group) => (
            <div
              key={group.category}
              className="bg-[var(--paper)] border border-[var(--coffee)]/10 rounded-[26px] p-6 shadow-sm"
            >
              <h3 className="text-sm font-mono uppercase tracking-wider text-[var(--coffee)] mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium ${chipTones[group.tone]}`}
                  >
                    {tech}
                  </span>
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
          className="bg-[var(--paper)] border border-[var(--coffee)]/10 rounded-[32px] p-8 sm:p-12 shadow-sm text-center"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--coffee)]">
            06 / Contacto
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[var(--ink)] mt-2">
            Construyamos algo juntos.
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink)]/60 max-w-md mx-auto mt-3">
            Disponible para proyectos, prácticas profesionales o colaboraciones web.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 bg-[var(--ink)] hover:bg-[var(--coffee)] text-[var(--paper)] text-sm font-medium px-6 py-3 rounded-full transition-colors active:scale-95"
            >
              <Mail className="w-4 h-4" />
              Enviar correo
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="inline-flex items-center gap-2 bg-[var(--mint-soft)] hover:bg-[var(--mint)] text-[var(--ink)] text-sm font-medium px-5 py-3 rounded-full transition-colors cursor-pointer"
            >
              {copyState === "copied" ? (
                <>
                  <Check className="w-4 h-4 text-[var(--coffee)]" />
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

          <div className="flex items-center justify-center gap-4 mt-8 pt-8 border-t border-[var(--coffee)]/10 text-sm text-[var(--ink)]/55">
            <a
              href="https://github.com/JosefaRoca/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--coffee)] transition-colors"
            >
              <GithubIcon className="w-4 h-4" /> GitHub
            </a>
            <span>•</span>
            <a
              href="https://www.linkedin.com/in/josefa-paz-roca-liberon-396a2733a/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--coffee)] transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" /> LinkedIn
            </a>
          </div>
        </motion.div>
      </footer>
    </>
  );
}

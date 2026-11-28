import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const stackGroups = [
  {
    category: "Frontend",
    items: ["React", "Vite", "JavaScript (ES6+)", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend & Datos",
    items: ["Node.js", "PostgreSQL", "MySQL", "APIs REST"],
  },
  {
    category: "Herramientas & Diseño",
    items: ["Git", "GitHub", "Figma", "VS Code", "Vercel"],
  },
];

export default function StackAndContact() {
  const [copied, setCopied] = useState(false);
  const email = "josefarocaliberon@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <>
      {/* STACK TECNOLÓGICO */}
      <section id="stack" className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">
            05 / Herramientas
          </span>
          <h2 className="text-3xl font-black tracking-tight text-neutral-900 mt-1">
            Stack tecnológico
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stackGroups.map((group) => (
            <div
              key={group.category}
              className="bg-white/90 border border-black/5 rounded-[26px] p-6 shadow-sm"
            >
              <h3 className="text-sm font-mono uppercase tracking-wider text-neutral-500 mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-full bg-[#EAEAEA] text-neutral-800 text-sm font-medium"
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
          className="bg-white border border-black/5 rounded-[32px] p-8 sm:p-12 shadow-sm text-center"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
            06 / Contacto
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-neutral-900 mt-2">
            Construyamos algo juntos.
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 max-w-md mx-auto mt-3">
            Disponible para proyectos, prácticas profesionales o colaboraciones web.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 bg-[#161616] hover:bg-black text-white text-sm font-medium px-6 py-3 rounded-full transition-transform active:scale-95"
            >
              <Mail className="w-4 h-4" />
              Enviar correo
            </a>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 bg-[#EAEAEA] hover:bg-neutral-300 text-neutral-900 text-sm font-medium px-5 py-3 rounded-full transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  ¡Correo copiado!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  {email}
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8 pt-8 border-t border-black/5 text-sm text-neutral-500">
            <a
              href="https://github.com/JosefaRoca/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-neutral-900 transition-colors"
            >
              <GithubIcon className="w-4 h-4" /> GitHub
            </a>
            <span>•</span>
            <a
              href="https://www.linkedin.com/in/josefa-paz-roca-liberon-396a2733a/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-neutral-900 transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" /> LinkedIn
            </a>
          </div>
        </motion.div>
      </footer>
    </>
  );
}
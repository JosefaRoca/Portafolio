import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./BrandIcons";

const projectsData = [
  {
    id: 1,
    title: "E-Commerce UI",
    category: "Frontend",
    description:
      "Tienda online interactiva con carrito persistente, filtros instantáneos y pasarela de pago simulada.",
    stack: ["React", "Tailwind CSS", "Vite"],
    demoUrl: "#",
    repoUrl: "https://github.com/JosefaRoca/",
    accent: "from-sky-200 via-blue-100 to-slate-200",
    badge: "01",
  },
  {
    id: 2,
    title: "Dashboard de Datos",
    category: "Full Stack",
    description:
      "Panel analítico en tiempo real para visualizar métricas de rendimiento y exportar reportes.",
    stack: ["TypeScript", "React", "Node.js"],
    demoUrl: "#",
    repoUrl: "https://github.com/JosefaRoca/",
    accent: "from-zinc-200 to-stone-300",
    badge: "AI",
  },
  {
    id: 3,
    title: "App Móvil UX",
    category: "Frontend",
    description:
      "Aplicación enfocada en productividad diaria con micro-interacciones y modo oscuro nativo.",
    stack: ["React Native", "Framer Motion"],
    demoUrl: "#",
    repoUrl: "https://github.com/JosefaRoca/",
    accent: "from-rose-500 to-red-600 text-white",
    badge: "02",
  },
  {
    id: 4,
    title: "Sistema de Gestión",
    category: "Full Stack",
    description:
      "Plataforma web para administración de inventario, roles de usuario y control de ventas.",
    stack: ["React", "PostgreSQL", "Express"],
    demoUrl: "#",
    repoUrl: "https://github.com/JosefaRoca/",
    accent: "from-orange-500 via-neutral-900 to-sky-500 text-white",
    badge: "GN",
  },
];

const categories = ["Todos", "Frontend", "Full Stack"];

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  const filteredProjects =
    selectedCategory === "Todos"
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <section id="proyectos" className="max-w-6xl mx-auto px-6 py-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">
            01 / Trabajo seleccionado
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-neutral-900 mt-1">
            Proyectos destacados
          </h2>
        </div>

        {/* Cápsula de filtros */}
        <div className="inline-flex items-center gap-1 bg-white/85 backdrop-blur-md border border-black/5 p-1.5 rounded-full shadow-sm self-start">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#161616] text-white shadow-sm"
                  : "text-neutral-600 hover:text-neutral-950"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="group bg-white/90 border border-black/5 rounded-[28px] p-6 shadow-sm hover:shadow-xl transition-shadow flex flex-col justify-between"
            >
              <div>
                {/* Vista previa visual estilo tarjeta del timeline */}
                <div
                  className={`h-44 rounded-[20px] bg-gradient-to-br ${project.accent} p-6 flex items-between justify-between mb-6 overflow-hidden relative`}
                >
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-black/10 backdrop-blur-sm self-start">
                    {project.category}
                  </span>
                  <span className="font-black text-6xl tracking-tighter opacity-90 self-end group-hover:scale-110 transition-transform duration-300">
                    {project.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-neutral-900">
                  {project.title}
                </h3>
                <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-black/5 flex items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono bg-[#EAEAEA] text-neutral-700 px-2.5 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Código de ${project.title}`}
                    className="w-9 h-9 rounded-full bg-[#EAEAEA] hover:bg-neutral-300 text-neutral-800 flex items-center justify-center transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 bg-[#161616] hover:bg-black text-white text-xs font-medium px-3.5 py-2 rounded-full transition-transform active:scale-95"
                  >
                    Demo <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
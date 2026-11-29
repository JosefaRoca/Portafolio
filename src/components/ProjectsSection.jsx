import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./BrandIcons";

const projectsData = [
  {
    id: 1,
    title: "Veterinaria San Marcos",
    description:
      "El sitio web de la clínica veterinaria San Marcos ya está disponible en línea, con secciones informativas y de servicios desarrolladas con HTML, CSS y JavaScript.",
    stack: ["React", "Tailwind CSS", "Vite", "Api Rest", "Base de datos", "AWS"],
    demoUrl: "http://veterinaria-san-marcos-frontend.s3-website-us-east-1.amazonaws.com/#/",
    repoUrl: "https://github.com/jocfapaz/Veterinaria_San_Marcos_Frontend",
    backendRepoUrl: "https://github.com/Ncatalanv/Veterinaria_San_Marcos_backend",
    accent: "from-[var(--surface)] via-[var(--accent)] to-[var(--accent)]",
    badge: "Frontend & BackEnd",
  },
  {
    id: 2,
    title: "Mi lista de deseos",
    description:
      "Mini proyecto personal creado para aprender y demostrar el uso de React en una aplicación web real, simple y desplegada.La página funciona como una wishlist para cumpleaños y Navidad, donde se pueden explorar ideas de regalos, ver detalles, acceder a enlaces de compra y consultar tallas/gustos.",
    stack: ["TypeScript", "React", "Node.js"],
    demoUrl: "https://mi-lista-de-deseos-taupe.vercel.app/",
    repoUrl: "https://github.com/JosefaRoca/MiListaDeDeseos",
    accent: "from-[var(--surface)] via-[var(--accent)]/80 to-[var(--accent)]",
    badge: "Frontend",
  },
];

export default function ProjectsSection() {
  return (
    <section id="proyectos" className="mx-auto max-w-6xl rounded-[40px] bg-gradient-to-br from-[var(--accent)]/30 via-[var(--surface)] to-[var(--accent)]/25 px-6 py-24">
      <div className="mb-12">
        <span className="text-xs font-mono uppercase tracking-widest text-[var(--ink)]">
        </span>
        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[var(--ink)] mt-1">
          Proyectos destacados
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projectsData.map((project) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="group flex flex-col justify-between rounded-[28px] border border-[var(--accent)]/35 bg-[var(--surface)]/80 p-6 shadow-[0_2px_10px_rgba(82,53,45,0.12)] transition-all hover:border-[var(--accent)] hover:shadow-[0_20px_40px_rgba(138,154,91,0.55)]"
          >
            <div>
              <div
                className={`h-44 rounded-[20px] bg-gradient-to-br ${project.accent} p-6 flex items-between justify-between mb-6 overflow-hidden relative`}
              >
                <span className="self-start rounded-full bg-[var(--surface)]/75 px-3 py-1 font-mono text-xs text-[var(--ink)]">
                  {project.category}
                </span>
                <span className="font-black text-6xl tracking-tighter text-[var(--ink)]/80 opacity-90 self-end group-hover:scale-110 transition-transform duration-300">
                  {project.badge}
                </span>
              </div>

              <h3 className="text-xl font-bold text-[var(--ink)]">
                {project.title}
              </h3>
              <p className="text-sm text-[var(--ink)]/60 mt-2 leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--accent)]/30 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/35 px-2.5 py-1 font-mono text-xs text-[var(--ink)]"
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
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)]/55 text-[var(--ink)] transition-colors hover:bg-[var(--accent)]"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                {project.backendRepoUrl && (
                  <a
                    href={project.backendRepoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Código backend de ${project.title}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--accent)]/40 bg-[var(--surface)]/70 text-[var(--ink)] transition-colors hover:bg-[var(--accent)]/45"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] transition-colors active:scale-95 hover:opacity-90"
                >
                  Demo <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

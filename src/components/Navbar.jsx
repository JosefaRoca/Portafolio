import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { GithubIcon } from "./BrandIcons";

const mainLinks = [{ label: "Sobre mí", href: "#sobre-mi" }];

const projectLinks = [
  { label: "Estudios", href: "#estudios" },
  { label: "Certificaciones", href: "#certificaciones" },
  { label: "Logros", href: "#logros" },
  { label: "Tecnología", href: "#stack" },
];

function ProjectSubmenu({ id, open, onSelect, className = "" }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id={id}
          initial={{ opacity: 0, y: -8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.98 }}
          transition={{ duration: 0.18 }}
          className={`rounded-3xl border border-[var(--pink)]/35 bg-[var(--paper)]/95 p-2 shadow-xl backdrop-blur-md ${className}`}
        >
          {projectLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onSelect}
              className="block rounded-2xl px-4 py-2.5 text-sm font-medium text-[var(--ink)]/80 transition-colors hover:bg-gradient-to-r hover:from-[var(--mint)]/40 hover:to-[var(--pink)]/40 hover:text-[var(--ink)]"
            >
              {link.label}
            </a>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);

  useEffect(() => {
    if (!projectsOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setProjectsOpen(false);
    };

    const handlePointerDown = (event) => {
      if (
        event.target instanceof Element &&
        !event.target.closest("[data-projects-menu]")
      ) {
        setProjectsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [projectsOpen]);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-[var(--mint)]/45 bg-white/85 px-5 py-2.5 shadow-[0_12px_32px_-12px_rgba(127,178,173,0.45)] backdrop-blur-md">
        {/* Marca en Pinyon Script */}
        <a
          href="#"
          style={{ fontFamily: "'Pinyon Script', cursive" }}
          className="text-3xl leading-none text-[var(--ink)] transition-opacity hover:opacity-75"
        >
          Josefa.
        </a>

        {/* Enlaces en escritorio */}
        <nav className="hidden items-center gap-1 md:flex">
          {mainLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-[var(--ink)]/70 transition-colors hover:bg-gradient-to-r hover:from-[var(--mint)]/45 hover:to-[var(--pink)]/45 hover:text-[var(--ink)]"
            >
              {link.label}
            </a>
          ))}

          <div
            data-projects-menu
            className="relative"
            onMouseEnter={() => setProjectsOpen(true)}
            onMouseLeave={() => setProjectsOpen(false)}
          >
            <div className="flex items-center">
              <a
                href="#proyectos"
                onClick={() => setProjectsOpen(true)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors hover:text-[var(--ink)] ${
                  projectsOpen
                    ? "bg-gradient-to-r from-[var(--mint)]/45 to-[var(--pink)]/45 text-[var(--ink)]"
                    : "text-[var(--ink)]/70 hover:bg-gradient-to-r hover:from-[var(--mint)]/45 hover:to-[var(--pink)]/45"
                }`}
              >
                Proyectos
              </a>
              <button
                type="button"
                onClick={() => setProjectsOpen((prev) => !prev)}
                aria-label={
                  projectsOpen
                    ? "Cerrar submenú de proyectos"
                    : "Abrir submenú de proyectos"
                }
                aria-expanded={projectsOpen}
                aria-controls="proyectos-submenu-desktop"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[var(--ink)]/60 transition-colors hover:bg-[var(--mint)]/35 hover:text-[var(--ink)]"
              >
                <motion.span
                  animate={{ rotate: projectsOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="inline-flex"
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </motion.span>
              </button>
            </div>

            <ProjectSubmenu
              id="proyectos-submenu-desktop"
              open={projectsOpen}
              onSelect={() => setProjectsOpen(false)}
              className="absolute left-0 top-full z-50 w-56"
            />
          </div>
        </nav>

        {/* Acciones rápidas derecha */}
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/JosefaRoca"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--mint)]/40 bg-white/90 text-[var(--ink)]/75 transition-colors hover:border-[var(--mint)] hover:bg-[var(--mint)]/40 hover:text-[var(--ink)] sm:inline-flex"
          >
            <GithubIcon className="h-4 w-4" />
          </a>

          <a
            href="#contacto"
            className="rounded-full bg-gradient-to-r from-[var(--mint)] to-[var(--pink)] px-4 py-2 text-xs font-medium text-[var(--ink)] transition-transform hover:opacity-90 active:scale-95 sm:text-sm"
          >
            Contactar
          </a>

          {/* Botón hamburguesa solo en móvil */}
          <button
            type="button"
            onClick={() => {
              setMenuOpen((prev) => !prev);
              setProjectsOpen(false);
            }}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--mint)]/40 bg-white text-[var(--ink)] md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Menú desplegable móvil */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl rounded-3xl border border-[var(--pink)]/35 bg-[var(--paper)]/95 p-4 shadow-xl backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {mainLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-2xl px-4 py-2.5 text-sm font-medium text-[var(--ink)]/80 transition-colors hover:bg-[var(--pink)]/40 hover:text-[var(--ink)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}

              <li data-projects-menu>
                <div className="flex items-center justify-between">
                  <a
                    href="#proyectos"
                    onClick={() => setProjectsOpen(true)}
                    className="flex-1 rounded-2xl px-4 py-2.5 text-sm font-medium text-[var(--ink)]/80 transition-colors hover:bg-[var(--pink)]/40 hover:text-[var(--ink)]"
                  >
                    Proyectos
                  </a>
                  <button
                    type="button"
                    onClick={() => setProjectsOpen((prev) => !prev)}
                    aria-label={
                      projectsOpen
                        ? "Cerrar submenú de proyectos"
                        : "Abrir submenú de proyectos"
                    }
                    aria-expanded={projectsOpen}
                    aria-controls="proyectos-submenu-mobile"
                    className="mr-1 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[var(--ink)]/60 transition-colors hover:bg-[var(--mint)]/35 hover:text-[var(--ink)]"
                  >
                    <motion.span
                      animate={{ rotate: projectsOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="inline-flex"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </motion.span>
                  </button>
                </div>

                <ProjectSubmenu
                  id="proyectos-submenu-mobile"
                  open={projectsOpen}
                  onSelect={() => {
                    setProjectsOpen(false);
                    setMenuOpen(false);
                  }}
                  className="ml-3 mt-1"
                />
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

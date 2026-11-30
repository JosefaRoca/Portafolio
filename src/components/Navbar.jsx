import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { GithubIcon } from "./BrandIcons";

const navLinks = [
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Estudios y Certificaciones", href: "#estudios" },
  { label: "Logros", href: "#logros" },
  { label: "Tecnologías", href: "#stack" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches,
  );

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const handleChange = (event) => {
      setIsDesktop(event.matches);
      setMenuOpen(false);
    };

    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border border-[var(--accent)]/45 bg-[var(--surface)]/85 px-3 py-2.5 shadow-[0_12px_32px_-12px_rgba(82,53,45,0.45)] backdrop-blur-md sm:gap-4 sm:px-5">
        <a
          href="#"
          style={{ fontFamily: "'Pinyon Script', cursive" }}
          className="shrink-0 text-2xl leading-none text-[var(--ink)] transition-opacity hover:opacity-75 sm:text-3xl"
        >
          Josefa.
        </a>

        {isDesktop && (
          <nav aria-label="Navegación principal" className="flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium text-[var(--ink)]/70 transition-colors hover:bg-gradient-to-r hover:from-[var(--accent)]/45 hover:to-[var(--surface)]/70 hover:text-[var(--ink)]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/JosefaRoca"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--accent)]/40 bg-[var(--surface)]/90 text-[var(--ink)]/75 transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)]/40 hover:text-[var(--ink)] sm:inline-flex"
          >
            <GithubIcon className="h-4 w-4" />
          </a>

          <a
            href="#contacto"
            className="shrink-0 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--surface)] px-3 py-2.5 text-[11px] font-medium text-[var(--ink)] transition-transform hover:opacity-90 active:scale-95 sm:px-4 sm:py-2 sm:text-sm"
          >
            Contactar
          </a>

          {!isDesktop && (
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--accent)]/40 bg-[var(--surface)] text-[var(--ink)]"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {!isDesktop && menuOpen && (
          <motion.nav
            aria-label="Navegación principal móvil"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl rounded-3xl border border-[var(--accent)]/35 bg-[var(--surface)]/95 p-4 shadow-[0_20px_45px_-15px_rgba(82,53,45,0.35)] backdrop-blur-md"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-sm font-medium text-[var(--ink)]/80 transition-colors hover:bg-[var(--accent)]/40 hover:text-[var(--ink)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { GithubIcon } from "./BrandIcons";

const navItems = [
  { label: "Proyectos", href: "#proyectos" },
  { label: "Estudios", href: "#estudios" },
  { label: "Certificaciones", href: "#certificaciones" },
  { label: "Logros", href: "#logros" },
  { label: "Stack", href: "#stack" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-5 left-0 right-0 z-50 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Cápsula izquierda: Marca + Secciones */}
        <nav className="flex items-center gap-6 bg-white/85 backdrop-blur-md border border-black/5 shadow-sm rounded-full px-5 py-2.5">
          <a
            href="#"
            className="font-black italic tracking-tight text-lg text-neutral-900 select-none"
          >
            Josefa.
          </a>

          <ul className="hidden md:flex items-center gap-5 text-sm font-medium text-neutral-600">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="hover:text-neutral-950 transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            className="md:hidden w-8 h-8 flex items-center justify-center rounded-full text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </nav>

        {/* Cápsula derecha: GitHub + CTA oscuro */}
        <div className="flex items-center gap-2 bg-white/85 backdrop-blur-md border border-black/5 shadow-sm rounded-full p-1.5 pl-4">
          <a
            href="https://github.com/JosefaRoca/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-sm font-medium text-neutral-700 hover:text-black pr-2 transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          <a
            href="#contacto"
            className="bg-[#181818] hover:bg-black text-white text-sm font-medium px-4 py-2 rounded-full transition-transform active:scale-95"
          >
            Contactar
          </a>
        </div>
      </div>

      {menuOpen && (
        <nav className="md:hidden max-w-7xl mx-auto mt-2 bg-white/95 backdrop-blur-md border border-black/5 shadow-sm rounded-2xl px-5 py-3">
          <ul className="flex flex-col text-sm font-medium text-neutral-600">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-2 hover:text-neutral-950 transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
const navItems = [
  { label: "Proyectos", href: "#proyectos" },
  { label: "Estudios", href: "#estudios" },
  { label: "Certificaciones", href: "#certificaciones" },
  { label: "Logros", href: "#logros" },
  { label: "Stack", href: "#stack" },
];

export default function Navbar() {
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
        </nav>

        {/* Cápsula derecha: GitHub + CTA oscuro */}
        <div className="flex items-center gap-2 bg-white/85 backdrop-blur-md border border-black/5 shadow-sm rounded-full p-1.5 pl-4">
          <a
            href="https://github.com/jocfapaz"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-sm font-medium text-neutral-700 hover:text-black pr-2 transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="w-4 h-4"
            >
              <path d="M12 .297a12 12 0 0 0-3.793 23.386c.6.11.82-.26.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.304-5.466-1.333-5.466-5.933 0-1.311.469-2.382 1.237-3.222-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 6.007 0c2.29-1.552 3.297-1.23 3.297-1.23.655 1.652.243 2.873.12 3.176.77.84 1.235 1.911 1.235 3.222 0 4.61-2.804 5.625-5.475 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.217.694.825.576A12 12 0 0 0 12 .297" />
            </svg>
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
    </header>
  );
}
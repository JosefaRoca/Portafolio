import { ArrowUpRight } from "lucide-react";

const menuKeys = [
  { id: 1, label: "Proyectos", href: "#proyectos" },
  { id: 2, label: "Estudios", href: "#estudios" },
  { id: 3, label: "Certificaciones", href: "#certificaciones" },
  { id: 4, label: "Logros", href: "#logros" },
  { id: 5, label: "Tecnología", href: "#stack" },
];

export default function InteractiveMenu() {
  return (
    <section className="relative min-h-screen bg-[#EAEAEA] text-neutral-900 flex flex-col items-center justify-center overflow-hidden px-4 pt-28 pb-16">
      <div className="hidden md:flex items-center justify-center absolute top-24 right-[12%] w-28 h-28 rounded-full bg-gradient-to-tr from-zinc-400 via-white to-zinc-300 shadow-2xl border border-white/80 pointer-events-none select-none">
        <span className="font-black italic text-5xl bg-gradient-to-b from-zinc-700 to-zinc-400 bg-clip-text text-transparent">
          J
        </span>
      </div>

      <div className="relative z-10 w-full max-w-4xl bg-[#161616] rounded-[28px] p-5 sm:p-8 shadow-[0_30px_70px_rgba(0,0,0,0.28)] border border-white/10">
        <div className="flex items-center justify-between text-xs font-mono text-neutral-400 pb-5 border-b border-white/10">
          <span className="text-neutral-200">MENÚ DE NAVEGACIÓN</span>
          <span>01 — 05 / PULSA PARA EXPLORAR</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-5 pt-7 pb-2">
          {menuKeys.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="group relative flex aspect-square flex-col justify-between rounded-2xl border border-neutral-300 bg-gradient-to-b from-white via-neutral-100 to-neutral-200 px-4 py-4 shadow-[0_7px_0_#a3a3a3,0_12px_20px_rgba(0,0,0,0.3)] transition-all duration-150 hover:-translate-y-1 hover:border-neutral-500 hover:shadow-[0_10px_0_#737373,0_16px_24px_rgba(0,0,0,0.35)] active:translate-y-1 active:shadow-[0_1px_0_#737373,0_4px_8px_rgba(0,0,0,0.3)] cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#161616]"
            >
              <span className="flex items-center justify-between font-mono text-xs text-neutral-500">
                {String(item.id).padStart(2, "0")}
                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
              </span>
              <span className="text-sm font-bold leading-tight text-neutral-900 sm:text-base">
                {item.label}
              </span>
            </a>
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-10 text-center">
        <p className="text-base sm:text-lg font-medium text-neutral-800 tracking-tight">
          Elige una tecla para explorar el portafolio
        </p>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-10 left-0 right-0 text-center overflow-hidden"
      >
        <span className="font-black italic text-[22vw] leading-none text-white/65 tracking-tighter">
          Josefa
        </span>
      </div>
    </section>
  );
}

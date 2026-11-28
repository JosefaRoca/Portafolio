import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const menuKeys = [
  {
    id: 1,
    label: "Proyectos",
    href: "#proyectos",
    detail: "Trabajo seleccionado y casos destacados.",
  },
  {
    id: 2,
    label: "Estudios",
    href: "#estudios",
    detail: "Formación académica y especialidades.",
  },
  {
    id: 3,
    label: "Certificaciones",
    href: "#certificaciones",
    detail: "Cursos y credenciales obtenidas.",
  },
  {
    id: 4,
    label: "Logros",
    href: "#logros",
    detail: "Hitos, reconocimientos y métricas.",
  },
  {
    id: 5,
    label: "Tecnología",
    href: "#stack",
    detail: "Stack, herramientas y flujo de trabajo.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const keyVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 320, damping: 22 },
  },
};

export default function InteractiveMenu() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="relative min-h-screen bg-[#EAEAEA] text-neutral-900 flex flex-col items-center justify-center overflow-hidden px-4 pt-28 pb-16">
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:flex items-center justify-center absolute top-24 right-[12%] w-28 h-28 rounded-full bg-gradient-to-tr from-zinc-400 via-white to-zinc-300 shadow-2xl border border-white/80 pointer-events-none select-none"
      >
        <span className="font-black italic text-5xl bg-gradient-to-b from-zinc-700 to-zinc-400 bg-clip-text text-transparent">
          J
        </span>
      </motion.div>

      <div className="relative z-10 w-full max-w-4xl bg-[#161616] rounded-[28px] p-5 sm:p-8 shadow-[0_30px_70px_rgba(0,0,0,0.28)] border border-white/10">
        <div className="flex items-center justify-between text-xs font-mono text-neutral-400 pb-5 border-b border-white/10">
          <span className="text-neutral-200">MENÚ DE NAVEGACIÓN</span>
          <span>01 — 05 / PULSA PARA EXPLORAR</span>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-5 pt-7 pb-2"
        >
          {menuKeys.map((item, index) => (
            <motion.a
              key={item.id}
              href={item.href}
              variants={keyVariants}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              onFocus={() => setActiveIndex(index)}
              onBlur={() => setActiveIndex(null)}
              whileHover={{
                y: -8,
                boxShadow: "0 12px 0 #737373, 0 18px 26px rgba(0,0,0,0.35)",
              }}
              whileTap={{
                y: 6,
                scale: 0.97,
                boxShadow: "0 1px 0 #737373, 0 4px 8px rgba(0,0,0,0.3)",
              }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="group relative flex aspect-square flex-col justify-between rounded-2xl border border-neutral-300 bg-gradient-to-b from-white via-neutral-100 to-neutral-200 px-4 py-4 shadow-[0_7px_0_#a3a3a3,0_12px_20px_rgba(0,0,0,0.3)] cursor-pointer select-none hover:border-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#161616]"
            >
              {activeIndex === index && (
                <motion.span
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="pointer-events-none absolute -inset-2 rounded-[22px] bg-white/25 blur-md"
                />
              )}
              <span className="relative z-10 flex items-center justify-between font-mono text-xs text-neutral-500">
                {String(item.id).padStart(2, "0")}
                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
              </span>
              <span className="relative z-10 text-sm font-bold leading-tight text-neutral-900 sm:text-base">
                {item.label}
              </span>
            </motion.a>
          ))}
        </motion.div>
      </div>

      <div className="relative z-10 mt-10 h-7 text-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={activeIndex ?? "idle"}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="text-base sm:text-lg font-medium text-neutral-800 tracking-tight"
          >
            {activeIndex === null ? (
              "Elige una tecla para explorar el portafolio"
            ) : (
              <>
                {menuKeys[activeIndex].label} —{" "}
                <span className="text-neutral-500">
                  {menuKeys[activeIndex].detail}
                </span>
              </>
            )}
          </motion.p>
        </AnimatePresence>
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

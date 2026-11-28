import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Pause, ArrowUpRight } from "lucide-react";

const timelineProjects = [
  {
    id: 1,
    tag: "01",
    title: "E-Commerce UI",
    tech: "React • Tailwind",
    bg: "bg-gradient-to-br from-sky-200 via-blue-100 to-slate-200 text-slate-900",
    tilt: -4,
  },
  {
    id: 2,
    tag: "P",
    title: "Portafolio Web",
    tech: "Vite • Motion",
    bg: "bg-[#0F0F10] text-white border border-white/15",
    tilt: 3,
  },
  {
    id: 3,
    tag: "AI",
    title: "Dashboard Datos",
    tech: "TypeScript • API",
    bg: "bg-gradient-to-br from-zinc-200 to-stone-300 text-zinc-900",
    tilt: -3,
  },
  {
    id: 4,
    tag: "2",
    title: "App Móvil UX",
    tech: "React Native",
    bg: "bg-gradient-to-br from-rose-500 via-pink-500 to-red-600 text-white shadow-rose-500/40",
    tilt: -6,
  },
  {
    id: 5,
    tag: "GN",
    title: "Sistema Gestión",
    tech: "Node • PostgreSQL",
    bg: "bg-gradient-to-tr from-orange-500 via-neutral-900 to-sky-500 text-white shadow-sky-500/30",
    tilt: 8,
  },
];

export default function HeroTimeline() {
  const [activeIndex, setActiveIndex] = useState(3); // Inicia destacando la tarjeta 4 como en la referencia
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % timelineProjects.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <section className="relative min-h-screen bg-[#EAEAEA] text-neutral-900 flex flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-16">
      {/* Elemento 3D metálico flotante superior derecho */}
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:flex items-center justify-center absolute top-24 right-[12%] w-28 h-28 rounded-full bg-gradient-to-tr from-zinc-400 via-white to-zinc-300 shadow-2xl border border-white/80 pointer-events-none select-none"
      >
        <span className="font-black italic text-5xl bg-gradient-to-b from-zinc-700 to-zinc-400 bg-clip-text text-transparent">
          J
        </span>
      </motion.div>

      {/* Contenedor oscuro del Timeline */}
      <div className="relative z-10 w-full max-w-4xl bg-[#161616] rounded-[28px] p-5 sm:p-6 shadow-[0_30px_70px_rgba(0,0,0,0.28)] border border-white/10">
        {/* Barra superior de control y código de tiempo */}
        <div className="flex items-center justify-between text-xs font-mono text-neutral-400 pb-3 border-b border-white/10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              aria-label={isPlaying ? "Pausar timeline" : "Reproducir timeline"}
              className="w-7 h-7 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <span className="text-neutral-200">
              00:0{activeIndex + 1}:25 <span className="text-neutral-500">/ 00:05</span>
            </span>
          </div>
          <span className="hidden sm:inline text-neutral-500">Dur 5s • Portafolio Interactivo</span>
        </div>

        {/* Regla de segundos / hitos */}
        <div className="grid grid-cols-5 text-[10px] font-mono text-neutral-500 py-2 px-2 select-none">
          <span>0s • Inicio</span>
          <span>1s • Web</span>
          <span>2s • Data</span>
          <span>3s • Apps</span>
          <span className="text-right">5s • FullStack</span>
        </div>

        {/* Pista de tarjetas interactivas */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 pt-2 pb-1">
          {timelineProjects.map((project, index) => {
            const isActive = activeIndex === index;
            return (
              <motion.a
                key={project.id}
                href="#proyectos"
                onMouseEnter={() => {
                  setIsPlaying(false);
                  setActiveIndex(index);
                }}
                onMouseLeave={() => setIsPlaying(true)}
                animate={{
                  y: isActive ? -22 : 0,
                  rotate: isActive ? project.tilt : 0,
                  scale: isActive ? 1.07 : 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 340,
                  damping: 20,
                }}
                className={`group relative aspect-square rounded-[24px] p-4 flex flex-col justify-between shadow-xl cursor-pointer select-none ${project.bg}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono opacity-70">{project.tech}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="text-center my-auto">
                  <span className="font-black text-4xl sm:text-5xl tracking-tighter">
                    {project.tag}
                  </span>
                </div>

                <p className="text-xs font-semibold truncate text-center">
                  {project.title}
                </p>
              </motion.a>
            );
          })}
        </div>
      </div>

      {/* Subtítulo inferior */}
      <div className="relative z-10 mt-10 text-center">
        <p className="text-base sm:text-lg font-medium text-neutral-800 tracking-tight">
          {timelineProjects[activeIndex].title} —{" "}
          <span className="text-neutral-500">{timelineProjects[activeIndex].tech}</span>
        </p>
      </div>

      {/* Tipografía gigante de marca de agua en el fondo */}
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
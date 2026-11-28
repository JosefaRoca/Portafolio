import { useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import heroImage from "../assets/lirios.png";

const menuKeys = [
  {
    id: 1,
    label: "Proyectos",
    href: "#proyectos",
    detail: "Trabajo seleccionado y casos destacados.",
    tone: "mint",
  },
  {
    id: 2,
    label: "Estudios",
    href: "#estudios",
    detail: "Formación académica y especialidades.",
    tone: "pink",
  },
  {
    id: 3,
    label: "Certificaciones",
    href: "#certificaciones",
    detail: "Cursos y credenciales obtenidas.",
    tone: "coffee",
  },
  {
    id: 4,
    label: "Logros",
    href: "#logros",
    detail: "Hitos, reconocimientos y métricas.",
    tone: "mint",
  },
  {
    id: 5,
    label: "Tecnología",
    href: "#stack",
    detail: "Stack, herramientas y flujo de trabajo.",
    tone: "pink",
  },
];

const keyTones = {
  mint: {
    surface:
      "from-[#eaf7ec] via-[#c8e6c9] to-[#a9d3ad] border-[#8cbd92]",
    glow:
      "0 0 8px #c8e6c9, 8px 8px 0 rgba(200,230,201,0.55), -6px -6px 0 rgba(111,78,55,0.18)",
  },
  pink: {
    surface:
      "from-[#fdeaf1] via-[#f4a6c1] to-[#ec8eae] border-[#dd7c9c]",
    glow:
      "0 0 8px #f4a6c1, 8px 8px 0 rgba(244,166,193,0.55), -6px -6px 0 rgba(111,78,55,0.18)",
  },
  coffee: {
    surface:
      "from-[#f2e7de] via-[#d3b69d] to-[#b08c70] border-[#97745a]",
    glow:
      "0 0 8px #b08c70, 8px 8px 0 rgba(176,140,112,0.55), -6px -6px 0 rgba(244,166,193,0.2)",
  },
};

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.2, 0.715, 0.205, 0.99] },
  },
};

const keyVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 320, damping: 22 },
  },
};

export default function InteractiveMenu() {
  const [activeIndex, setActiveIndex] = useState(null);
  const sectionRef = useRef(null);
  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);
  const springX = useSpring(cursorX, { stiffness: 500, damping: 40 });
  const springY = useSpring(cursorY, { stiffness: 500, damping: 40 });

  const handlePointerMove = (event) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    cursorX.set(event.clientX - rect.left);
    cursorY.set(event.clientY - rect.top);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#D6D6D6] to-[var(--paper)] px-5 pb-20 pt-28 sm:px-10 sm:pt-32"
    >
      <span className="absolute left-5 top-8 z-10 text-sm font-semibold tracking-tight text-[var(--ink)] sm:left-10 sm:top-10">
        Josefa.
      </span>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[42%] h-[clamp(260px,42vw,440px)] w-[clamp(260px,42vw,440px)] -translate-x-1/2 -translate-y-1/2">
          <motion.img
            src={heroImage}
            alt=""
            animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-full object-contain opacity-90 drop-shadow-[0_30px_50px_rgba(111,78,55,0.25)]"
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent via-[var(--paper)]/60 to-[var(--paper)]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center">
        <motion.span
          variants={reveal}
          initial="hidden"
          animate="visible"
          className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--coffee)]"
        >
          01 / Menú interactivo
        </motion.span>

        <motion.h1
          variants={reveal}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.1 }}
          className="mt-6 max-w-5xl text-center text-[clamp(3rem,8vw,7.5rem)] font-normal leading-[0.95] tracking-[-0.035em] text-[var(--ink)]"
        >
          Elige por dónde <span className="text-[var(--coffee)]">empezar.</span>
        </motion.h1>

        <motion.p
          variants={reveal}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
          className="mt-6 max-w-lg text-center text-base leading-relaxed tracking-[0.01em] text-[var(--ink)]/55 sm:text-lg"
        >
          Cinco teclas, cinco historias. Pulsa una y sigue el rastro.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } },
          }}
          className="mt-14 grid w-full max-w-4xl grid-cols-2 gap-5 sm:grid-cols-5 sm:gap-6"
        >
          {menuKeys.map((item, index) => {
            const tone = keyTones[item.tone];
            const isActive = activeIndex === index;
            return (
              <motion.a
                key={item.id}
                href={item.href}
                aria-label={`Ir a ${item.label}`}
                variants={keyVariants}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                onFocus={() => setActiveIndex(index)}
                onBlur={() => setActiveIndex(null)}
                whileHover={{ y: -8, boxShadow: tone.glow }}
                whileTap={{
                  y: 6,
                  scale: 0.97,
                  boxShadow: "0 2px 0 rgba(15,15,15,0.18)",
                }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                className={`group relative flex aspect-square flex-col justify-between rounded-[22.4%] border bg-gradient-to-br p-4 shadow-[0_8px_0_rgba(15,15,15,0.16),0_18px_30px_rgba(15,15,15,0.12),inset_0_2px_6px_rgba(255,255,255,0.7)] cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--coffee)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--paper)] sm:p-5 ${tone.surface}`}
              >
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: isActive ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  style={{ boxShadow: tone.glow }}
                  className="pointer-events-none absolute -inset-2 rounded-[26%]"
                />
                <span className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[var(--ink)]/45">
                  {String(item.id).padStart(2, "0")}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                </span>
                <span className="relative z-10 text-[13px] font-semibold leading-tight tracking-tight text-[var(--ink)] sm:text-[15px]">
                  {item.label}
                </span>
              </motion.a>
            );
          })}
        </motion.div>

        <div className="relative z-10 mt-12 h-7 text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={activeIndex ?? "idle"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="text-sm font-medium tracking-[0.02em] text-[var(--ink)]/70 sm:text-base"
            >
              {activeIndex === null ? (
                "Pasa el cursor y pulsa una tecla para explorar"
              ) : (
                <>
                  {menuKeys[activeIndex].label} —{" "}
                  <span className="text-[var(--ink)]/40">
                    {menuKeys[activeIndex].detail}
                  </span>
                </>
              )}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        style={{ x: springX, y: springY }}
        className="pointer-events-none absolute left-0 top-0 z-30 hidden lg:block"
      >
        <motion.span
          animate={{
            opacity: activeIndex === null ? 0 : 1,
            scale: activeIndex === null ? 0.6 : 1,
          }}
          transition={{ duration: 0.2 }}
          className="absolute left-4 top-4 whitespace-nowrap rounded-xl bg-[var(--ink)] px-3 py-2 text-[11px] font-medium tracking-wide text-[var(--paper)] shadow-lg"
        >
          Explorar
        </motion.span>
      </motion.div>
    </section>
  );
}

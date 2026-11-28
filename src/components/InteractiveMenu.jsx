import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, GraduationCap, Award, Trophy, Cpu } from "lucide-react";
import codigoImage from "../assets/codigo.png";

const menuKeys = [
  {
    id: 1,
    label: "Proyectos",
    href: "#proyectos",
    detail: "Trabajo seleccionado y casos destacados.",
    image: codigoImage,
    mode: "photo",
    bgColor: "#F9D6E2",
    baseColor: "#D982A0",
    tint: "#F4A6C1",
  },
  {
    id: 2,
    label: "Estudios",
    href: "#estudios",
    detail: "Formación académica y especialidades.",
    tone: "pink",
    icon: GraduationCap,
  },
  {
    id: 3,
    label: "Certificaciones",
    href: "#certificaciones",
    detail: "Cursos y credenciales obtenidas.",
    tone: "coffee",
    icon: Award,
  },
  {
    id: 4,
    label: "Logros",
    href: "#logros",
    detail: "Hitos, reconocimientos y métricas.",
    tone: "mint",
    icon: Trophy,
  },
  {
    id: 5,
    label: "Tecnología",
    href: "#stack",
    detail: "Stack, herramientas y flujo de trabajo.",
    tone: "pink",
    icon: Cpu,
  },
];

// Cada tono tiene: carcasa inferior (base), domo inflado (cap) y resplandor de sombra
const butterTones = {
  mint: {
    base: "bg-[#79ab80]",
    capBg:
      "radial-gradient(120% 100% at 30% 15%, #ffffff 0%, #dcf5df 28%, #a6d8ad 75%, #84bd8c 100%)",
    capShadow:
      "inset 0 3px 4px rgba(255,255,255,0.95), inset 0 -8px 14px rgba(64,117,72,0.45), inset 0 -2px 5px rgba(255,255,255,0.7)",
    ambientGlow: "rgba(132, 189, 140, 0.55)",
    iconBg: "bg-white/60 text-[#2b5431]",
  },
  pink: {
    base: "bg-[#c96a8b]",
    capBg:
      "radial-gradient(120% 100% at 30% 15%, #ffffff 0%, #fde1eb 28%, #f29ab9 75%, #df7a9e 100%)",
    capShadow:
      "inset 0 3px 4px rgba(255,255,255,0.95), inset 0 -8px 14px rgba(168,61,99,0.45), inset 0 -2px 5px rgba(255,255,255,0.7)",
    ambientGlow: "rgba(223, 122, 158, 0.55)",
    iconBg: "bg-white/60 text-[#7d2444]",
  },
  coffee: {
    base: "bg-[#87644b]",
    capBg:
      "radial-gradient(120% 100% at 30% 15%, #fffaf6 0%, #edd9c8 28%, #c7a285 75%, #a88062 100%)",
    capShadow:
      "inset 0 3px 4px rgba(255,255,255,0.9), inset 0 -8px 14px rgba(99,66,42,0.5), inset 0 -2px 5px rgba(255,255,255,0.55)",
    ambientGlow: "rgba(168, 128, 98, 0.55)",
    iconBg: "bg-white/55 text-[#4a3120]",
  },
};

function withAlpha(hex, alpha) {
  const value = hex.replace("#", "");
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function ButterBubbleKey({ item, index, onActiveChange }) {
  const keyRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [glare, setGlare] = useState({ x: 35, y: 20 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), {
    stiffness: 320,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 320,
    damping: 20,
  });

  const photoMode = item.mode === "photo";
  const tone = butterTones[item.tone] ?? butterTones.pink;
  const Icon = item.icon;
  const baseClass = photoMode ? "" : tone.base;
  const baseStyle = photoMode ? { backgroundColor: item.baseColor } : undefined;
  const capBg = photoMode
    ? `radial-gradient(120% 100% at 30% 15%, #ffffff 0%, ${item.bgColor} 32%, ${item.tint} 100%)`
    : tone.capBg;
  const capShadow = photoMode
    ? `inset 0 3px 4px rgba(255,255,255,0.95), inset 0 -8px 14px ${withAlpha(item.baseColor, 0.5)}, inset 0 -2px 5px rgba(255,255,255,0.7)`
    : tone.capShadow;
  const ambientGlow = photoMode
    ? withAlpha(item.tint, 0.55)
    : tone.ambientGlow;

  const handleMouseMove = (e) => {
    const rect = keyRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    setGlare({ x: px * 100, y: py * 100 });
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setGlare({ x: 35, y: 20 });
    setHovered(false);
    setPressed(false);
    onActiveChange(null);
  };

  return (
    <motion.a
      ref={keyRef}
      href={item.href}
      aria-label={`Ir a ${item.label}`}
      initial={{ opacity: 0, y: 36, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 280,
        damping: 20,
        delay: 0.18 + index * 0.07,
      }}
      onMouseEnter={() => {
        setHovered(true);
        onActiveChange(index);
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleLeave}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onFocus={() => onActiveChange(index)}
      onBlur={() => onActiveChange(null)}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      className="group relative block aspect-square cursor-pointer select-none focus-visible:outline-none"
    >
      {/* Sombra difusa de color proyectada en la mesa */}
      <motion.span
        aria-hidden="true"
        animate={{
          opacity: pressed ? 0.35 : hovered ? 0.9 : 0.55,
          scale: pressed ? 0.92 : hovered ? 1.04 : 0.96,
          y: pressed ? 4 : hovered ? 16 : 10,
        }}
        transition={{ type: "spring", stiffness: 360, damping: 22 }}
        style={{ background: ambientGlow }}
        className="pointer-events-none absolute inset-x-3 bottom-0 h-10 rounded-full blur-xl"
      />

      {/* Base extruida (el cuerpo sólido de la tecla) */}
      <span
        aria-hidden="true"
        style={baseStyle}
        className={`absolute inset-0 translate-y-[9px] rounded-[28%] shadow-[0_10px_20px_rgba(0,0,0,0.16)] ${baseClass}`}
      />

      {/* Tapa superior inflada tipo burbuja glossy (la que se hunde y rebota) */}
      <motion.div
        animate={{
          y: pressed ? 8 : hovered ? -6 : 0,
          scaleX: pressed ? 1.03 : 1,
          scaleY: pressed ? 0.96 : 1,
        }}
        transition={{ type: "spring", stiffness: 520, damping: 24 }}
        style={{
          background: capBg,
          boxShadow: capShadow,
        }}
        className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28%] border border-white/85 p-4 sm:p-5"
      >
        {photoMode && (
          <>
            <img
              src={item.image}
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          </>
        )}

        {/* Capa 1: Reflejo curvo de domo cristalino arriba */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[10%] top-[5%] h-[38%] w-[80%] rounded-[100%] bg-gradient-to-b from-white/95 via-white/40 to-transparent blur-[0.5px]"
        />

        {/* Capa 2: Destello especular móvil que sigue el cursor */}
        <span
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle 80px at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.75), transparent 70%)`,
          }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        />

        {/* Capa 3: Luz rebotada en el borde inferior (efecto volumen 3D) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[18%] bottom-[5%] h-[10%] rounded-full bg-white/55 blur-[3px]"
        />

        {/* Fila superior: Ícono estilo dije + flecha */}
        <div className="relative z-10 flex items-start justify-between">
          {photoMode ? (
            <span className="h-9 w-9" />
          ) : (
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-2xl shadow-[inset_0_2px_4px_rgba(255,255,255,0.9),0_3px_8px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${tone.iconBg}`}
            >
              <Icon className="h-4 w-4" />
            </span>
          )}

          <ArrowUpRight className="h-4 w-4 text-neutral-800/45 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-900" />
        </div>

        {/* Fila inferior: Número + Etiqueta */}
        <div className="relative z-10">
          <span className="block font-mono text-[10px] tracking-[0.18em] text-neutral-900/45">
            {String(item.id).padStart(2, "0")}
          </span>
          <span className="block text-[14px] font-bold leading-tight tracking-tight text-neutral-900 sm:text-[15px]">
            {item.label}
          </span>
        </div>
      </motion.div>
    </motion.a>
  );
}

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
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#DFDFDF] to-[var(--paper,#F4F4F2)] px-5 pb-20 pt-28 sm:px-10 sm:pt-32"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.2, 0.715, 0.205, 0.99] }}
          className="mt-6 max-w-5xl text-center text-[clamp(3rem,8vw,7.5rem)] font-normal leading-[0.95] tracking-[-0.035em] text-[var(--ink,#161616)]"
        >
          Elige por dónde{" "}
          <span className="text-[var(--coffee,#8C6245)]">empezar.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="mt-6 max-w-lg text-center text-base leading-relaxed text-neutral-600 sm:text-lg"
        >
          Cinco teclas, cinco historias. Pulsa una y sigue el rastro.
        </motion.p>

        {/* Grid de 5 teclas-burbuja */}
        <div className="mt-14 grid w-full max-w-4xl grid-cols-2 gap-6 sm:grid-cols-5 sm:gap-7">
          {menuKeys.map((item, index) => (
            <ButterBubbleKey
              key={item.id}
              item={item}
              index={index}
              onActiveChange={setActiveIndex}
            />
          ))}
        </div>

        {/* Descripción dinámica inferior */}
        <div className="relative z-10 mt-14 h-7 text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={activeIndex ?? "idle"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="text-sm font-medium text-neutral-700 sm:text-base"
            >
              {activeIndex === null ? (
                "Pasa el cursor y pulsa una tecla para explorar"
              ) : (
                <>
                  {menuKeys[activeIndex].label} —{" "}
                  <span className="text-neutral-400">
                    {menuKeys[activeIndex].detail}
                  </span>
                </>
              )}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Etiqueta "Explorar" que sigue el cursor */}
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
          className="absolute left-5 top-5 whitespace-nowrap rounded-full bg-[var(--ink,#161616)] px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-white shadow-lg"
        >
          Explorar
        </motion.span>
      </motion.div>
    </section>
  );
}
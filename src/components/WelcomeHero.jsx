import { motion } from "framer-motion";
import { Sparkles, ChevronDown } from "lucide-react";

const sparkles = [
  { top: "18%", left: "22%", size: 18, delay: 0, duration: 3.4 },
  { top: "28%", right: "20%", size: 22, delay: 0.9, duration: 4.1 },
  { bottom: "26%", left: "16%", size: 14, delay: 1.5, duration: 3.8 },
  { bottom: "22%", right: "26%", size: 16, delay: 0.4, duration: 3.2 },
  { top: "45%", left: "78%", size: 12, delay: 1.9, duration: 4.4 },
];

export default function WelcomeHero({ isEntered, onEnter }) {
  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[var(--accent)]/35 via-[var(--surface)] to-[var(--accent)]/30 px-4 text-center sm:px-6">
      {/* Destellos difusos de fondo (efecto aurora / luz suave) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 45, -20, 0],
            y: [0, -35, 25, 0],
            scale: [1, 1.18, 0.95, 1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-24 -top-24 h-[460px] w-[460px] rounded-full bg-[var(--accent)] opacity-60 blur-[110px]"
        />

        <motion.div
          animate={{
            x: [0, -50, 25, 0],
            y: [0, 40, -20, 0],
            scale: [1, 1.15, 0.92, 1],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-28 -right-24 h-[500px] w-[500px] rounded-full bg-[var(--accent)] opacity-50 blur-[120px]"
        />

        {/* Destello central cálido */}
        <motion.div
          animate={{
            opacity: [0.35, 0.65, 0.35],
            scale: [0.95, 1.1, 0.95],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-1/2 h-[320px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[var(--accent)]/70 via-[var(--surface)]/80 to-[var(--accent)]/70 blur-[90px]"
        />

        {/* Pequeños destellos centelleantes */}
        {sparkles.map((sp, i) => (
          <motion.span
            key={i}
            style={{
              top: sp.top,
              left: sp.left,
              right: sp.right,
              bottom: sp.bottom,
            }}
            animate={{
              opacity: [0.15, 0.9, 0.15],
              scale: [0.6, 1.15, 0.6],
              rotate: [0, 45, 0],
            }}
            transition={{
              duration: sp.duration,
              delay: sp.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute text-[var(--surface)] drop-shadow-[0_0_10px_rgba(247,202,201,0.95)]"
          >
            <svg width={sp.size} height={sp.size} viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
            </svg>
          </motion.span>
        ))}
      </div>

      {/* Título principal en Pinyon Script */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-5xl"
      >
        <h1
          style={{ fontFamily: "'Pinyon Script', cursive" }}
          className="break-words text-[clamp(2.6rem,9.5vw,8rem)] font-normal leading-[1.15] text-[var(--ink)] drop-shadow-[0_2px_18px_rgba(247,202,201,0.7)]"
        >
          Bienvenido a mi{" "}
          <motion.button
            type="button"
            onClick={onEnter}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 18 }}
            className="group relative inline-block cursor-pointer bg-transparent px-2 text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]/30 focus-visible:rounded-2xl"
          >
            {/* Halo luminoso suave al pasar el mouse sobre 'portafolio' */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-3 inset-y-2 -z-10 rounded-full bg-[var(--surface)]/65 opacity-60 blur-xl transition-opacity duration-300 group-hover:opacity-100"
            />
            <span className="relative">portafolio</span>

            {/* Línea sutil animada debajo de la palabra interactiva */}
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0.4, opacity: 0.5 }}
              animate={{ scaleX: isEntered ? 1 : [0.45, 0.95, 0.45], opacity: [0.45, 0.9, 0.45] }}
              transition={{ duration: 3, repeat: isEntered ? 0 : Infinity, ease: "easeInOut" }}
              className="absolute bottom-2 left-2 right-2 h-[2px] origin-center rounded-full bg-gradient-to-r from-[var(--accent)] via-[var(--ink)]/60 to-[var(--surface)]"
            />
          </motion.button>
        </h1>

        {/* Indicación sutil para guiar al visitante */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-2 text-center text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink)]/55 sm:text-xs sm:tracking-[0.25em]"
        >
          {!isEntered ? (
            <>
              <Sparkles className="h-3.5 w-3.5 text-[var(--ink)]/45" />
              <span>Haz clic en &ldquo;portafolio&rdquo; para comenzar</span>
            </>
          ) : (
            <motion.a
              href="#sobre-mi"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex items-center gap-1.5 text-[var(--ink)]/60 hover:text-[var(--ink)]"
            >
              <span>Desliza para explorar</span>
              <ChevronDown className="h-4 w-4" />
            </motion.a>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}

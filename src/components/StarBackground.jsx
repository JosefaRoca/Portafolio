import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const stars = [
  { id: 1, top: "6%", left: "8%", size: 22, color: "#8A9A5B", duration: 3.2, delay: 0.1, type: "sparkle" },
  { id: 2, top: "14%", left: "22%", size: 8, color: "#F7CAC9", duration: 3.8, delay: 0.9, type: "dot" },
  { id: 3, top: "10%", left: "44%", size: 18, color: "#52352D", duration: 3.5, delay: 0.4, type: "sparkle" },
  { id: 4, top: "16%", left: "70%", size: 26, color: "#F7CAC9", duration: 4.0, delay: 1.4, type: "sparkle" },
  { id: 5, top: "8%", left: "89%", size: 16, color: "#8A9A5B", duration: 3.0, delay: 0.3, type: "sparkle" },
  { id: 6, top: "25%", left: "12%", size: 10, color: "#52352D", duration: 4.1, delay: 1.7, type: "dot" },
  { id: 7, top: "28%", left: "34%", size: 20, color: "#8A9A5B", duration: 3.4, delay: 0.7, type: "sparkle" },
  { id: 8, top: "23%", left: "58%", size: 7, color: "#52352D", duration: 2.9, delay: 1.2, type: "dot" },
  { id: 9, top: "30%", left: "82%", size: 24, color: "#8A9A5B", duration: 3.9, delay: 0.2, type: "sparkle" },
  { id: 10, top: "40%", left: "5%", size: 24, color: "#F7CAC9", duration: 4.2, delay: 1.0, type: "sparkle" },
  { id: 11, top: "46%", left: "20%", size: 9, color: "#8A9A5B", duration: 3.3, delay: 1.9, type: "dot" },
  { id: 12, top: "42%", left: "50%", size: 18, color: "#F7CAC9", duration: 3.7, delay: 0.6, type: "sparkle" },
  { id: 13, top: "49%", left: "75%", size: 10, color: "#52352D", duration: 3.1, delay: 1.5, type: "dot" },
  { id: 14, top: "44%", left: "93%", size: 22, color: "#F7CAC9", duration: 4.0, delay: 0.5, type: "sparkle" },
  { id: 15, top: "58%", left: "10%", size: 18, color: "#52352D", duration: 3.6, delay: 1.1, type: "sparkle" },
  { id: 16, top: "63%", left: "29%", size: 24, color: "#F7CAC9", duration: 4.3, delay: 0.2, type: "sparkle" },
  { id: 17, top: "57%", left: "63%", size: 20, color: "#8A9A5B", duration: 3.4, delay: 1.8, type: "sparkle" },
  { id: 18, top: "65%", left: "87%", size: 9, color: "#8A9A5B", duration: 3.0, delay: 0.7, type: "dot" },
  { id: 19, top: "74%", left: "7%", size: 22, color: "#8A9A5B", duration: 3.9, delay: 1.3, type: "sparkle" },
  { id: 20, top: "80%", left: "23%", size: 8, color: "#F7CAC9", duration: 3.2, delay: 0.4, type: "dot" },
  { id: 21, top: "73%", left: "46%", size: 22, color: "#52352D", duration: 4.1, delay: 2.0, type: "sparkle" },
  { id: 22, top: "82%", left: "69%", size: 18, color: "#F7CAC9", duration: 3.5, delay: 0.8, type: "sparkle" },
  { id: 23, top: "77%", left: "91%", size: 10, color: "#52352D", duration: 3.3, delay: 1.4, type: "dot" },
  { id: 24, top: "90%", left: "15%", size: 24, color: "#F7CAC9", duration: 4.0, delay: 0.5, type: "sparkle" },
  { id: 25, top: "92%", left: "40%", size: 9, color: "#8A9A5B", duration: 3.1, delay: 1.8, type: "dot" },
  { id: 26, top: "88%", left: "61%", size: 20, color: "#8A9A5B", duration: 3.7, delay: 0.9, type: "sparkle" },
  { id: 27, top: "93%", left: "84%", size: 22, color: "#52352D", duration: 4.2, delay: 1.1, type: "sparkle" },
];

const shootingStars = [
  { id: "s1", top: "14%", left: "10%", delay: 1, repeatDelay: 7, color: "#8A9A5B" },
  { id: "s2", top: "36%", left: "45%", delay: 4.5, repeatDelay: 9, color: "#F7CAC9" },
  { id: "s3", top: "64%", left: "20%", delay: 8, repeatDelay: 10, color: "#52352D" },
];

export default function StarBackground() {
  const reduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches,
  );
  const [travel, setTravel] = useState(() =>
    typeof window !== "undefined" ? Math.min(260, window.innerWidth * 0.55) : 260,
  );

  useEffect(() => {
    const mobileMedia = window.matchMedia("(max-width: 639px)");
    const handleMobile = (event) => setIsMobile(event.matches);
    const handleResize = () => setTravel(Math.min(260, window.innerWidth * 0.55));

    mobileMedia.addEventListener("change", handleMobile);
    window.addEventListener("resize", handleResize);

    return () => {
      mobileMedia.removeEventListener("change", handleMobile);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const visibleStars = isMobile ? stars.filter((star) => star.id % 2 === 0) : stars;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    >
      {/* Estrellas y destellos flotantes */}
      {visibleStars.map((star) => (
        <motion.span
          key={star.id}
          style={{
            top: star.top,
            left: star.left,
            color: star.color,
            filter: `drop-shadow(0 0 8px ${star.color}88)`,
          }}
          animate={
            reduceMotion
              ? undefined
              : {
                  opacity: [0.35, 1, 0.35],
                  scale: [0.7, 1.35, 0.7],
                  y: [0, -18, 0],
                  rotate: star.type === "sparkle" ? [0, 45, 0] : 0,
                }
          }
          transition={
            reduceMotion
              ? undefined
              : {
                  duration: star.duration,
                  delay: star.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          className="absolute"
        >
          {star.type === "sparkle" ? (
            <svg
              width={star.size}
              height={star.size}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
            </svg>
          ) : (
            <span
              style={{ width: star.size, height: star.size }}
              className="block rounded-full bg-current"
            />
          )}
        </motion.span>
      ))}

      {/* Estrellas fugaces suaves */}
      {!reduceMotion && shootingStars.map((comet) => (
        <motion.div
          key={comet.id}
          style={{ top: comet.top, left: comet.left }}
          initial={{ x: 0, y: 0, opacity: 0, scaleX: 0.4 }}
          animate={{
            x: [0, travel],
            y: [0, 120],
            opacity: [0, 0.9, 0],
            scaleX: [0.4, 1.2, 0.2],
          }}
          transition={{
            duration: 1.3,
            delay: comet.delay,
            repeat: Infinity,
            repeatDelay: comet.repeatDelay,
            ease: "easeOut",
          }}
          className="absolute h-[2px] w-16 rotate-[25deg] rounded-full sm:w-28"
        >
          <div
            style={{
              background: `linear-gradient(90deg, transparent 0%, ${comet.color} 75%, #F7CAC9 100%)`,
            }}
            className="h-full w-full rounded-full"
          />
        </motion.div>
      ))}
    </div>
  );
}
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import StarBackground from "./components/StarBackground";
import WelcomeHero from "./components/WelcomeHero";
import PersonalHeader from "./components/PersonalHeader";
import ProjectsSection from "./components/ProjectsSection";
import CredentialsSection from "./components/CredentialsSection";
import StackAndContact from "./components/StackAndContact";

export default function App() {
  const [isEntered, setIsEntered] = useState(false);

  const handleEnterPortfolio = () => {
    setIsEntered(true);

    setTimeout(() => {
      document.getElementById("sobre-mi")?.scrollIntoView({ behavior: "smooth" });
    }, 220);
  };

  return (
    /* Fondo degradado con tu paleta (#544915 y #EBC2B9) */
<div className="fondo-paleta relative min-h-screen selection:bg-[var(--pink,#ebc2b9)] selection:text-[var(--coffee,#544915)]">      {/* Animación de estrellas fija en toda la página */}
      <StarBackground />

      {/* El Navbar aparece solo al hacer clic en 'portafolio' */}
      <AnimatePresence>
        {isEntered && (
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-50"
          >
            <Navbar />
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10">
        <WelcomeHero isEntered={isEntered} onEnter={handleEnterPortfolio} />

        {/* Header personal + todas tus secciones se muestran después del clic */}
        <AnimatePresence>
          {isEntered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7 }}
            >
              <PersonalHeader />
              <ProjectsSection />
              <CredentialsSection />
              <StackAndContact />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
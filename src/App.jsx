import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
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
    <div className="min-h-screen bg-gradient-to-b from-[var(--mint-soft)] via-[var(--paper)] to-[var(--pink-soft)] selection:bg-[var(--mint)] selection:text-[var(--ink)]">
      {/* El Navbar aparece solo al hacer clic en 'portafolio' */}
      <AnimatePresence>
        {isEntered && (
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <Navbar />
          </motion.div>
        )}
      </AnimatePresence>

      <main>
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
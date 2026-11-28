import Navbar from "./components/Navbar";
import HeroTimeline from "./components/HeroTimeline";

export default function App() {
  return (
    <div className="min-h-screen bg-[#EAEAEA] selection:bg-neutral-900 selection:text-white">
      <Navbar />
      <main>
        <HeroTimeline />
        {/* Aquí agregaremos tus secciones de Estudios, Certificaciones y Logros */}
      </main>
    </div>
  );
}
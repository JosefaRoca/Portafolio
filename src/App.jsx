import Navbar from "./components/Navbar";
import HeroTimeline from "./components/HeroTimeline";
import ProjectsSection from "./components/ProjectsSection";
import CredentialsSection from "./components/CredentialsSection";
import StackAndContact from "./components/StackAndContact";

export default function App() {
  return (
    <div className="min-h-screen bg-[#EAEAEA] selection:bg-neutral-900 selection:text-white">
      <Navbar />
      <main>
        <HeroTimeline />
        <ProjectsSection />
        <CredentialsSection />
        <StackAndContact />
      </main>
    </div>
  );
}
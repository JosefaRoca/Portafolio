import TopActions from "./components/TopActions";
import InteractiveMenu from "./components/InteractiveMenu";
import ProjectsSection from "./components/ProjectsSection";
import CredentialsSection from "./components/CredentialsSection";
import StackAndContact from "./components/StackAndContact";

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--paper)] selection:bg-[var(--mint)] selection:text-[var(--ink)]">
      <TopActions />
      <main>
        <InteractiveMenu />
        <ProjectsSection />
        <CredentialsSection />
        <StackAndContact />
      </main>
    </div>
  );
}
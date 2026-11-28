import { GithubIcon } from "./BrandIcons";

export default function TopActions() {
  return (
    <div className="fixed top-5 right-6 z-50 flex items-center gap-2 bg-[rgba(250,250,250,0.85)] backdrop-blur-md border border-[var(--coffee)]/10 shadow-sm rounded-full p-1.5 pl-4">
      <a
        href="https://github.com/JosefaRoca/"
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-1.5 text-sm font-medium text-[var(--ink)]/70 hover:text-[var(--coffee)] pr-2 transition-colors"
      >
        <GithubIcon className="w-4 h-4" />
        <span className="hidden sm:inline">GitHub</span>
      </a>

      <a
        href="#contacto"
        className="bg-[var(--ink)] hover:bg-[var(--coffee)] text-[var(--paper)] text-sm font-medium px-4 py-2 rounded-full transition-colors active:scale-95"
      >
        Contactar
      </a>
    </div>
  );
}

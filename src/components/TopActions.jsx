import { GithubIcon } from "./BrandIcons";

export default function TopActions() {
  return (
    <div className="fixed right-6 top-5 z-50 flex items-center gap-2 rounded-full border border-[var(--mint)]/40 bg-white/85 p-1.5 pl-4 shadow-sm backdrop-blur-md">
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
        className="rounded-full bg-gradient-to-r from-[var(--mint)] to-[var(--pink)] px-4 py-2 text-sm font-medium text-[var(--ink)] transition-colors active:scale-95 hover:opacity-90"
      >
        Contactar
      </a>
    </div>
  );
}

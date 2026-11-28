import { GithubIcon } from "./BrandIcons";

export default function TopActions() {
  return (
    <div className="fixed top-5 right-6 z-50 flex items-center gap-2 bg-white/85 backdrop-blur-md border border-black/5 shadow-sm rounded-full p-1.5 pl-4">
      <a
        href="https://github.com/JosefaRoca/"
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-1.5 text-sm font-medium text-neutral-700 hover:text-black pr-2 transition-colors"
      >
        <GithubIcon className="w-4 h-4" />
        <span className="hidden sm:inline">GitHub</span>
      </a>

      <a
        href="#contacto"
        className="bg-[#181818] hover:bg-black text-white text-sm font-medium px-4 py-2 rounded-full transition-transform active:scale-95"
      >
        Contactar
      </a>
    </div>
  );
}

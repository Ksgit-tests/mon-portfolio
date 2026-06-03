function Header() {
  return (
    <header className="fixed top-0 w-full bg-[#0d1117] border-b border-slate-800 z-50">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo / Nom */}
        <span className="text-white font-bold text-xl">Hector</span>

        {/* Liens de navigation */}
        <ul className="flex gap-8 list-none">
          <li>
            <a
              href="#about"
              className="text-slate-400 hover:text-white transition-colors"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#skills"
              className="text-slate-400 hover:text-white transition-colors"
            >
              Skills
            </a>
          </li>
          <li>
            <a
              href="#projects"
              className="text-slate-400 hover:text-white transition-colors"
            >
              Projects
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="text-slate-400 hover:text-white transition-colors"
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;

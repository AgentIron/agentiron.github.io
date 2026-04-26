import LogoMark from '../components/LogoMark';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-void/80 backdrop-blur-md border-b border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <LogoMark className="w-8 h-8 text-amber transition-transform duration-300 group-hover:scale-110" />
          <span className="font-sans font-bold text-lg text-warm-white tracking-tight">
            AgentIron
          </span>
        </a>

        {/* Nav Links */}
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/AgentIron"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm text-muted-gray hover:text-warm-white transition-colors duration-300"
          >
            GitHub
          </a>
          <a
            href="#"
            className="font-mono text-sm text-muted-gray hover:text-warm-white transition-colors duration-300 flex items-center gap-2"
          >
            Docs
            <span className="px-2 py-0.5 text-[10px] font-mono bg-surface border border-white/10 rounded text-muted-gray">
              soon
            </span>
          </a>
          <a
            href="#"
            className="font-mono text-sm text-muted-gray hover:text-warm-white transition-colors duration-300 flex items-center gap-2"
          >
            Download
            <span className="px-2 py-0.5 text-[10px] font-mono bg-surface border border-white/10 rounded text-muted-gray">
              soon
            </span>
          </a>
        </div>
      </div>
    </nav>
  );
}

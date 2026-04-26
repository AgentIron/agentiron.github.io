import ScrollReveal from '../components/ScrollReveal';

export default function FooterSection() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] py-16">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            {/* Left */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="font-sans font-bold text-xl text-warm-white tracking-tight">
                  AgentIron
                </span>
              </div>
              <p className="font-sans text-sm text-muted-gray max-w-sm">
                Built to work, not just chat. An open-source agent harness for coding and computer automation.
              </p>
            </div>

            {/* Center: Links */}
            <div className="flex items-center gap-8">
              <a
                href="https://github.com/AgentIron"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm text-muted-gray hover:text-warm-white transition-colors duration-300"
              >
                GitHub
              </a>
              <span className="font-mono text-sm text-muted-gray/50">Docs — soon</span>
              <span className="font-mono text-sm text-muted-gray/50">Download — soon</span>
            </div>

            {/* Right: Badges */}
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface border border-white/[0.08] rounded-md font-mono text-xs text-muted-gray">
                <svg className="w-3.5 h-3.5 text-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                MIT License
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface border border-white/[0.08] rounded-md font-mono text-xs text-muted-gray">
                <svg className="w-3.5 h-3.5 text-orange-500" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22c-5.523 0-10-4.477-10-10S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
                Built with Rust
              </span>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-mono text-xs text-muted-gray/50">
              &copy; 2026 AgentIron. Open source forever.
            </p>
            <p className="font-mono text-xs text-muted-gray/50">
              Made by hackers, for hackers.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}

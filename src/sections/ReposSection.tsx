import ScrollReveal from '../components/ScrollReveal';

const repos = [
  {
    name: 'AgentIron',
    description: 'Main repository and CLI. The entry point for running AgentIron on your machine.',
    lang: 'Rust',
    langColor: '#DEA584',
    stars: '—',
    href: 'https://github.com/AgentIron',
  },
  {
    name: 'iron-core',
    description: 'Core agent harness implementation. The engine that drives tool usage and automation.',
    lang: 'Rust',
    langColor: '#DEA584',
    stars: '—',
    href: 'https://github.com/AgentIron',
  },
  {
    name: 'iron-providers',
    description: 'Provider integrations for LLM backends. Connect your preferred model or API.',
    lang: 'Rust',
    langColor: '#DEA584',
    stars: '—',
    href: 'https://github.com/AgentIron',
  },
];

export default function ReposSection() {
  return (
    <section className="relative z-10 py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <h2 className="font-sans font-bold text-3xl md:text-4xl text-warm-white mb-4 tracking-tight">
            GitHub Repositories
          </h2>
          <p className="font-sans text-base text-muted-gray mb-16 max-w-xl">
            Explore the codebase, open issues, and contribute. Every repo is MIT licensed.
          </p>
        </ScrollReveal>

        <ScrollReveal stagger={0.12} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-surface border border-white/[0.06] rounded-xl hover:border-amber/30 hover-lift flex flex-col h-full"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-muted-gray group-hover:text-amber transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span className="font-mono text-sm font-semibold text-warm-white">
                    {repo.name}
                  </span>
                </div>
                <svg
                  className="w-4 h-4 text-muted-gray group-hover:text-amber transition-colors duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </div>

              <p className="font-sans text-sm text-muted-gray mb-6 flex-grow leading-relaxed">
                {repo.description}
              </p>

              <div className="flex items-center gap-4 text-xs font-mono text-muted-gray">
                <span className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: repo.langColor }}
                  />
                  {repo.lang}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  {repo.stars}
                </span>
              </div>
            </a>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}

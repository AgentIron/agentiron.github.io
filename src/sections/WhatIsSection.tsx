import ScrollReveal from '../components/ScrollReveal';

export default function WhatIsSection() {
  return (
    <section className="relative z-10 py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal>
          <h2 className="font-sans font-bold text-3xl md:text-4xl text-warm-white mb-12 tracking-tight">
            What is AgentIron?
          </h2>

          <div className="space-y-6">
            <p className="font-sans text-lg md:text-xl text-muted-gray leading-relaxed">
              Most AI coding tools are <span className="text-warm-white font-medium">chat-first</span>. You type a question, get a suggestion, copy it, paste it, tweak it. It's a conversation that happens to involve code.
            </p>

            <p className="font-sans text-lg md:text-xl text-muted-gray leading-relaxed">
              AgentIron is <span className="text-amber font-medium">action-first</span>. It doesn't just suggest code — it uses your tools, runs commands, edits files, and automates your workflow. It operates directly on your computer like a skilled teammate who knows the codebase.
            </p>

            <p className="font-sans text-lg md:text-xl text-muted-gray leading-relaxed">
              Written in Rust for speed and reliability. Open source so you can inspect, contribute, or fork it. Free as in freedom, free as in beer.
            </p>
          </div>

          {/* Rust badge */}
          <div className="mt-10 inline-flex items-center gap-2 px-4 py-2 bg-surface border border-white/[0.08] rounded-lg">
            <svg className="w-5 h-5 text-orange-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22c-5.523 0-10-4.477-10-10S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
            <span className="font-mono text-sm text-muted-gray">Built with Rust</span>
            <span className="text-muted-gray">·</span>
            <span className="font-mono text-sm text-muted-gray">MIT Licensed</span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

import ScrollReveal from '../components/ScrollReveal';

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
      </svg>
    ),
    title: 'Tool-First Design',
    description:
      "Uses your existing tools — git, cargo, npm, ripgrep, whatever you use — rather than replacing them with its own abstractions.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    title: 'Built in Rust',
    description:
      'Fast, reliable, and memory-safe. Runs efficiently on your machine without spinning up containers or chewing through RAM.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
    title: 'Open Source',
    description:
      'Free as in freedom. Inspect the code, contribute, fork it, or self-host. No API keys, no usage limits, no vendor lock-in.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
      </svg>
    ),
    title: 'Real Automation',
    description:
      "Not a chat interface you copy-paste from. An agent that actually runs commands, edits files, and gets things done on your computer.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="relative z-10 py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <h2 className="font-sans font-bold text-3xl md:text-4xl text-warm-white mb-4 tracking-tight">
            Key Features
          </h2>
          <p className="font-sans text-base text-muted-gray mb-16 max-w-xl">
            Everything you need to automate your workflow without losing control.
          </p>
        </ScrollReveal>

        <ScrollReveal stagger={0.15} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-8 bg-surface border border-white/[0.06] rounded-xl hover:border-amber/30 hover-lift"
            >
              <div className="w-12 h-12 rounded-lg bg-amber/10 flex items-center justify-center text-amber mb-5 group-hover:bg-amber/20 transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="font-sans font-bold text-lg text-warm-white mb-3">
                {feature.title}
              </h3>
              <p className="font-sans text-sm text-muted-gray leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}

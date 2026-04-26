import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import LogoMark from '../components/LogoMark';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const tl = gsap.timeline({ delay: 0.2 });

    tl.from(section.querySelector('.hero-logo'), {
      scale: 0.8,
      opacity: 0,
      duration: 0.6,
      ease: 'back.out(1.7)',
    })
      .from(
        section.querySelector('.hero-title'),
        {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
        },
        '-=0.3'
      )
      .from(
        section.querySelector('.hero-tagline'),
        {
          y: 20,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.out',
        },
        '-=0.3'
      )
      .from(
        section.querySelector('.hero-desc'),
        {
          y: 15,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.out',
        },
        '-=0.2'
      )
      .from(
        section.querySelector('.hero-ctas'),
        {
          y: 15,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.out',
        },
        '-=0.2'
      );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center pt-16"
    >
      {/* Subtle animated gradient background */}
      <div className="absolute inset-0 bg-gradient-mesh animate-gradient-shift bg-[length:200%_200%]" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        {/* Logo Mark */}
        <div className="hero-logo mb-8 flex justify-center">
          <div className="w-20 h-20 rounded-2xl bg-surface border border-white/[0.08] flex items-center justify-center glow-amber">
            <LogoMark className="w-12 h-12 text-amber" />
          </div>
        </div>

        {/* Title */}
        <h1 className="hero-title font-sans font-black text-6xl md:text-7xl lg:text-8xl text-warm-white tracking-tight mb-4">
          Agent<span className="text-gradient-amber">Iron</span>
        </h1>

        {/* Tagline */}
        <p className="hero-tagline font-sans font-semibold text-xl md:text-2xl text-amber mb-6">
          Built to work, not just chat.
        </p>

        {/* Description */}
        <p className="hero-desc font-sans text-base md:text-lg text-muted-gray max-w-xl mx-auto mb-10 leading-relaxed">
          An open-source agent harness for coding and computer automation. Written in Rust. Free forever.
        </p>

        {/* CTAs */}
        <div className="hero-ctas flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://github.com/AgentIron"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-amber hover:bg-amber-light text-void font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-amber/20"
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            Star on GitHub
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-4 bg-surface border border-white/[0.08] text-warm-white font-semibold rounded-lg hover:bg-surface/80 hover:border-amber/30 transition-all duration-300"
          >
            Read the Docs
            <span className="px-2 py-0.5 text-[10px] font-mono bg-void border border-white/10 rounded text-muted-gray">
              soon
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

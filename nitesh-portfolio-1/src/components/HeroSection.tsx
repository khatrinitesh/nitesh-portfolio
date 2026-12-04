import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const fullGreeting = `Hi, I'm ${PORTFOLIO_DATA.name}`;
  const [typedText, setTypedText] = useState('');
  const [charIndex, setCharIndex] = useState(0);

  // Typewriter effect for primary headline
  useEffect(() => {
    if (charIndex >= fullGreeting.length) return;
    const timer = window.setTimeout(() => {
      setTypedText((prev) => prev + fullGreeting[charIndex]);
      setCharIndex((prev) => prev + 1);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [fullGreeting, charIndex]);

  // GSAP entrance, glow, float & pointer parallax
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gsap-reveal',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          delay: 0.12,
          ease: 'power3.out',
        },
      );

      gsap.to('.gsap-glow', {
        scale: 1.06,
        opacity: 0.78,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.gsap-float', {
        y: -10,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      const handlePointerMove = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to('.gsap-parallax', {
          x: nx * 18,
          y: ny * 14,
          duration: 0.8,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      };

      const handlePointerLeave = () => {
        gsap.to('.gsap-parallax', {
          x: 0,
          y: 0,
          duration: 1,
          ease: 'elastic.out(1, 0.5)',
        });
      };

      el.addEventListener('pointermove', handlePointerMove);
      el.addEventListener('pointerleave', handlePointerLeave);

      return () => {
        el.removeEventListener('pointermove', handlePointerMove);
        el.removeEventListener('pointerleave', handlePointerLeave);
      };
    }, el);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden bg-[#090b18]/45 px-6 pb-20 pt-28 text-white sm:pt-32"
    >
      {/* Ambient Radial Aura */}
      <div
        aria-hidden="true"
        className="gsap-glow pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_44%,_rgba(111,76,196,0.22),_transparent_46%),radial-gradient(ellipse_at_20%_80%,_rgba(40,118,157,0.14),_transparent_42%)]"
      />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          {/* Left Column: Typographic Hierarchy & Primary CTAs */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.14, delayChildren: 0.15 },
              },
            }}
            className="gsap-reveal relative z-10 max-w-3xl"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: { opacity: 1, y: 0 },
              }}
              className="mb-6 flex items-center gap-2.5 text-sm font-semibold tracking-wide text-violet-300"
            >
              <Sparkles size={16} aria-hidden="true" />
              <span>{PORTFOLIO_DATA.heroKicker}</span>
            </motion.div>

            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              className="min-h-[2.3em] font-poppins text-4xl font-bold leading-tight tracking-tight text-white [text-wrap:balance] sm:text-5xl md:text-6xl"
            >
              <span>{typedText}</span>
              <span
                aria-hidden="true"
                className="ml-1.5 inline-block h-[0.88em] w-[3px] translate-y-1 bg-violet-300"
              />
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0 },
              }}
              className="mt-4 max-w-2xl font-poppins text-lg leading-8 text-slate-200 sm:text-xl"
            >
              {PORTFOLIO_DATA.title}
            </motion.p>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0 },
              }}
              className="mt-4 max-w-xl font-poppins text-sm leading-7 text-slate-300 sm:text-base"
            >
              {PORTFOLIO_DATA.heroLead}
            </motion.p>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0 },
              }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18 }}
                onClick={scrollToContact}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-violet-400 px-6 py-3 font-poppins text-sm font-semibold text-[#100d20] whitespace-nowrap shrink-0 shadow-lg shadow-violet-500/20 transition-colors hover:bg-violet-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-200"
              >
                <span>Let&apos;s work together</span>
                <ArrowRight size={17} aria-hidden="true" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ x: 3 }}
                transition={{ duration: 0.18 }}
                onClick={scrollToProjects}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-[#141628]/70 px-6 py-3 font-poppins text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-colors hover:border-violet-300/60 hover:text-violet-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-200"
              >
                <span>Explore my work</span>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Column: Orbiting Portrait Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: 'easeOut' }}
            className="gsap-parallax relative mx-auto flex w-full max-w-md items-center justify-center lg:max-w-none"
          >
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
              className="absolute h-72 w-72 rounded-full border border-dashed border-violet-300/30 sm:h-96 sm:w-96"
            />
            <motion.div
              aria-hidden="true"
              animate={{ rotate: -360 }}
              transition={{ duration: 52, repeat: Infinity, ease: 'linear' }}
              className="absolute h-60 w-60 rounded-full border border-cyan-300/15 sm:h-[21rem] sm:w-[21rem]"
            />

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="gsap-float relative rounded-full bg-gradient-to-br from-violet-300 via-violet-500 to-cyan-300 p-[3px] shadow-[0_0_90px_rgba(139,92,246,0.28)]"
            >
              <ResilientImage
                src={PORTFOLIO_DATA.profileImage}
                alt={PORTFOLIO_DATA.name}
                loading="eager"
                className="h-56 w-56 rounded-full border-4 border-[#101020] object-cover sm:h-72 sm:w-72"
                fallbackText="NK"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.45 }}
              className="absolute bottom-2 left-0 rounded-2xl border border-white/15 bg-[#141628]/95 px-4 py-3 shadow-xl sm:bottom-6 sm:left-2"
            >
              <p className="font-poppins text-xs text-slate-400">
                Specializing in
              </p>
              <p className="mt-0.5 font-poppins text-sm font-semibold text-white">
                React · TypeScript · UI
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Full-Width Key Experience Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.45 }}
          className="mt-14 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-3"
        >
          <div className="rounded-2xl border border-white/10 bg-[#141628]/80 px-6 py-4">
            <p className="font-poppins text-2xl font-bold text-white tabular-nums sm:text-3xl">
              12+
            </p>
            <p className="mt-1 font-poppins text-xs font-medium text-slate-300">
              Years of experience
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#141628]/80 px-6 py-4">
            <p className="font-poppins text-2xl font-bold text-white tabular-nums sm:text-3xl">
              5+
            </p>
            <p className="mt-1 font-poppins text-xs font-medium text-slate-300">
              Years with Front-End &amp; React
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#141628]/80 px-6 py-4">
            <p className="font-poppins text-2xl font-bold text-white tabular-nums sm:text-3xl">
              {PORTFOLIO_DATA.projects.length}+
            </p>
            <p className="mt-1 font-poppins text-xs font-medium text-slate-300">
              Shipped Brand &amp; Enterprise Projects
            </p>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Down Affordance */}
      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0 }}
        onClick={scrollToProjects}
        aria-label="Scroll to Featured Projects"
        className="absolute bottom-5 left-1/2 hidden h-11 w-11 -translate-x-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#141628]/80 text-slate-200 transition-colors hover:border-violet-300/60 hover:text-violet-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-200 sm:flex"
      >
        <ArrowDown size={18} aria-hidden="true" />
      </motion.button>
    </section>
  );
}

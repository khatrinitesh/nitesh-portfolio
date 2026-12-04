import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: 'easeOut' as const },
  },
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative isolate overflow-hidden border-t border-white/5 bg-[#0d1726]/58 px-6 py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-10 sm:mb-12"
        >
          <div className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-violet-300 uppercase">
            <span className="h-px w-8 bg-violet-400" />
            <span>Tools of my trade</span>
          </div>
          <h2 className="font-poppins text-4xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
            Skills &amp; Technologies
          </h2>
          <p className="mt-4 max-w-2xl font-poppins leading-7 text-slate-300">
            Technologies and creative tools I use to bring ideas to life.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5"
        >
          {PORTFOLIO_DATA.skills.map((skill, index) => (
            <motion.article
              key={skill.name}
              variants={cardVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#141628]/88 p-5 shadow-[0_18px_50px_-36px_rgba(0,0,0,0.8)] transition-colors hover:border-violet-300/35 hover:bg-[#191b31]/95 hover:shadow-[0_24px_60px_-32px_rgba(109,76,195,0.28)] sm:p-6"
            >
              <span className="absolute right-4 top-4 font-poppins text-[11px] font-semibold tracking-[0.14em] text-violet-300/75 tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-300/10 bg-[#0d1020] p-3 transition-transform duration-200 group-hover:scale-105">
                <ResilientImage
                  src={skill.icon}
                  alt={skill.name}
                  ariaHidden
                  className={`h-full w-full object-contain ${
                    skill.invertDark ? 'brightness-0 invert' : ''
                  }`}
                  fallbackText={skill.name.slice(0, 2)}
                />
              </div>

              <h3 className="font-poppins text-sm font-bold leading-snug text-slate-100 transition-colors group-hover:text-violet-200 sm:text-base">
                {skill.name}
              </h3>

              {skill.level && (
                <p className="mt-2 font-poppins text-xs leading-5 text-slate-400">
                  {skill.level}
                </p>
              )}

              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-violet-400 to-cyan-300 transition-transform duration-300 group-hover:scale-x-100"
              />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

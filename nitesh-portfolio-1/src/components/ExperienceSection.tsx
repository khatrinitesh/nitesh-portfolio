import { motion } from 'motion/react';
import { ArrowUpRight, BriefcaseBusiness, CalendarDays } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative isolate overflow-hidden border-t border-white/5 bg-[#151226]/58 px-6 py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-violet-500/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -left-24 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-12"
        >
          <div className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-violet-300 uppercase">
            <span className="h-px w-8 bg-violet-400" />
            <span>My journey</span>
          </div>
          <h2 className="font-poppins text-4xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
            Work Experience
          </h2>
        </motion.div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-[19px] top-8 w-px bg-violet-300/25 sm:left-[23px]"
          />

          <div className="space-y-6 sm:space-y-8">
            {PORTFOLIO_DATA.experience.map((item, idx) => (
              <motion.article
                key={`${item.company}-${item.duration}`}
                initial={{ opacity: 0, x: -22 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(idx * 0.07, 0.35),
                  ease: 'easeOut',
                }}
                className="group relative pl-12 sm:pl-14"
              >
                <div className="absolute left-0 top-7 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#151226] bg-violet-500 text-white shadow-[0_0_24px_rgba(139,92,246,0.35)] sm:h-12 sm:w-12">
                  <BriefcaseBusiness size={17} aria-hidden="true" />
                </div>

                <div className="rounded-3xl border border-white/10 bg-[#141628]/88 p-5 shadow-[0_18px_50px_-36px_rgba(0,0,0,0.8)] transition duration-200 group-hover:-translate-y-1 group-hover:border-violet-300/30 group-hover:shadow-[0_24px_60px_-32px_rgba(109,76,195,0.28)] sm:p-7">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0d1020] p-2">
                      <ResilientImage
                        src={item.logo}
                        alt={`${item.company} logo`}
                        className="h-full w-full object-contain"
                        fallbackText={item.company.slice(0, 3)}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                        <div>
                          <h3 className="font-poppins text-lg font-bold leading-snug text-slate-100 sm:text-xl">
                            {item.role}
                          </h3>
                          <p className="mt-1 font-poppins font-medium text-violet-300">
                            {item.company}
                          </p>
                        </div>

                        <div className="inline-flex shrink-0 items-center gap-2 text-xs font-medium text-slate-300 tabular-nums whitespace-nowrap">
                          <CalendarDays
                            size={14}
                            className="text-violet-300"
                            aria-hidden="true"
                          />
                          <span>{item.duration}</span>
                        </div>
                      </div>

                      <p className="mt-4 font-poppins text-sm leading-7 text-slate-300">
                        {item.description}
                      </p>

                      {(item.projectName ||
                        item.projectLinks?.length ||
                        item.projectLink) && (
                        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4">
                          {item.projectName && (
                            <span className="text-xs font-semibold text-violet-200">
                              Project: {item.projectName}
                            </span>
                          )}

                          {item.projectLinks?.map((link) => (
                            <a
                              key={link.label}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-violet-300 transition-colors hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
                            >
                              <span>{link.label}</span>
                              <ArrowUpRight size={14} aria-hidden="true" />
                            </a>
                          ))}

                          {item.projectLink && (
                            <a
                              href={item.projectLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-violet-300 transition-colors hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
                            >
                              <span>Visit company</span>
                              <ArrowUpRight size={14} aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

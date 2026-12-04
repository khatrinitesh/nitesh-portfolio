import { useEffect, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

type FilterCategory = 'all' | ProjectItem['category'];

const FILTER_TABS: Array<{ id: FilterCategory; label: string }> = [
  { id: 'all', label: 'All Projects' },
  { id: 'typescript', label: 'TypeScript & React' },
  { id: 'react-next', label: 'React & Next.js' },
  { id: 'web-brand', label: 'Brand Microsites' },
];

const gridVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.05 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 26, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: 'easeOut' as const },
  },
};

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  const filteredProjects =
    activeFilter === 'all'
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const handleCardMouseMove = (e: MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = (y / rect.height - 0.5) * -6;
    const rotateY = (x / rect.width - 0.5) * 6;

    gsap.to(card, {
      rotateX,
      rotateY,
      y: -6,
      transformPerspective: 900,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });

    const img = card.querySelector('.project-card-image');
    if (img) {
      gsap.to(img, {
        scale: 1.07,
        x: (x / rect.width - 0.5) * 8,
        y: (y / rect.height - 0.5) * 8,
        duration: 0.4,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }

    const overlay = card.querySelector('.project-card-overlay');
    if (overlay) {
      gsap.to(overlay, {
        opacity: 0.78,
        duration: 0.28,
        overwrite: 'auto',
      });
    }
  };

  const handleCardMouseLeave = (e: MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      y: 0,
      duration: 0.65,
      ease: 'elastic.out(1, 0.55)',
      overwrite: 'auto',
    });

    const img = card.querySelector('.project-card-image');
    if (img) {
      gsap.to(img, {
        scale: 1,
        x: 0,
        y: 0,
        duration: 0.55,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }

    const overlay = card.querySelector('.project-card-overlay');
    if (overlay) {
      gsap.to(overlay, {
        opacity: 1,
        duration: 0.4,
        overwrite: 'auto',
      });
    }
  };

  return (
    <section
      id="projects"
      className="relative isolate overflow-hidden border-t border-white/5 bg-[#0b1220]/58 px-6 py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-violet-500/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-12 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            viewport={{ once: true, amount: 0.35 }}
          >
            <div className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-violet-300 uppercase">
              <span className="h-px w-8 bg-violet-400" />
              <span>Selected work</span>
            </div>
            <h2 className="font-poppins text-4xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
              Featured Projects
            </h2>
            <p className="mt-4 max-w-2xl font-poppins leading-7 text-slate-300">
              A selection of digital experiences built for brands and teams.
            </p>
          </motion.div>

          {/* Interactive Category Filter Control */}
          <div
            role="tablist"
            aria-label="Filter projects by technology"
            className="flex flex-wrap items-center gap-1.5 self-start rounded-2xl border border-white/10 bg-[#141628]/90 p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[40px] cursor-pointer rounded-xl px-3.5 py-2 font-poppins text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 ${
                    active
                      ? 'bg-violet-400 text-[#100d20] shadow-sm'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={activeFilter}
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.04 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {filteredProjects.map((project) => (
            <motion.article
              key={project.id}
              variants={cardVariants}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              transition={{ type: 'spring', stiffness: 280, damping: 23 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#141628]/92 shadow-[0_18px_50px_-36px_rgba(0,0,0,0.8)] transition-colors hover:border-violet-300/30 hover:shadow-[0_24px_60px_-32px_rgba(109,76,195,0.28)]"
            >
              {/* Visual Preview Area */}
              <div className="relative isolate aspect-[4/3] overflow-hidden bg-[#101020]">
                {project.src ? (
                  <ResilientImage
                    src={project.src}
                    alt={project.alt}
                    className="project-card-image absolute inset-0 h-full w-full object-cover"
                    fallbackText={project.title}
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={project.alt}
                    className="project-card-image absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,_#711c23_0%,_#390b12_62%,_#21070b_100%)] px-5 text-center text-white"
                  >
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 42,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                      className="absolute h-48 w-48 rounded-full border border-dashed border-white/20"
                    />
                    <span className="relative text-xs font-semibold tracking-[0.26em] text-white/75 uppercase">
                      Ogilvy presents
                    </span>
                    <span className="relative mt-3 font-serif text-4xl font-bold tracking-tight">
                      Basecamp
                    </span>
                    <span className="relative mt-3 h-px w-10 bg-red-400" />
                    <span className="relative mt-3 text-sm text-white/80">
                      Workshop experience
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="project-card-overlay absolute inset-0 bg-gradient-to-t from-[#0b0d1b]/95 via-[#0b0d1b]/25 to-[#0b0d1b]/35"
                />

                {/* Top row: Unboxed index text + Quick Preview trigger */}
                <div className="absolute inset-x-4 top-3.5 flex items-center justify-between">
                  <span className="font-poppins text-[11px] font-semibold tracking-[0.18em] text-white/90 uppercase drop-shadow tabular-nums">
                    Project {String(project.id).padStart(2, '0')}
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect ${project.title}`}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-[#090b18]/75 text-slate-200 transition-colors hover:bg-violet-400 hover:text-[#100d20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
                  >
                    <Maximize2 size={14} aria-hidden="true" />
                  </button>
                </div>

                {project.src && (
                  <h3 className="absolute inset-x-4 bottom-3.5 font-poppins text-lg font-semibold leading-snug text-white drop-shadow sm:text-xl">
                    {project.title}
                  </h3>
                )}
              </div>

              {/* Card Metadata & Links */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  {!project.src && (
                    <h3 className="font-poppins text-lg font-bold leading-snug text-white">
                      {project.title}
                    </h3>
                  )}
                  <p className="font-poppins text-sm leading-6 text-slate-300">
                    {project.tech}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                  {project.liveUrl && (
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-violet-400 px-3.5 py-2 text-xs font-semibold text-[#100d20] whitespace-nowrap shrink-0 transition-colors hover:bg-violet-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
                    >
                      <span>View project</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </motion.a>
                  )}

                  {project.liveLinks?.map((link) => (
                    <motion.a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-violet-400 px-3.5 py-2 text-xs font-semibold text-[#100d20] whitespace-nowrap shrink-0 transition-colors hover:bg-violet-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal for Project Preview */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050610]/85 p-4 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-[#141628] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#090b18]/85 text-white transition-colors hover:bg-violet-400 hover:text-[#100d20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
              >
                <X size={18} aria-hidden="true" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-[#0d1020]">
                {selectedProject.src ? (
                  <ResilientImage
                    src={selectedProject.src}
                    alt={selectedProject.alt}
                    loading="eager"
                    className="h-full w-full object-cover"
                    fallbackText={selectedProject.title}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,_#711c23_0%,_#390b12_62%,_#21070b_100%)] text-center text-white">
                    <span className="text-xs font-semibold tracking-[0.28em] text-white/75 uppercase">
                      Ogilvy presents
                    </span>
                    <span className="mt-3 font-serif text-5xl font-bold tracking-tight">
                      Basecamp
                    </span>
                    <span className="mt-3 h-px w-12 bg-red-400" />
                    <span className="mt-3 text-sm text-white/80">
                      Workshop experience
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
                <div>
                  <p className="font-poppins text-xs font-semibold tracking-[0.18em] text-violet-300 uppercase tabular-nums">
                    Project {String(selectedProject.id).padStart(2, '0')}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-poppins text-xl font-bold text-white sm:text-2xl"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1.5 font-poppins text-sm text-slate-300">
                    {selectedProject.tech}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 shrink-0">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-violet-400 px-5 py-2.5 text-sm font-semibold text-[#100d20] whitespace-nowrap transition-colors hover:bg-violet-300"
                    >
                      <span>Open Live Site</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                  {selectedProject.liveLinks?.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-violet-400 px-4 py-2.5 text-sm font-semibold text-[#100d20] whitespace-nowrap transition-colors hover:bg-violet-300"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

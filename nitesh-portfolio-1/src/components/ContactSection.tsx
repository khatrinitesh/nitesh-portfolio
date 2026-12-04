import { motion } from 'motion/react';
import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const SOCIAL_ENTRIES = [
  {
    key: 'github',
    label: 'GitHub',
    href: PORTFOLIO_DATA.social.github,
    Icon: Github,
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    href: PORTFOLIO_DATA.social.linkedin,
    Icon: Linkedin,
  },
  {
    key: 'email',
    label: 'Email',
    href: PORTFOLIO_DATA.social.email,
    Icon: Mail,
  },
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    href: PORTFOLIO_DATA.social.whatsapp,
    Icon: MessageCircle,
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden border-t border-white/5 bg-[#171329]/58 px-6 py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full bg-violet-500/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -right-24 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-[#141628]/90 p-8 text-center shadow-[0_24px_70px_-36px_rgba(0,0,0,0.8)] sm:p-12 lg:p-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-violet-300/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-12 h-40 w-40 rounded-full border border-cyan-200/10"
        />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.12, ease: 'easeOut' }}
          className="relative"
        >
          <p className="mb-4 text-xs font-semibold tracking-[0.22em] text-violet-300 uppercase">
            Stay in touch
          </p>
          <h2 className="font-poppins text-4xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
            Let&apos;s Connect
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-poppins leading-7 text-slate-300">
            Find me on social media and let&apos;s start a conversation.
          </p>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.08, delayChildren: 0.2 },
              },
            }}
            className="mt-8 flex items-center justify-center gap-4"
          >
            {SOCIAL_ENTRIES.map(({ key, label, href, Icon }) => (
              <motion.a
                key={key}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ y: -4, scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#0d1020] text-violet-300 shadow-sm transition-colors hover:border-violet-300/40 hover:bg-violet-400 hover:text-[#100d20] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
              >
                <Icon size={22} aria-hidden="true" />
              </motion.a>
            ))}
          </motion.div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-medium text-slate-400">
            <a
              href={PORTFOLIO_DATA.social.email}
              className="transition-colors hover:text-violet-200"
            >
              nitesh.khatri88@gmail.com
            </a>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{PORTFOLIO_DATA.mobile}</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

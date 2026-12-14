import {ArrowUpRight, Code2, ShieldCheck, Terminal} from 'lucide-react';
import {motion} from 'motion/react';
import {WEB_SELLERS_INVITE_URL} from '../data/portfolioData';
import {DiscordIcon} from './DiscordIcon';

export function WebSellersSection() {
  return (
    <section id="web-sellers" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-violet-300">
              Official Community &amp; Leadership
            </p>
            <h2 className="matrix-heading-glow mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              MY COMMUNITY
            </h2>
          </div>
          <p className="font-mono text-xs font-semibold tracking-wider text-[#00FF41]/90 sm:text-sm">
            SENIOR DEVELOPER AT WEB_SELLERS
          </p>
        </div>

        {/* Featured Web_Sellers Community Card */}
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="glass-surface-highlight group relative mt-8 overflow-hidden rounded-2xl p-6 transition-all duration-200 hover:border-violet-400/50 sm:p-10"
        >
          {/* Subtle atmospheric purple/indigo/Matrix gradient overlay */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#5865F2]/20 blur-3xl transition-opacity duration-300 group-hover:opacity-90"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-violet-600/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Identity & Description */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#5865F2]/40 bg-gradient-to-br from-[#5865F2]/30 via-violet-600/20 to-indigo-900/40 text-[#b4beff] shadow-lg shadow-[#5865F2]/20 transition-transform duration-200 group-hover:scale-105">
                  <DiscordIcon className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-violet-300">
                    SENIOR DEVELOPER AT WEB_SELLERS
                  </p>
                  <h3 className="matrix-heading-glow mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    WEB_SELLERS
                  </h3>
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-slate-200 sm:text-lg">
                Web_Sellers is the community where I work as a Senior Developer,
                contributing to development, programming, Discord-related
                projects, and digital solutions.
              </p>

              {/* Core Contributions (unboxed architectural metadata, zero invented metrics) */}
              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-3">
                <div className="flex items-center gap-2.5 text-sm text-slate-300">
                  <Code2 className="h-4 w-4 shrink-0 text-violet-300" />
                  <span>Website Development</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-300">
                  <Terminal className="h-4 w-4 shrink-0 text-[#00FF41]/85" />
                  <span>Programming &amp; Tools</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-300">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-indigo-300" />
                  <span>Discord Solutions</span>
                </div>
              </div>
            </div>

            {/* Right Community Action Card */}
            <div className="rounded-2xl border border-white/10 bg-[#070a17]/85 p-6 backdrop-blur-md lg:col-span-5">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <DiscordIcon className="h-5 w-5 text-[#7c89ff]" />
                  <span className="font-display text-base font-bold text-white">
                    Web_Sellers Discord
                  </span>
                </div>
                <span className="font-mono text-xs text-slate-400">
                  Official Server
                </span>
              </div>

              <div className="mt-4 space-y-2">
                <p className="text-xs font-medium text-slate-400">
                  My Community Role
                </p>
                <p className="font-display text-base font-semibold text-violet-300">
                  SENIOR DEVELOPER AT WEB_SELLERS
                </p>
                <p className="pt-1 font-mono text-xs text-slate-400 break-all">
                  {WEB_SELLERS_INVITE_URL}
                </p>
              </div>

              <div className="mt-6">
                <a
                  href={WEB_SELLERS_INVITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="matrix-btn-glow group/btn inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#5865F2] via-violet-600 to-indigo-600 px-6 py-3.5 text-sm font-bold tracking-wide text-white transition-all duration-200 hover:-translate-y-0.5 hover:from-[#4752c4] hover:via-violet-500 hover:to-indigo-500 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00FF41]"
                >
                  <DiscordIcon className="h-5 w-5 transition-transform duration-200 group-hover/btn:scale-110" />
                  <span>JOIN WEB_SELLERS</span>
                  <ArrowUpRight className="h-4 w-4 opacity-90 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

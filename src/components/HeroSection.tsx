import {ArrowRight, Code2, Mail} from 'lucide-react';
import {motion} from 'motion/react';
import {useState} from 'react';
import {HERO_VISUAL_URL} from '../data/portfolioData';
import type {PortfolioData} from '../types/portfolio';
import {GitHubIcon} from './GitHubIcon';

interface HeroSectionProps {
  profile: PortfolioData['profile'];
  discordUsername: string;
  githubUrl: string;
}

export function HeroSection({
  profile,
  discordUsername,
  githubUrl,
}: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="top" className="relative pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Primary Identity & CTAs */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-xs font-medium tracking-wide text-slate-400 sm:text-sm">
              {profile.professions.join(' · ')}
            </p>

            <h1 className="matrix-heading-glow mt-4 font-display text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-violet-300 via-purple-300 to-indigo-300 bg-clip-text text-transparent">
                {profile.name}
              </span>
            </h1>

            <p className="mt-3 font-display text-xl font-semibold tracking-tight text-violet-300 sm:text-2xl">
              {profile.role}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {profile.heroTagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="matrix-btn-glow inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:from-violet-500 hover:to-indigo-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-150 hover:border-violet-400/40 hover:bg-white/[0.08] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <Mail className="h-4 w-4 text-violet-300" />
                <span>Contact Me</span>
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-150 hover:border-violet-400/40 hover:bg-white/[0.08] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <GitHubIcon className="h-4 w-4 text-violet-300" />
                <span>GitHub Profile</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Developer Workstation Visual */}
          <motion.div
            initial={{opacity: 0, scale: 0.98}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="glass-surface-highlight relative h-full min-h-[280px] overflow-hidden rounded-2xl p-2 shadow-2xl shadow-black/70 ring-1 ring-[#00FF41]/20">
              <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#090c1a]">
                {!imageFailed ? (
                  <img
                    src={HERO_VISUAL_URL}
                    alt="DesiDon developer workstation showcasing modern web engineering architecture"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-[#0f1530] via-[#090b18] to-[#1a1033] p-6 text-center">
                    <Code2 className="h-12 w-12 text-violet-400" />
                    <p className="mt-4 font-display text-lg font-semibold text-white">
                      Website &amp; Discord Engineering
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Senior Developer at Web_Sellers
                    </p>
                  </div>
                )}

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06060b]/85 via-transparent to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 border-t border-white/10 pt-3 text-xs text-slate-200">
                  <span className="font-medium text-white">
                    Primary Focus: {profile.mainExpertise}
                  </span>
                  <span className="font-mono text-violet-300">
                    @{discordUsername}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width Architectural Summary Strip */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0b0e1d]/70 backdrop-blur-md sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          <div className="p-5">
            <p className="text-xs font-medium text-slate-400">Main Expertise</p>
            <p className="mt-1 font-display text-base font-semibold text-white">
              {profile.mainExpertise}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-slate-400">Leadership Role</p>
            <p className="mt-1 font-display text-base font-semibold text-white">
              Senior Developer · {profile.organization}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-slate-400">GitHub Profile</p>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1.5 font-mono text-base font-semibold text-violet-300 transition-colors hover:text-violet-200"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>desidon65</span>
            </a>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-slate-400">Discord Handle</p>
            <p className="mt-1 font-mono text-base font-semibold text-violet-300">
              {discordUsername}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

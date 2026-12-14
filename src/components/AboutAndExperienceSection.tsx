import {Briefcase, CheckCircle2, User} from 'lucide-react';
import type {PortfolioData} from '../types/portfolio';

interface AboutAndExperienceSectionProps {
  profile: PortfolioData['profile'];
  experience: PortfolioData['experience'];
  discordUsername: string;
}

export function AboutAndExperienceSection({
  profile,
  experience,
  discordUsername,
}: AboutAndExperienceSectionProps) {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* About Me */}
          <div className="glass-surface rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2.5 text-sm font-medium text-violet-300">
              <User className="h-4 w-4" />
              <span>About Me</span>
            </div>

            <h2 className="matrix-heading-glow mt-3 font-display text-2xl font-bold tracking-tight text-white text-balance sm:text-3xl">
              Crafting Modern Websites &amp; Digital Solutions
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-300">
              {profile.aboutText}
            </p>

            <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium text-slate-400">Developer</dt>
                <dd className="mt-1 text-sm font-semibold text-white">
                  {profile.name}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-400">Position</dt>
                <dd className="mt-1 text-sm font-semibold text-white">
                  {profile.role}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-400">
                  Main Expertise
                </dt>
                <dd className="mt-1 text-sm font-semibold text-violet-300">
                  {profile.mainExpertise}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-400">
                  Discord Username
                </dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-white">
                  {discordUsername}
                </dd>
              </div>
            </dl>
          </div>

          {/* Experience */}
          <div
            id="experience"
            className="glass-surface-highlight rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div className="flex items-center gap-2.5 text-sm font-medium text-violet-300">
              <Briefcase className="h-4 w-4" />
              <span>Experience</span>
            </div>

            <div className="mt-4">
              <p className="text-xs font-medium text-slate-400">
                {experience.period}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
                {experience.position}
              </h2>
              <p className="mt-1 text-base font-semibold text-violet-300">
                {experience.organization}
              </p>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {experience.description}
            </p>

            <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
              {experience.focusAreas.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

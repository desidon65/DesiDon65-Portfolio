import {DISCORD_PROFILE_URL, GITHUB_PROFILE_URL} from '../data/portfolioData';
import {GitHubIcon} from './GitHubIcon';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05050a]/65 backdrop-blur-md py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-base font-semibold text-white">
            Designed &amp; Developed by DesiDon
          </p>
          <p className="mt-1 text-sm text-violet-300">
            Senior Developer at Web_Sellers
          </p>
          <p className="mt-2 text-xs text-slate-400">
            &copy; 2026 DesiDon. All Rights Reserved.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-400"
        >
          <a href="#about" className="transition-colors hover:text-white">
            About
          </a>
          <a href="#web-sellers" className="transition-colors hover:text-white">
            Web_Sellers
          </a>
          <a href="#expertise" className="transition-colors hover:text-white">
            Expertise
          </a>
          <a href="#skills" className="transition-colors hover:text-white">
            Skills
          </a>
          <a href="#projects" className="transition-colors hover:text-white">
            Projects
          </a>
          <a
            href={DISCORD_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Discord
          </a>
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}

import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MessageSquare,
  Pencil,
  UserPlus,
  X,
} from 'lucide-react';
import {useState} from 'react';
import {DISCORD_USER_ID, GITHUB_PROFILE_URL} from '../data/portfolioData';
import type {ContactConfig, PortfolioData} from '../types/portfolio';
import {GitHubIcon} from './GitHubIcon';

interface ContactAndDiscordSectionProps {
  contact: ContactConfig;
  fullData: PortfolioData;
  onUpdateContact: (contact: ContactConfig) => void;
}

export function ContactAndDiscordSection({
  contact,
  fullData,
  onUpdateContact,
}: ContactAndDiscordSectionProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showExport, setShowExport] = useState(false);

  const [discordUsername, setDiscordUsername] = useState(
    contact.discordUsername,
  );
  const [discordUserId, setDiscordUserId] = useState(contact.discordUserId);
  const [githubUrl, setGithubUrl] = useState(contact.githubUrl);
  const [email, setEmail] = useState(contact.email);

  const resolvedUserId = contact.discordUserId || DISCORD_USER_ID;
  const discordProfileUrl = `https://discord.com/users/${resolvedUserId}`;
  const resolvedGithubUrl = contact.githubUrl || GITHUB_PROFILE_URL;
  const discordCardDisplay = contact.discordUsername || 'desidon65';
  const resolvedEmail =
    !contact.email || contact.email === 'contact@yourdomain.com'
      ? 'bickyffkr@gmail.com'
      : contact.email;

  const isEmailConfigured =
    Boolean(resolvedEmail) && !resolvedEmail.includes('yourdomain.com');

  const copyToClipboard = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      window.setTimeout(() => {
        setCopiedField((curr) => (curr === key ? null : curr));
      }, 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const openContactEditor = () => {
    setDiscordUsername(contact.discordUsername);
    setDiscordUserId(contact.discordUserId);
    setGithubUrl(contact.githubUrl);
    setEmail(contact.email);
    setIsEditing(true);
  };

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedGithub = githubUrl.trim() || GITHUB_PROFILE_URL;
    const cleanedLabel = trimmedGithub
      .replace(/^https?:\/\//, '')
      .replace(/\/$/, '');

    onUpdateContact({
      discordUsername: discordUsername.trim() || 'desidon65',
      discordUserId: discordUserId.trim() || DISCORD_USER_ID,
      githubUrl: trimmedGithub,
      githubLabel: cleanedLabel || 'github.com/desidon65',
      email: email.trim() || 'contact@yourdomain.com',
    });
    setIsEditing(false);
  };

  const exportableJson = JSON.stringify(fullData, null, 2);

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-violet-300">
              Connect &amp; Collaborate
            </p>
            <h2 className="matrix-heading-glow mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Discord &amp; Contact
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Reach out directly on Discord, explore repositories on GitHub, or
              get in touch by email for website and Discord development work.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowExport(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export Config</span>
            </button>
            <button
              type="button"
              onClick={openContactEditor}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-violet-400/40 hover:bg-white/[0.08] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <Pencil className="h-3.5 w-3.5" />
              <span>Edit Contact Info</span>
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Prominent Discord Contact Card */}
          <div
            id="discord-connect"
            className="glass-surface-highlight flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5865F2]/20 text-[#9aa5ff]">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-violet-300">
                      Discord Direct Connect
                    </p>
                    <h3 className="font-display text-xl font-bold text-white">
                      Discord Contact
                    </h3>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-white/10 bg-[#070913]/90 p-5">
                <p className="text-xs font-medium text-slate-400">
                  Discord Username
                </p>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-2xl font-bold tracking-tight text-white">
                    {discordCardDisplay}
                  </p>
                  <span className="font-mono text-xs text-slate-400">
                    @{contact.discordUsername}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Open my verified Discord profile below to view my account and
                send a friend request directly if Discord permits it.
              </p>

              <p className="mt-2 font-mono text-xs text-slate-400 break-all">
                {discordProfileUrl}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
              <a
                href={discordProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="matrix-btn-glow inline-flex items-center justify-center gap-2 rounded-xl bg-[#5865F2] px-5 py-3 text-xs font-bold tracking-wide text-white transition-all duration-150 hover:bg-[#4752c4] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:text-sm"
              >
                <UserPlus className="h-4 w-4" />
                <span>ADD ME ON DISCORD</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>

              <button
                type="button"
                onClick={() => copyToClipboard(discordCardDisplay, 'discord')}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 text-xs font-bold tracking-wide text-slate-100 transition-colors hover:border-violet-400/40 hover:bg-white/10 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                {copiedField === 'discord' ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>COPIED: {discordCardDisplay}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-violet-300" />
                    <span>COPY DISCORD USERNAME</span>
                  </>
                )}
              </button>

              <a
                href={resolvedGithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-bold tracking-wide text-slate-100 transition-colors hover:border-violet-400/40 hover:bg-white/10 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <GitHubIcon className="h-4 w-4 text-violet-300" />
                <span>VIEW GITHUB</span>
              </a>
            </div>
          </div>

          {/* GitHub & Email Contact Channels */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* GitHub Profile */}
            <div className="glass-surface flex flex-1 flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.07] text-violet-300">
                    <GitHubIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">
                      Code &amp; Repositories
                    </p>
                    <h3 className="font-display text-lg font-bold text-white">
                      GitHub Profile
                    </h3>
                  </div>
                </div>

                <p className="mt-4 font-mono text-xs text-slate-300 break-all">
                  {resolvedGithubUrl}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                <a
                  href={resolvedGithubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-all hover:from-violet-500 hover:to-indigo-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>Open GitHub Profile</span>
                  <ExternalLink className="h-3 w-3 opacity-80" />
                </a>

                <button
                  type="button"
                  onClick={() => copyToClipboard(resolvedGithubUrl, 'github')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/5 whitespace-nowrap shrink-0"
                >
                  {copiedField === 'github' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Email Contact */}
            <div className="glass-surface flex flex-1 flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.07] text-violet-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">
                      Direct Inquiries
                    </p>
                    <h3 className="font-display text-lg font-bold text-white">
                      Email Contact
                    </h3>
                  </div>
                </div>

                <p className="mt-4 font-mono text-xs text-slate-300 break-all">
                  {resolvedEmail}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                {isEmailConfigured ? (
                  <a
                    href={`mailto:${resolvedEmail}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-600 whitespace-nowrap shrink-0"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Send Email</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={openContactEditor}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-violet-400/50 hover:bg-white/10 whitespace-nowrap shrink-0"
                  >
                    <Pencil className="h-3.5 w-3.5 text-violet-300" />
                    <span>Configure Email</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => copyToClipboard(resolvedEmail, 'email')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/5 whitespace-nowrap shrink-0"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact & Discord ID Editor Modal */}
      {isEditing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-editor-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setIsEditing(false)}
        >
          <div
            className="glass-surface-highlight w-full max-w-lg rounded-2xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3
                id="contact-editor-title"
                className="font-display text-xl font-bold text-white"
              >
                Edit Contact &amp; Discord Settings
              </h3>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                aria-label="Close contact editor"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveContact} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Discord Username
                </label>
                <input
                  type="text"
                  value={discordUsername}
                  onChange={(e) => setDiscordUsername(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070913] px-3.5 py-2 text-sm text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Discord User ID (for https://discord.com/users/&lt;ID&gt;)
                </label>
                <input
                  type="text"
                  value={discordUserId}
                  onChange={(e) => setDiscordUserId(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070913] px-3.5 py-2 font-mono text-xs text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  GitHub Profile URL
                </label>
                <input
                  type="text"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070913] px-3.5 py-2 font-mono text-xs text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070913] px-3.5 py-2 text-sm text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2 text-xs font-semibold text-white hover:from-violet-500 hover:to-indigo-500"
                >
                  Save Contact Settings
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Export Config Modal for GitHub Deployment */}
      {showExport && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="export-config-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setShowExport(false)}
        >
          <div
            className="glass-surface-highlight w-full max-w-2xl rounded-2xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3
                  id="export-config-title"
                  className="font-display text-xl font-bold text-white"
                >
                  Export Portfolio Configuration
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Copy your customized skills, projects, and contact links to
                  update src/data/portfolioData.ts before pushing to GitHub.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowExport(false)}
                aria-label="Close export modal"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <pre className="mt-4 max-h-80 overflow-auto rounded-xl border border-white/10 bg-[#05060c] p-4 font-mono text-xs text-slate-200">
              {exportableJson}
            </pre>

            <div className="mt-4 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => copyToClipboard(exportableJson, 'export')}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2 text-xs font-semibold text-white"
              >
                {copiedField === 'export' ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied JSON</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Configuration JSON</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

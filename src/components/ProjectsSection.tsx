import {
  Code2,
  ExternalLink,
  FolderGit2,
  Pencil,
  Plus,
  RotateCcw,
  Star,
  X,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {GITHUB_PROFILE_URL, GITHUB_USERNAME} from '../data/portfolioData';
import type {ProjectItem} from '../types/portfolio';
import {GitHubIcon} from './GitHubIcon';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
}

interface ProjectsSectionProps {
  projects: ProjectItem[];
  githubUrl: string;
  onUpdateProjects: (projects: ProjectItem[]) => void;
  onResetProjects: () => void;
}

export function ProjectsSection({
  projects,
  githubUrl,
  onUpdateProjects,
  onResetProjects,
}: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(
    null,
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Live GitHub repositories state (unauthenticated public GitHub API)
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [reposLoading, setReposLoading] = useState<boolean>(true);
  const [reposError, setReposError] = useState<boolean>(false);

  // Form state when editing or adding a project
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formTech, setFormTech] = useState('');
  const [formGithub, setFormGithub] = useState('');
  const [formLive, setFormLive] = useState('');
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  const resolvedGithubProfile = githubUrl || GITHUB_PROFILE_URL;

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPublicRepos() {
      try {
        setReposLoading(true);
        setReposError(false);
        const res = await fetch(
          `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?sort=updated&per_page=6`,
          {
            signal: controller.signal,
            headers: {Accept: 'application/vnd.github+json'},
          },
        );
        if (!res.ok) {
          throw new Error(`GitHub API returned ${res.status}`);
        }
        const data = (await res.json()) as GitHubRepo[];
        setRepos(Array.isArray(data) ? data.filter((r) => !r.fork) : []);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setReposError(true);
        }
      } finally {
        setReposLoading(false);
      }
    }

    fetchPublicRepos();
    return () => controller.abort();
  }, []);

  const categories = [
    'All',
    ...Array.from(new Set(projects.map((p) => p.category))),
  ];

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
        setEditingProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openEditor = (project: ProjectItem, creating = false) => {
    setIsCreatingNew(creating);
    setEditingProject(project);
    setFormTitle(project.title);
    setFormCategory(project.category);
    setFormDescription(project.description);
    setFormTech(project.technologies.join(', '));
    setFormGithub(project.githubUrl);
    setFormLive(project.liveUrl);
  };

  const handleCreateProject = () => {
    const template: ProjectItem = {
      id: `custom-${Date.now()}`,
      title: 'New Project',
      category: 'Website Development',
      description:
        'Describe the project scope, problem solved, and engineering architecture.',
      technologies: ['React.js', 'TypeScript', 'Tailwind CSS'],
      githubUrl: resolvedGithubProfile,
      liveUrl: '',
      imageUrl: projects[0]?.imageUrl ?? '',
      isPlaceholderLink: false,
    };
    openEditor(template, true);
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;

    const cleanGithub = formGithub.trim() || resolvedGithubProfile;
    const cleanLive = formLive.trim();

    const updatedItem: ProjectItem = {
      ...editingProject,
      title: formTitle.trim() || 'Untitled Project',
      category: formCategory.trim() || 'Website Development',
      description: formDescription.trim(),
      technologies: formTech
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      githubUrl: cleanGithub,
      liveUrl: cleanLive,
      isPlaceholderLink: false,
    };

    if (isCreatingNew) {
      onUpdateProjects([...projects, updatedItem]);
    } else {
      onUpdateProjects(
        projects.map((p) => (p.id === updatedItem.id ? updatedItem : p)),
      );
    }

    if (activeProject?.id === updatedItem.id) {
      setActiveProject(updatedItem);
    }
    setEditingProject(null);
    setIsCreatingNew(false);
  };

  const isValidExternalUrl = (url: string) =>
    Boolean(
      url &&
        (url.startsWith('https://') || url.startsWith('http://')) &&
        !url.includes('PUT_YOUR_'),
    );

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header & Action Toolbar */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-violet-300">
              Selected Work &amp; GitHub Integration
            </p>
            <h2 className="matrix-heading-glow mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              My Projects &amp; GitHub
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Core engineering work across Web_Sellers, Discord bots, business
              websites, and custom applications, paired with live public
              repositories from GitHub.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={resolvedGithubProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-violet-400/40 hover:bg-white/10 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <GitHubIcon className="h-3.5 w-3.5 text-violet-300" />
              <span>View GitHub Profile</span>
            </a>
            <button
              type="button"
              onClick={onResetProjects}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={handleCreateProject}
              className="matrix-btn-glow inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-all hover:from-violet-500 hover:to-indigo-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Project</span>
            </button>
          </div>
        </div>

        {/* Category Filter Segmented Bar */}
        <div className="mt-6 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#0a0d1b]/80 p-1.5">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                  active
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const targetGithubUrl = isValidExternalUrl(project.githubUrl)
              ? project.githubUrl
              : resolvedGithubProfile;
            const hasRealLive = isValidExternalUrl(project.liveUrl);
            const isFeatured = index === 0 && selectedCategory === 'All';

            return (
              <article
                key={project.id}
                className={`glass-surface group flex flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:border-violet-400/35 ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Visual Preview Thumbnail */}
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Inspect ${project.title} details`}
                  className={`relative w-full overflow-hidden bg-[#090c1a] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                    isFeatured
                      ? 'aspect-[16/9] sm:aspect-[21/10]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  {project.imageUrl && !failedImages[project.id] ? (
                    <img
                      src={project.imageUrl}
                      alt={`${project.title} showcase visual`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [project.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0e1430] via-[#090b18] to-[#1a1033] p-6">
                      <Code2 className="h-10 w-10 text-violet-400" />
                      <span className="mt-3 font-display text-sm font-semibold text-slate-200">
                        {project.title}
                      </span>
                    </div>
                  )}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06060b]/80 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </button>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-medium text-violet-300">
                        {project.category}
                      </p>
                      <button
                        type="button"
                        onClick={() => openEditor(project)}
                        aria-label={`Edit ${project.title}`}
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                      >
                        <Pencil className="h-3 w-3" />
                        <span>Edit</span>
                      </button>
                    </div>

                    <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="text-xs text-slate-400">
                      {project.technologies.join(' · ')}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2.5">
                      <a
                        href={targetGithubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-600 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>
                          {targetGithubUrl === resolvedGithubProfile
                            ? 'View GitHub'
                            : 'Repository'}
                        </span>
                      </a>

                      {hasRealLive && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="ml-auto text-xs font-medium text-violet-300 transition-colors hover:text-violet-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Live GitHub Projects Subsection */}
        <div className="glass-surface mt-10 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.08] text-violet-300">
                <GitHubIcon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  GitHub Repositories
                </h3>
                <p className="text-xs text-slate-400">
                  Public repositories from github.com/{GITHUB_USERNAME}
                </p>
              </div>
            </div>

            <a
              href={resolvedGithubProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-violet-400/40 hover:bg-white/10 whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <FolderGit2 className="h-3.5 w-3.5 text-violet-300" />
              <span>github.com/{GITHUB_USERNAME}</span>
              <ExternalLink className="h-3 w-3 opacity-80" />
            </a>
          </div>

          {reposLoading ? (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((slot) => (
                <div
                  key={slot}
                  className="h-32 animate-pulse rounded-xl border border-white/10 bg-white/[0.03]"
                />
              ))}
            </div>
          ) : repos.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#080b18]/85 p-5 transition-colors hover:border-violet-400/40 hover:bg-white/[0.05]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base font-semibold text-white truncate">
                        {repo.name}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                      {repo.description ||
                        'Public repository maintained by DesiDon.'}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-3 text-xs text-slate-400">
                    <span>{repo.language || 'Repository'}</span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <Star className="h-3.5 w-3.5 text-violet-300" />
                      {repo.stargazers_count}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-white/10 bg-[#080b18]/80 p-5 sm:flex-row sm:items-center">
              <p className="text-sm text-slate-300">
                {reposError
                  ? 'Explore DesiDon’s GitHub profile directly to view published repositories and source code.'
                  : 'No public repositories are published on this profile yet—visit GitHub directly as new repositories go live.'}
              </p>
              <a
                href={resolvedGithubProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-500 whitespace-nowrap shrink-0"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>Open GitHub</span>
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="glass-surface-highlight relative w-full max-w-2xl overflow-hidden rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-lg bg-black/60 text-slate-200 transition-colors hover:bg-black/90 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/9] w-full bg-[#090c1a]">
              {activeProject.imageUrl && !failedImages[activeProject.id] ? (
                <img
                  src={activeProject.imageUrl}
                  alt={activeProject.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <Code2 className="h-12 w-12 text-violet-400" />
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium text-violet-300">
                {activeProject.category}
              </p>
              <h3
                id="project-modal-title"
                className="mt-1 font-display text-2xl font-bold text-white"
              >
                {activeProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeProject.description}
              </p>

              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-xs font-medium text-slate-400">
                  Technologies
                </p>
                <p className="mt-1 text-sm text-slate-200">
                  {activeProject.technologies.join(' · ')}
                </p>
              </div>

              <div className="mt-4">
                <p className="text-xs font-medium text-slate-400">GitHub URL</p>
                <p className="mt-1 font-mono text-xs text-slate-300 break-all">
                  {activeProject.githubUrl || resolvedGithubProfile}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={
                    isValidExternalUrl(activeProject.githubUrl)
                      ? activeProject.githubUrl
                      : resolvedGithubProfile
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-xs font-semibold text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>Open on GitHub</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    const target = activeProject;
                    setActiveProject(null);
                    openEditor(target);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Edit Project</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit / Add Project Modal */}
      {editingProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setEditingProject(null)}
        >
          <div
            className="glass-surface-highlight w-full max-w-lg rounded-2xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3
                id="edit-project-title"
                className="font-display text-xl font-bold text-white"
              >
                {isCreatingNew ? 'Add Project Card' : 'Edit Project Card'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                aria-label="Close project editor"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Project Name
                </label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070913] px-3.5 py-2 text-sm text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Category
                </label>
                <input
                  type="text"
                  required
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070913] px-3.5 py-2 text-sm text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Description
                </label>
                <textarea
                  rows={3}
                  required
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070913] px-3.5 py-2 text-sm text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Technologies (comma separated)
                </label>
                <input
                  type="text"
                  value={formTech}
                  onChange={(e) => setFormTech(e.target.value)}
                  placeholder="React.js, TypeScript, Tailwind CSS"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070913] px-3.5 py-2 text-sm text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  GitHub Repository URL
                </label>
                <input
                  type="text"
                  value={formGithub}
                  onChange={(e) => setFormGithub(e.target.value)}
                  placeholder="https://github.com/desidon65/your-repo"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070913] px-3.5 py-2 font-mono text-xs text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Live Demo URL (optional)
                </label>
                <input
                  type="text"
                  value={formLive}
                  onChange={(e) => setFormLive(e.target.value)}
                  placeholder="https://example.com"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070913] px-3.5 py-2 font-mono text-xs text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2 text-xs font-semibold text-white hover:from-violet-500 hover:to-indigo-500"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

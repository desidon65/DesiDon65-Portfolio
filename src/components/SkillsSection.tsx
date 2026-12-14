import {Check, Globe, Pencil, Plus, RotateCcw, X} from 'lucide-react';
import {useState} from 'react';
import type {SkillCategory} from '../types/portfolio';

interface SkillsSectionProps {
  categories: SkillCategory[];
  onUpdateCategories: (categories: SkillCategory[]) => void;
  onResetCategories: () => void;
}

export function SkillsSection({
  categories,
  onUpdateCategories,
  onResetCategories,
}: SkillsSectionProps) {
  const [editMode, setEditMode] = useState(false);
  const [newSkills, setNewSkills] = useState<Record<string, string>>({});

  const handleAddSkill = (categoryId: string) => {
    const raw = (newSkills[categoryId] ?? '').trim();
    if (!raw) return;

    const updated = categories.map((cat) => {
      if (cat.id !== categoryId) return cat;
      if (cat.skills.some((s) => s.toLowerCase() === raw.toLowerCase())) {
        return cat;
      }
      return {...cat, skills: [...cat.skills, raw]};
    });

    onUpdateCategories(updated);
    setNewSkills((prev) => ({...prev, [categoryId]: ''}));
  };

  const handleRemoveSkill = (categoryId: string, skillToRemove: string) => {
    const updated = categories.map((cat) =>
      cat.id === categoryId
        ? {...cat, skills: cat.skills.filter((s) => s !== skillToRemove)}
        : cat,
    );
    onUpdateCategories(updated);
  };

  const handleCategoryTitleChange = (categoryId: string, title: string) => {
    const updated = categories.map((cat) =>
      cat.id === categoryId ? {...cat, title} : cat,
    );
    onUpdateCategories(updated);
  };

  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-violet-300">
              Technical Stack
            </p>
            <h2 className="matrix-heading-glow mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              My Technical Skills
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Led by Website Development as my primary expertise, supported by
              modern programming languages, frontend frameworks, backend systems,
              and Discord bot engineering.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {editMode && (
              <button
                type="button"
                onClick={onResetCategories}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Defaults</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setEditMode((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                editMode
                  ? 'bg-violet-600 text-white hover:bg-violet-500'
                  : 'border border-white/15 bg-white/[0.04] text-slate-200 hover:border-violet-400/40 hover:bg-white/[0.08]'
              }`}
            >
              {editMode ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Done Editing</span>
                </>
              ) : (
                <>
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Edit Skill Cards</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Highlighted Primary Expertise Card */}
        <div className="glass-surface-highlight mt-8 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/30 to-indigo-500/30 text-violet-200">
                <Globe className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-violet-300">
                  Primary Expertise
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  Website Development
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                  Designing and engineering responsive business websites,
                  portfolios, landing pages, and full-stack web applications
                  with React.js, Next.js, TypeScript, Tailwind CSS, and Node.js.
                </p>
              </div>
            </div>

            <a
              href="#expertise"
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-xs font-semibold text-white transition-all hover:from-violet-500 hover:to-indigo-500 whitespace-nowrap shrink-0 self-start md:self-center"
            >
              Explore Web Capabilities
            </a>
          </div>
        </div>

        {/* 4 Core Skill Category Cards */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {categories.map((category) => {
            const isWebFrontend = category.id === 'frontend-development';
            return (
              <div
                key={category.id}
                className={`rounded-2xl p-6 transition-colors ${
                  editMode || isWebFrontend
                    ? 'glass-surface-highlight'
                    : 'glass-surface'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  {editMode ? (
                    <input
                      type="text"
                      value={category.title}
                      onChange={(e) =>
                        handleCategoryTitleChange(category.id, e.target.value)
                      }
                      aria-label={`Edit category title for ${category.title}`}
                      className="w-full rounded-lg border border-white/20 bg-[#070913] px-3 py-1.5 font-display text-lg font-semibold text-white focus:border-violet-400 focus:outline-none"
                    />
                  ) : (
                    <h3 className="font-display text-lg font-semibold text-white">
                      {category.title}
                    </h3>
                  )}
                  <span className="font-mono text-xs tabular-nums text-slate-400 shrink-0 pt-1">
                    {category.skills.length} items
                  </span>
                </div>

                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {category.subtitle}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#080b18]/80 px-3 py-2 text-xs font-medium text-slate-200"
                    >
                      <span className="truncate">{skill}</span>
                      {editMode && (
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(category.id, skill)}
                          aria-label={`Remove ${skill}`}
                          className="rounded p-0.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-rose-300 shrink-0"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {editMode && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleAddSkill(category.id);
                    }}
                    className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4"
                  >
                    <input
                      type="text"
                      value={newSkills[category.id] ?? ''}
                      onChange={(e) =>
                        setNewSkills((prev) => ({
                          ...prev,
                          [category.id]: e.target.value,
                        }))
                      }
                      placeholder="Add skill..."
                      aria-label={`Add skill to ${category.title}`}
                      className="min-w-0 flex-1 rounded-lg border border-white/15 bg-[#070913] px-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-violet-500 whitespace-nowrap shrink-0"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add</span>
                    </button>
                  </form>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

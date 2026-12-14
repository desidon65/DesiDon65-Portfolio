import {
  Briefcase,
  Code,
  Globe,
  Layers,
  Layout,
  MonitorSmartphone,
  ShoppingBag,
  Wrench,
} from 'lucide-react';
import {useState} from 'react';
import type {ExpertiseItem} from '../types/portfolio';

interface ExpertiseSectionProps {
  expertise: ExpertiseItem[];
}

const ICON_MAP: Record<string, typeof Globe> = {
  'business-websites': Briefcase,
  'portfolio-websites': Layout,
  'landing-pages': Globe,
  'ecommerce-websites': ShoppingBag,
  'responsive-design': MonitorSmartphone,
  'modern-ui-ux': Layers,
  'website-maintenance': Wrench,
  'fullstack-development': Code,
};

export function ExpertiseSection({expertise}: ExpertiseSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(
    expertise[0]?.id ?? 'business-websites',
  );

  const selectedItem =
    expertise.find((item) => item.id === selectedId) ?? expertise[0];

  return (
    <section id="expertise" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Highlighted Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-violet-300">
              My Main Expertise
            </p>
            <h2 className="matrix-heading-glow mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Website Development
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              End-to-end web engineering focused on speed, responsive craft,
              clean architecture, and dependable user experiences from concept to
              deployment.
            </p>
          </div>
          <a
            href="#contact"
            className="matrix-btn-glow inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:from-violet-500 hover:to-indigo-500 whitespace-nowrap shrink-0 self-start md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            Discuss a Website
          </a>
        </div>

        {/* Active Discipline Spotlight */}
        {selectedItem && (
          <div className="glass-surface-highlight mt-8 rounded-2xl p-6 sm:p-8">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-xs font-medium text-violet-300">
                  Selected Website Capability
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                  {selectedItem.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {selectedItem.description}
                </p>
              </div>
              <div className="border-t border-white/10 pt-4 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                <p className="text-xs font-medium text-slate-400">
                  Key Focus Areas
                </p>
                <p className="mt-2 text-sm font-medium text-slate-200">
                  {selectedItem.deliverables.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 8 Interactive Website Development Capabilities */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map((item, idx) => {
            const Icon = ICON_MAP[item.id] ?? Globe;
            const isSelected = item.id === selectedItem?.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`group flex flex-col justify-between rounded-2xl p-5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                  isSelected
                    ? 'glass-surface-highlight shadow-lg shadow-violet-950/30'
                    : 'glass-surface hover:border-violet-400/35 hover:bg-white/[0.04]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? 'bg-violet-500/25 text-violet-200'
                          : 'bg-white/[0.06] text-violet-300 group-hover:bg-violet-500/15'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs tabular-nums text-slate-400">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>

                <p className="mt-4 border-t border-white/10 pt-3 text-xs text-slate-400">
                  {item.deliverables.join(' · ')}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

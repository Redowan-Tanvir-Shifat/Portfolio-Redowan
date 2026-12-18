import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

function FeatureItem({ text }) {
  const colonIdx = text.indexOf(':');
  if (colonIdx > 0 && colonIdx < 48) {
    const label = text.slice(0, colonIdx).trim();
    const rest = text.slice(colonIdx + 1).trim();
    return (
      <li className="text-[13.5px] sm:text-sm text-gray-700 leading-relaxed">
        <span className="font-medium text-gray-900">{label}:</span> {rest}
      </li>
    );
  }
  return (
    <li className="text-[13.5px] sm:text-sm text-gray-700 leading-relaxed">
      {text}
    </li>
  );
}

export default function ProjectsPage({ projects }) {
  const groups = ['All', ...new Set((projects || []).map((p) => p.group).filter(Boolean))];
  const [activeGroup, setActiveGroup] = useState('All');

  if (!projects?.length) return null;

  const filtered =
    activeGroup === 'All'
      ? projects
      : projects.filter((p) => p.group === activeGroup);

  return (
    <div>
      {/* Page Header Band */}
      <div className="w-full bg-gray-50/80 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-8 sm:py-10">
          <p className="text-xs font-mono uppercase tracking-widest text-gray-500">
            02 / Projects
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-gray-900 mt-1.5">
            Engineering &amp; Software Projects
          </h1>
          <p className="text-sm text-gray-600 mt-2 max-w-2xl">
            Full-stack web platforms, networked Java applications, and machine learning pipelines.
          </p>

          {/* Filter Tabs */}
          {groups.length > 2 && (
            <div className="mt-6 flex flex-wrap gap-5 text-[13px] border-t border-gray-200 pt-4">
              {groups.map((grp) => {
                const active = activeGroup === grp;
                return (
                  <button
                    key={grp}
                    type="button"
                    onClick={() => setActiveGroup(grp)}
                    className={`pb-1 border-b transition-colors cursor-pointer ${
                      active
                        ? 'border-gray-800 text-gray-900 font-medium'
                        : 'border-transparent text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    {grp}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Full-Width Asymmetric Case-Study Rows */}
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-6 divide-y divide-gray-200">
        {filtered.map((project, idx) => (
          <article
            key={project.id || project.name}
            className="py-9 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 lg:gap-12 items-start"
          >
            {/* Left Meta Rail */}
            <div className="space-y-3">
              <div>
                <p className="text-xs font-mono text-gray-400">
                  {String(idx + 1).padStart(2, '0')} · {project.category}
                </p>
                <h2 className="text-lg font-semibold text-gray-900 mt-1">
                  {project.name}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-[13px] font-medium">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 text-gray-700 hover:text-gray-900 underline decoration-gray-300 underline-offset-4"
                  >
                    Live
                    <ArrowUpRight className="w-3.5 h-3.5 text-gray-500" />
                  </a>
                )}
                {project.codeUrl && (
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 text-gray-700 hover:text-gray-900 underline decoration-gray-300 underline-offset-4"
                  >
                    GitHub
                    <ArrowUpRight className="w-3.5 h-3.5 text-gray-500" />
                  </a>
                )}
              </div>

              {project.stack?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono text-gray-600 bg-gray-50 border border-gray-200 px-2 py-0.5 rounded-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Right Dynamic Description & Features */}
            <div className="min-w-0">
              {project.summary && (
                <p className="text-sm sm:text-[15px] text-gray-800 leading-relaxed font-normal">
                  {project.summary}
                </p>
              )}

              {project.highlights?.length > 0 && (
                <ul className="mt-4 space-y-2 border-l-2 border-gray-200 pl-4">
                  {project.highlights.map((item, hIdx) => (
                    <FeatureItem key={hIdx} text={item} />
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}


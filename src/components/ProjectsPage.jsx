import { useEffect, useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import DropdownSelect from './DropdownSelect';

function FeatureItem({ text }) {
  const colonIdx = text.indexOf(':');
  if (colonIdx > 0 && colonIdx < 48) {
    const label = text.slice(0, colonIdx).trim();
    const rest = text.slice(colonIdx + 1).trim();
    return (
      <li className="text-sm text-gray-700 leading-relaxed">
        <span className="font-medium text-gray-900">{label}:</span> {rest}
      </li>
    );
  }
  return <li className="text-sm text-gray-700 leading-relaxed">{text}</li>;
}

export default function ProjectsPage({ projects, initialProjectId }) {
  const [selectedId, setSelectedId] = useState(
    () => (projects?.some((p) => p.id === initialProjectId) ? initialProjectId : projects?.[0]?.id)
  );

  useEffect(() => {
    if (initialProjectId && projects?.some((p) => p.id === initialProjectId)) {
      setSelectedId(initialProjectId);
    }
  }, [initialProjectId, projects]);

  if (!projects?.length) return null;

  const project = projects.find((p) => p.id === selectedId) || projects[0];
  const hasDetails = Boolean(project.details?.length);
  const hasHighlights = Boolean(project.highlights?.length);

  return (
    <div>
      {/* Page Header Band */}
      <div className="w-full bg-gray-50/80 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-10 py-8 sm:py-10">
          <p className="text-xs font-mono uppercase tracking-widest text-gray-500">
            02 / Projects
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-gray-900 mt-1.5">
            Engineering &amp; Software Projects
          </h1>
          <p className="text-sm sm:text-[15px] leading-relaxed text-gray-600 mt-2">
            Full-stack web platforms, networked Java applications, and machine learning pipelines—covering system architecture, core features, and technical implementation.
          </p>

          <DropdownSelect
            label={`Select Project (${projects.length})`}
            ariaLabel="Engineering projects"
            selectedId={project.id}
            options={projects.map((item) => ({
              id: item.id,
              meta: [item.group || item.category, item.award].filter(Boolean).join(' · '),
              title: item.name,
            }))}
            onSelect={(nextId) => {
              setSelectedId(nextId);
              window.location.hash = `#/projects/${nextId}`;
            }}
          />
        </div>
      </div>

      {/* Editorial Project Dossier (Matches ResearchPage Layout) */}
      <article className="max-w-6xl mx-auto px-5 sm:px-10 py-10 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8 lg:gap-12 items-start">
          {/* Left Sticky Metadata Rail */}
          <aside className="lg:sticky lg:top-20 space-y-5">
            <div className="border-t border-gray-300 pt-4 space-y-3 text-[13px]">
              {project.category && (
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400">
                    Category
                  </p>
                  <p className="text-gray-900 font-medium mt-0.5">{project.category}</p>
                </div>
              )}

              {project.award && (
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400">
                    Recognition
                  </p>
                  <p className="text-gray-800 mt-0.5 leading-snug">{project.award}</p>
                </div>
              )}

              {project.stack?.length > 0 && (
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono text-gray-700 bg-gray-50 border border-gray-200 px-2 py-0.5 rounded-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {(project.liveUrl || project.codeUrl) && (
              <div className="border-t border-gray-200 pt-4 flex flex-col gap-2 text-[13px]">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-gray-700 hover:text-gray-900 underline decoration-gray-300 underline-offset-4 w-fit"
                  >
                    Live Deployment
                    <ArrowUpRight className="w-3.5 h-3.5 text-gray-500" />
                  </a>
                )}
                {project.codeUrl && (
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-gray-700 hover:text-gray-900 underline decoration-gray-300 underline-offset-4 w-fit"
                  >
                    GitHub Repository
                    <ArrowUpRight className="w-3.5 h-3.5 text-gray-500" />
                  </a>
                )}
              </div>
            )}
          </aside>

          {/* Right Wide Content Column */}
          <div className="min-w-0 space-y-10">
            <header className="border-b border-gray-200 pb-7">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-gray-900 leading-snug">
                {project.name}
              </h2>
              {project.summary && (
                <p className="text-sm sm:text-[15px] text-gray-700 leading-7 mt-3.5">
                  {project.summary}
                </p>
              )}
            </header>

            {hasHighlights && (
              <section className="space-y-4">
                <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
                  <Layers className="w-4 h-4 text-gray-600" />
                  <h3 className="text-sm font-semibold uppercase tracking-wider font-mono text-gray-800">
                    Key Features &amp; Capabilities
                  </h3>
                </div>
                <ul className="space-y-2.5 border-l-2 border-gray-200 pl-4">
                  {project.highlights.map((item, idx) => (
                    <FeatureItem key={idx} text={item} />
                  ))}
                </ul>
              </section>
            )}

            {hasDetails && (
              <section className="space-y-5">
                <h3 className="text-sm font-semibold uppercase tracking-wider font-mono text-gray-800 border-b border-gray-200 pb-2">
                  Architecture &amp; Engineering Details
                </h3>

                <div className="divide-y divide-gray-200 border-b border-gray-200">
                  {project.details.map((block, idx) => (
                    <div
                      key={idx}
                      className="py-4 grid grid-cols-1 sm:grid-cols-[175px_1fr] gap-2 sm:gap-6 items-start"
                    >
                      <h4 className="text-[13px] font-semibold text-gray-900">
                        {block.label}
                      </h4>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {block.text}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

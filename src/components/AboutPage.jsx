import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Mail, MapPin } from 'lucide-react';

export default function AboutPage({ basics, research, projects, onNavigate }) {
  const [imgError, setImgError] = useState(false);
  const activeLinks = (basics.links || []).filter(
    (l) => l.url && l.url.trim() !== '' && l.label.toLowerCase() !== 'email'
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_240px] gap-10 md:gap-14 items-start">
          <div className="min-w-0">
            <p className="text-xs font-mono uppercase tracking-wider text-gray-500">
              {basics.role}
            </p>

            <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-gray-900 mt-2.5">
              {basics.name}
            </h1>

            {basics.headline && (
              <p className="text-base sm:text-[17px] font-medium text-gray-700 mt-2 leading-snug max-w-2xl">
                {basics.headline}
              </p>
            )}

            {basics.bio?.length > 0 && (
              <div className="mt-5 space-y-3 text-sm sm:text-[15px] leading-7 text-gray-600 max-w-2xl">
                {basics.bio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            )}

            {basics.interests?.length > 0 && (
              <div className="mt-6">
                <p className="text-[11px] font-mono uppercase tracking-widest text-gray-500 mb-2">
                  Research Interests
                </p>
                <div className="flex flex-wrap gap-2">
                  {basics.interests.map((interest) => (
                    <span
                      key={interest}
                      className="text-[13px] text-gray-700 bg-gray-50 border border-gray-200 px-2.5 py-0.5 rounded-sm"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Primary CTA + Clean Academic Links */}
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <button
                type="button"
                onClick={() => onNavigate('#/research', 'research')}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white bg-gray-700 border border-gray-700 px-4 py-2 rounded-sm hover:bg-gray-600 hover:border-gray-600 transition-colors cursor-pointer"
              >
                Explore Research
                <ArrowRight className="w-3.5 h-3.5 text-gray-200" />
              </button>

              {activeLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-0.5 text-sm font-medium text-gray-700 hover:text-gray-900 underline decoration-gray-300 underline-offset-4 transition-colors"
                >
                  {link.label}
                  <ArrowUpRight className="w-3.5 h-3.5 text-gray-500" />
                </a>
              ))}

              {basics.email && (
                <a
                  href={`mailto:${basics.email}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-gray-900 underline decoration-gray-300 underline-offset-4 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-gray-500" />
                  {basics.email}
                </a>
              )}
            </div>
          </div>

          {/* Right Portrait Column */}
          <aside className="w-52 sm:w-60 md:w-full">
            <div className="border border-gray-200 bg-gray-50 p-1.5 rounded-sm">
              {basics.avatar && !imgError ? (
                <img
                  src={basics.avatar}
                  alt={basics.name}
                  onError={() => setImgError(true)}
                  className="w-full aspect-[4/4.5] object-cover grayscale-[10%]"
                />
              ) : (
                <div
                  aria-label={basics.name}
                  className="w-full aspect-[4/4.5] bg-gray-100 border border-gray-200 flex items-center justify-center font-mono text-xl font-semibold text-gray-600"
                >
                  {basics.initials || 'RS'}
                </div>
              )}
            </div>

            <div className="mt-3 space-y-1 text-[13px] text-gray-600">
              {basics.affiliation && (
                <p className="font-medium text-gray-800">{basics.affiliation}</p>
              )}
              {basics.location && (
                <p className="inline-flex items-center gap-1 text-gray-500">
                  <MapPin className="w-3.5 h-3.5" />
                  {basics.location}
                </p>
              )}
            </div>
          </aside>
        </div>
      </section>

      {/* At-a-Glance Academic Highlights Band */}
      {basics.highlights?.length > 0 && (
        <section className="w-full bg-gray-50 border-y border-gray-200">
          <div className="max-w-6xl mx-auto px-6 sm:px-10 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-gray-200">
            {basics.highlights.map((item, idx) => (
              <div key={idx} className={idx > 0 ? 'lg:pl-8' : ''}>
                <p className="text-xl sm:text-2xl font-semibold font-mono tracking-tight text-gray-900">
                  {item.value}
                </p>
                <p className="text-xs sm:text-[13px] text-gray-600 mt-1">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Selected Work Overview — keeps About concise & navigates to dedicated pages */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 py-12 md:py-14 space-y-12">
        {/* Featured Research Preview */}
        {research?.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6 lg:gap-12 items-start">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-gray-500">
                01 / Research
              </p>
              <h2 className="text-lg font-semibold text-gray-900 mt-1">
                Selected Studies
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('#/research', 'research')}
                className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium text-gray-700 hover:text-gray-900 underline decoration-gray-300 underline-offset-4 cursor-pointer"
              >
                View full research details
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
              {research.map((study) => (
                <div key={study.id} className="py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-gray-500">
                      {[study.year, study.venue, study.status].filter(Boolean).join(' · ')}
                    </p>
                    <h3 className="text-[15px] font-semibold text-gray-900 mt-1 leading-snug">
                      {study.title}
                    </h3>
                    <p className="text-[13.5px] text-gray-600 mt-1.5 leading-relaxed line-clamp-2">
                      {study.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(`#/research/${study.id}`, 'research', study.id)}
                    className="shrink-0 inline-flex items-center gap-1 text-[13px] font-medium text-gray-700 hover:text-gray-900 underline decoration-gray-300 underline-offset-4 cursor-pointer self-start"
                  >
                    Read study
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Featured Projects Preview */}
        {projects?.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6 lg:gap-12 items-start">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-gray-500">
                02 / Engineering
              </p>
              <h2 className="text-lg font-semibold text-gray-900 mt-1">
                Recent Projects
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('#/projects', 'projects')}
                className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium text-gray-700 hover:text-gray-900 underline decoration-gray-300 underline-offset-4 cursor-pointer"
              >
                Explore all projects
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
              {projects.slice(0, 3).map((project) => (
                <div key={project.id} className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <h3 className="text-[15px] font-semibold text-gray-900">
                        {project.name}
                      </h3>
                      <span className="text-xs font-mono text-gray-500">
                        {project.group || project.category}
                      </span>
                    </div>
                    <p className="text-[13.5px] text-gray-600 mt-1 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-[13px] font-medium shrink-0">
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
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}


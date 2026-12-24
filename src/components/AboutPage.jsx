import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Github, Linkedin, MapPin, Phone } from 'lucide-react';
import EmailLink from './EmailLink';

export default function AboutPage({ basics, research, projects, onNavigate }) {
  const [imgError, setImgError] = useState(false);
  const activeLinks = (basics.links || []).filter(
    (l) => l.url && l.url.trim() !== '' && l.label.toLowerCase() !== 'email'
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-5 sm:px-10 pt-8 sm:pt-10 pb-10 md:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_250px] gap-10 md:gap-14 items-start">
          {/* Left: Academic Identity, Bio & Interests */}
          <div className="min-w-0">
            <p className="text-xs font-mono uppercase tracking-wider text-gray-500">
              {basics.role}
            </p>

            <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-gray-900 mt-2">
              {basics.name}
            </h1>

            {basics.headline && (
              <p className="text-base sm:text-[17px] font-medium text-gray-700 mt-2 leading-snug">
                {basics.headline}
              </p>
            )}

            {basics.bio?.length > 0 && (
              <div className="mt-5 space-y-3 text-sm sm:text-[15px] leading-7 text-gray-600">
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
                <div className="flex flex-wrap gap-1.5">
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

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('#/research', 'research')}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white bg-gray-700 border border-gray-700 px-4 py-2 rounded-sm hover:bg-gray-600 hover:border-gray-600 transition-colors cursor-pointer"
              >
                Explore Research
                <ArrowRight className="w-3.5 h-3.5 text-gray-200" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('#/projects', 'projects')}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white bg-gray-700 border border-gray-700 px-4 py-2 rounded-sm hover:bg-gray-600 hover:border-gray-600 transition-colors cursor-pointer"
              >
                View Projects
                <ArrowRight className="w-3.5 h-3.5 text-gray-200" />
              </button>
            </div>
          </div>

          {/* Right: Balanced Academic Profile Column */}
          <aside className="w-full">
            <div className="w-52 sm:w-60 md:w-full border border-gray-200 bg-gray-50 p-1.5 rounded-sm">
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

            <div className="mt-4 pt-3.5 border-t border-gray-200 space-y-1 text-[13px]">
              {basics.affiliation && (
                <p className="font-medium text-gray-900">{basics.affiliation}</p>
              )}
              {basics.location && (
                <p className="inline-flex items-center gap-1 text-gray-500">
                  <MapPin className="w-3.5 h-3.5" />
                  {basics.location}
                </p>
              )}
            </div>

            {(activeLinks.length > 0 || basics.phone || basics.email) && (
              <div className="mt-4 pt-3.5 border-t border-gray-200 space-y-2 text-[13px]">
                <p className="text-[11px] font-mono uppercase tracking-widest text-gray-400">
                  Connect
                </p>
                <div className="flex flex-col gap-1.5">
                  {activeLinks.map((link) => {
                    const lower = link.label.toLowerCase();
                    return (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-gray-700 hover:text-gray-900 underline decoration-gray-300 underline-offset-4 w-fit"
                      >
                        {lower === 'github' && (
                          <Github className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                        )}
                        {lower === 'linkedin' && (
                          <Linkedin className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                        )}
                        <span>{link.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                      </a>
                    );
                  })}
                  {basics.phone && (
                    <a
                      href={`tel:${basics.phone.replace(/[^+\d]/g, '')}`}
                      className="inline-flex items-center gap-1.5 font-medium text-gray-700 hover:text-gray-900 underline decoration-gray-300 underline-offset-4 w-fit"
                    >
                      <Phone className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                      <span>{basics.phone}</span>
                    </a>
                  )}
                  {basics.email && <EmailLink email={basics.email} />}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* At-a-Glance Academic Highlights Band */}
      {basics.highlights?.length > 0 && (
        <section className="w-full bg-gray-50 border-y border-gray-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-10 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-0 divide-y sm:divide-y-0 lg:divide-x divide-gray-200">
            {basics.highlights.map((item, idx) => (
              <div
                key={idx}
                className={`${idx > 0 ? 'pt-4 sm:pt-0 lg:pl-8' : ''}`}
              >
                <p className="text-lg sm:text-xl font-semibold font-mono tracking-tight text-gray-900">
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

      {/* Selected Work Overview */}
      <section className="max-w-6xl mx-auto px-5 sm:px-10 py-10 md:py-14 space-y-12">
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
                02 / Projects
              </p>
              <h2 className="text-lg font-semibold text-gray-900 mt-1">
                Engineering Projects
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
              {projects.map((project) => (
                <div key={project.id} className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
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
                  <button
                    type="button"
                    onClick={() => onNavigate(`#/projects/${project.id}`, 'projects', project.id)}
                    className="shrink-0 inline-flex items-center gap-1 text-[13px] font-medium text-gray-700 hover:text-gray-900 underline decoration-gray-300 underline-offset-4 cursor-pointer self-start"
                  >
                    View project
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

import { ArrowUpRight, FileText, Mail } from 'lucide-react';

export default function ExperiencePage({ experience, basics }) {
  return (
    <div>
      {/* Page Header Band */}
      <div className="w-full bg-gray-50/80 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-8 sm:py-10">
          <p className="text-xs font-mono uppercase tracking-widest text-gray-500">
            04 / Experience
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-gray-900 mt-1.5">
            Teaching &amp; Professional Experience
          </h1>
          <p className="text-sm text-gray-600 mt-2 max-w-2xl">
            Academic mentoring, laboratory instruction, and roles where I contributed to student learning and engineering teams.
          </p>
        </div>
      </div>

      {/* Experience Rows */}
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-6 divide-y divide-gray-200">
        {experience?.map((exp, idx) => (
          <article
            key={idx}
            className="py-9 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-4 lg:gap-12 items-start"
          >
            <div>
              <p className="text-[13px] font-mono text-gray-600 font-medium">
                {exp.period}
              </p>
            </div>

            <div className="min-w-0">
              <h2 className="text-lg font-semibold text-gray-900">
                {exp.role}
              </h2>
              <p className="text-sm text-gray-600 mt-1">{exp.organization}</p>

              {exp.highlights?.length > 0 && (
                <ul className="mt-4 space-y-2 border-l-2 border-gray-200 pl-4 text-sm text-gray-700">
                  {exp.highlights.map((point, pIdx) => (
                    <li key={pIdx} className="leading-relaxed">
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}

        {/* Open To Opportunities Contact Band */}
        <section className="py-10 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-4 lg:gap-12 items-start">
          <p className="text-xs font-mono uppercase tracking-widest text-gray-500 pt-1">
            Availability
          </p>
          <div>
            <h2 className="text-base font-semibold text-gray-900">
              Open to ML/AI Engineer, Intern &amp; Research Assistant Roles
            </h2>
            <p className="text-sm text-gray-600 mt-1.5 max-w-2xl leading-relaxed">
              Feel free to reach out for research collaborations, graduate lab inquiries, or engineering opportunities.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-5 text-[13px] font-medium">
              {basics?.email && (
                <a
                  href={`mailto:${basics.email}`}
                  className="inline-flex items-center gap-1.5 text-gray-800 hover:text-gray-900 underline decoration-gray-300 underline-offset-4"
                >
                  <Mail className="w-3.5 h-3.5 text-gray-500" />
                  {basics.email}
                </a>
              )}
              {basics?.cvUrl && (
                <a
                  href={basics.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-gray-800 hover:text-gray-900 underline decoration-gray-300 underline-offset-4"
                >
                  <FileText className="w-3.5 h-3.5 text-gray-500" />
                  Download CV
                  <ArrowUpRight className="w-3.5 h-3.5 text-gray-500" />
                </a>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}


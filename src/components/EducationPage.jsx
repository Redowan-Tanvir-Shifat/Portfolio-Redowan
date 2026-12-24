export default function EducationPage({ education }) {
  if (!education) return null;
  const { degrees, honors, skills } = education;

  return (
    <div>
      {/* Page Header Band */}
      <div className="w-full bg-gray-50/80 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-10 py-8 sm:py-10">
          <p className="text-xs font-mono uppercase tracking-widest text-gray-500">
            03 / Education
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-gray-900 mt-1.5">
            Academic Background &amp; Skills
          </h1>
          <p className="text-sm sm:text-[15px] leading-relaxed text-gray-600 mt-2">
            Academic degrees, merit tuition scholarships, competition honors, and technical competencies spanning machine learning, deep learning, bioinformatics, computational biology, and full-stack software engineering.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-10 py-6 divide-y divide-gray-200">
        {/* Degrees Band */}
        {degrees?.length > 0 && (
          <section className="py-9 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6 lg:gap-12 items-start">
            <h2 className="text-xs font-mono uppercase tracking-widest text-gray-500 pt-1">
              Academic Degrees
            </h2>

            <div className="space-y-6">
              {degrees.map((edu, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1 sm:gap-6 items-baseline"
                >
                  <span className="text-[13px] font-mono text-gray-500">
                    {edu.period}
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-gray-900">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-gray-700 mt-0.5">{edu.institution}</p>
                    {edu.details && (
                      <p className="text-[13.5px] text-gray-600 mt-1 leading-relaxed">
                        {edu.details}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Honors & Scholarships Band */}
        {honors?.length > 0 && (
          <section className="py-9 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6 lg:gap-12 items-start">
            <h2 className="text-xs font-mono uppercase tracking-widest text-gray-500 pt-1">
              Honors &amp; Scholarships
            </h2>

            <ul className="divide-y divide-gray-200 border-t border-b border-gray-200">
              {honors.map((item, idx) => (
                <li
                  key={idx}
                  className="py-3.5 text-sm text-gray-800 leading-relaxed flex items-baseline gap-3"
                >
                  <span className="font-mono text-xs text-gray-400 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Technical Skills Matrix */}
        {skills?.length > 0 && (
          <section className="py-9 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6 lg:gap-12 items-start">
            <h2 className="text-xs font-mono uppercase tracking-widest text-gray-500 pt-1">
              Technical Skills
            </h2>

            <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
              {skills.map((group) => (
                <div
                  key={group.category}
                  className="py-4 grid grid-cols-1 sm:grid-cols-[175px_1fr] gap-1.5 sm:gap-6 items-baseline"
                >
                  <h3 className="text-[13px] font-mono font-medium text-gray-600">
                    {group.category}
                  </h3>
                  <p className="text-sm text-gray-800 leading-relaxed">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}


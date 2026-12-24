import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Database } from 'lucide-react';
import DropdownSelect from './DropdownSelect';

function ResultsTable({ table }) {
  if (!table || !table.columns?.length || !table.rows?.length) return null;
  const isWide = table.columns.length > 5;

  return (
    <div>
      {table.caption && (
        <p className="text-[13px] font-medium text-gray-700 mb-2.5">{table.caption}</p>
      )}
      <div className="overflow-x-auto">
        <table
          className={`w-full border-collapse border-t-2 border-b-2 border-gray-500 ${
            isWide ? 'text-[12px]' : 'text-[13px]'
          }`}
        >
          <thead>
            <tr className="border-b border-gray-300 text-gray-800 bg-gray-50">
              {table.columns.map((col, idx) => (
                <th
                  key={idx}
                  className={`${
                    isWide ? 'py-2 px-2' : 'py-2.5 px-3'
                  } font-semibold whitespace-nowrap ${
                    idx > 0 ? 'text-right' : 'text-left'
                  }`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 font-mono tabular-nums">
            {table.rows.map((row, rIdx) => {
              const isHighlighted = table.highlightRow === rIdx;
              return (
                <tr
                  key={rIdx}
                  className={isHighlighted ? 'bg-gray-100/90 font-semibold text-gray-900' : 'text-gray-700'}
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`${
                        isWide ? 'py-1.5 px-2' : 'py-2 px-3'
                      } whitespace-nowrap ${
                        cIdx === 0 ? 'font-sans text-left' : 'text-right'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {table.note && (
        <p className="text-xs text-gray-500 mt-2.5 leading-relaxed">{table.note}</p>
      )}
    </div>
  );
}

export default function ResearchPage({ research, selfName, initialStudyId }) {
  const [selectedId, setSelectedId] = useState(
    () => (research?.some((r) => r.id === initialStudyId) ? initialStudyId : research?.[0]?.id)
  );
  const [showBibtex, setShowBibtex] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialStudyId && research?.some((r) => r.id === initialStudyId)) {
      setSelectedId(initialStudyId);
      setShowBibtex(false);
    }
  }, [initialStudyId, research]);

  if (!research?.length) return null;

  const study = research.find((r) => r.id === selectedId) || research[0];
  const hasDatasets = Boolean(study.datasets?.length);
  const hasPreprocessing = Boolean(study.preprocessing?.length);
  const hasWorkDetails = Boolean(study.workDetails?.length);
  const hasTable = Boolean(study.resultsTable && study.resultsTable.rows?.length > 0);

  const linkItems = [
    { label: 'Paper PDF', url: study.links?.paper },
    { label: 'Code', url: study.links?.code },
    { label: 'Dataset', url: study.links?.dataset },
  ].filter((l) => l.url && l.url.trim() !== '');

  const handleCopyBibtex = async () => {
    if (!study.links?.bibtex) return;
    try {
      await navigator.clipboard.writeText(study.links.bibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setShowBibtex(true);
    }
  };

  return (
    <div>
      {/* Page Header Band */}
      <div className="w-full bg-gray-50/80 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-10 py-8 sm:py-10">
          <p className="text-xs font-mono uppercase tracking-widest text-gray-500">
            01 / Research
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-gray-900 mt-1.5">
            Research &amp; Publications
          </h1>
          <p className="text-sm sm:text-[15px] leading-relaxed text-gray-600 mt-2">
            An organized archive of my research studies across bioinformatics, spatial multi-omics, and medical image analysis—covering dataset specifications, preprocessing pipelines, problem formulation, methodology, and quantitative evaluation results.
          </p>

          <DropdownSelect
            label={`Select Research Study (${research.length})`}
            ariaLabel="Research studies"
            selectedId={study.id}
            options={research.map((item) => ({
              id: item.id,
              meta: [item.area, item.status, item.authorship].filter(Boolean).join(' · '),
              title: item.title,
            }))}
            onSelect={(nextId) => {
              setSelectedId(nextId);
              setShowBibtex(false);
              window.location.hash = `#/research/${nextId}`;
            }}
          />
        </div>
      </div>

      {/* Editorial Study Dossier */}
      <article className="max-w-6xl mx-auto px-5 sm:px-10 py-10 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8 lg:gap-12 items-start">
          {/* Left Sticky Metadata Rail */}
          <aside className="lg:sticky lg:top-20 space-y-5">
            <div className="border-t border-gray-300 pt-4 space-y-3 text-[13px]">
              {study.area && (
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400">
                    Research Area
                  </p>
                  <p className="text-gray-800 mt-0.5">{study.area}</p>
                </div>
              )}
              {study.status && (
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400">
                    Manuscript Status
                  </p>
                  <p className="text-gray-800 mt-0.5">{study.status}</p>
                </div>
              )}
              {study.authorship && (
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400">
                    Authorship
                  </p>
                  <p className="text-gray-800 mt-0.5">{study.authorship}</p>
                </div>
              )}
              {study.venue && (
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400">
                    Venue
                  </p>
                  <p className="text-gray-800 mt-0.5">{study.venue}</p>
                </div>
              )}
              {study.year && (
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400">
                    Year
                  </p>
                  <p className="text-gray-800 font-mono mt-0.5">{study.year}</p>
                </div>
              )}
              {study.funding && (
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400">
                    Funding
                  </p>
                  <p className="text-gray-800 mt-0.5 leading-snug">{study.funding}</p>
                </div>
              )}
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400">
                  Author
                </p>
                <p className="text-gray-800 mt-0.5">
                  {study.authors || selfName}
                </p>
              </div>
              {study.supervisor && (
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400">
                    Supervisor
                  </p>
                  {typeof study.supervisor === 'string' ? (
                    <p className="text-gray-800 mt-0.5">{study.supervisor}</p>
                  ) : (
                    <div className="mt-0.5 leading-snug">
                      <p className="text-gray-800">{study.supervisor.name}</p>
                      {study.supervisor.affiliation && (
                        <p className="text-xs text-gray-500 mt-0.5">
                          {study.supervisor.affiliation}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {(linkItems.length > 0 || study.links?.bibtex) && (
              <div className="border-t border-gray-200 pt-4 flex flex-col gap-2 text-[13px]">
                {linkItems.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-gray-700 hover:text-gray-900 underline decoration-gray-300 underline-offset-4"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3.5 h-3.5 text-gray-500" />
                  </a>
                ))}
                {study.links?.bibtex && (
                  <button
                    type="button"
                    onClick={() => setShowBibtex((v) => !v)}
                    className="text-left text-gray-700 hover:text-gray-900 underline decoration-gray-300 underline-offset-4 cursor-pointer"
                  >
                    {showBibtex ? 'Hide BibTeX' : 'Cite (BibTeX)'}
                  </button>
                )}
              </div>
            )}
          </aside>

          {/* Right Wide Content Column */}
          <div className="min-w-0 space-y-10">
            {/* Title & Abstract */}
            <header className="border-b border-gray-200 pb-7">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-gray-900 leading-snug">
                {study.title}
              </h2>
              {study.summary && (
                <p className="text-sm sm:text-[15px] text-gray-700 leading-7 mt-3.5">
                  {study.summary}
                </p>
              )}

              {showBibtex && study.links?.bibtex && (
                <div className="mt-4 border border-gray-200 bg-gray-50 rounded-sm p-3.5">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-mono text-gray-500">BIBTEX</span>
                    <button
                      type="button"
                      onClick={handleCopyBibtex}
                      className="inline-flex items-center gap-1 text-xs font-mono text-gray-700 hover:text-gray-900 cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <pre className="text-[12.5px] font-mono text-gray-800 overflow-x-auto whitespace-pre-wrap">
                    {study.links.bibtex}
                  </pre>
                </div>
              )}
            </header>

            {/* Section 1: Dataset Specification & Preprocessing */}
            {(hasDatasets || hasPreprocessing) && (
              <section className="space-y-5">
                <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
                  <Database className="w-4 h-4 text-gray-600" />
                  <h3 className="text-sm font-semibold uppercase tracking-wider font-mono text-gray-800">
                    Dataset Specification &amp; Preprocessing
                  </h3>
                </div>

                {hasDatasets && (
                  <div className="space-y-3">
                    {study.datasets.map((ds, idx) => (
                      <div
                        key={idx}
                        className="border border-gray-200 bg-gray-50/70 rounded-sm p-4"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-[15px] font-semibold text-gray-900">
                            <span className="font-mono text-xs text-gray-400 mr-2">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            {ds.name}
                          </h4>
                          {ds.url && (
                            <a
                              href={ds.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-0.5 text-[13px] font-medium text-gray-700 hover:text-gray-900 underline decoration-gray-300 underline-offset-4"
                            >
                              Dataset Link
                              <ArrowUpRight className="w-3.5 h-3.5 text-gray-500" />
                            </a>
                          )}
                        </div>
                        {ds.modality && (
                          <p className="text-xs font-mono text-gray-500 mt-1">
                            {ds.modality}
                          </p>
                        )}
                        {ds.details && (
                          <p className="text-[13.5px] text-gray-700 leading-relaxed mt-1.5">
                            {ds.details}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {hasPreprocessing && (
                  <div className="pt-2">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-gray-500 mb-3">
                      Preprocessing Pipeline
                    </h4>
                    <ul className="space-y-2.5 border-l-2 border-gray-200 pl-4 text-[13.5px] sm:text-sm text-gray-700">
                      {study.preprocessing.map((step, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}

            {/* Section 2: Research Work Details */}
            {hasWorkDetails && (
              <section className="space-y-5">
                <h3 className="text-sm font-semibold uppercase tracking-wider font-mono text-gray-800 border-b border-gray-200 pb-2">
                  Research Work Details
                </h3>

                <div className="divide-y divide-gray-200 border-b border-gray-200">
                  {study.workDetails.map((block, idx) => (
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

            {/* Section 3: Output Table (if available) */}
            {hasTable && (
              <section className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider font-mono text-gray-800 border-b border-gray-200 pb-2">
                  Output &amp; Evaluation Results
                </h3>
                <ResultsTable table={study.resultsTable} />
              </section>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}


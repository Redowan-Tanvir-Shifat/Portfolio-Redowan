import { useEffect, useState } from 'react';
import portfolio from './data/portfolio.json';
import Navbar from './components/Navbar';
import AboutPage from './components/AboutPage';
import ResearchPage from './components/ResearchPage';
import ProjectsPage from './components/ProjectsPage';
import EducationPage from './components/EducationPage';
import ExperiencePage from './components/ExperiencePage';

function parseHashRoute(hash) {
  const clean = (hash || '#/').replace(/^#\/?/, '').trim();
  if (!clean || clean === 'about') return { page: 'about', itemId: null };
  if (clean.startsWith('research/')) {
    return { page: 'research', itemId: clean.slice('research/'.length) };
  }
  if (clean === 'research') return { page: 'research', itemId: null };
  if (clean.startsWith('projects/')) {
    return { page: 'projects', itemId: clean.slice('projects/'.length) };
  }
  if (clean === 'projects') return { page: 'projects', itemId: null };
  if (clean === 'education') return { page: 'education', itemId: null };
  if (clean === 'experience') return { page: 'experience', itemId: null };
  return { page: 'about', itemId: null };
}

export default function App() {
  const { basics, research, projects, education, experience } = portfolio;
  const currentYear = new Date().getFullYear();

  const [route, setRoute] = useState(() => parseHashRoute(window.location.hash));

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (href, pageId, itemId = null) => {
    if (window.location.hash !== href) {
      window.location.hash = href;
    } else {
      setRoute({ page: pageId, itemId });
    }
    if (!itemId) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-gray-800">
      <Navbar
        name={basics.name}
        cvUrl={basics.cvUrl}
        currentPage={route.page}
        onNavigate={handleNavigate}
      />

      <main className="flex-1 w-full">
        {route.page === 'about' && (
          <AboutPage
            basics={basics}
            research={research}
            projects={projects}
            onNavigate={handleNavigate}
          />
        )}
        {route.page === 'research' && (
          <ResearchPage
            research={research}
            selfName={basics.name}
            initialStudyId={route.itemId}
          />
        )}
        {route.page === 'projects' && (
          <ProjectsPage
            projects={projects}
            initialProjectId={route.itemId}
          />
        )}
        {route.page === 'education' && <EducationPage education={education} />}
        {route.page === 'experience' && (
          <ExperiencePage experience={experience} basics={basics} />
        )}
      </main>

      <footer className="w-full bg-gray-50 border-t border-gray-200 mt-auto">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-5 flex flex-wrap items-center justify-between gap-3 text-[13px] text-gray-500">
          <span>
            © {currentYear} {basics.name}
          </span>
          <div className="flex flex-wrap items-center gap-4">
            {basics.links
              ?.filter((l) => l.url)
              .map((l) => (
                <a
                  key={l.label}
                  href={l.url}
                  target={l.url.startsWith('mailto:') ? undefined : '_blank'}
                  rel={l.url.startsWith('mailto:') ? undefined : 'noreferrer'}
                  className="hover:text-gray-900 transition-colors"
                >
                  {l.label}
                </a>
              ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

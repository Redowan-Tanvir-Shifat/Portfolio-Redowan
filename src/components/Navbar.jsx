import { useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'about', label: 'About', href: '#/' },
  { id: 'research', label: 'Research', href: '#/research' },
  { id: 'projects', label: 'Projects', href: '#/projects' },
  { id: 'education', label: 'Education', href: '#/education' },
  { id: 'experience', label: 'Experience', href: '#/experience' },
];

export default function Navbar({ name, cvUrl, currentPage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (e, href, id) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href, id);
  };

  return (
    <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-10 h-14 flex items-center justify-between gap-4">
        <a
          href="#/"
          onClick={(e) => handleNavClick(e, '#/', 'about')}
          className="text-sm sm:text-[15px] font-semibold tracking-tight text-gray-900 hover:text-gray-600 transition-colors truncate"
        >
          {name}
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 whitespace-nowrap transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:origin-left after:transition-transform after:duration-200 ${
                  isActive
                    ? 'text-gray-900 font-medium after:scale-x-100 after:bg-gray-700'
                    : 'text-gray-600 hover:text-gray-900 after:scale-x-0 hover:after:scale-x-100 after:bg-gray-500'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          {cvUrl && (
            <a
              href={cvUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white bg-gray-700 border border-gray-700 px-3 py-1 rounded-sm hover:bg-gray-600 hover:border-gray-600 transition-colors shrink-0"
            >
              <FileText className="w-3.5 h-3.5 text-gray-200" />
              CV
            </a>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="md:hidden p-1.5 text-gray-700 hover:text-gray-900 border border-gray-300 rounded-sm cursor-pointer"
        >
          {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-gray-200 bg-white px-5 py-3 space-y-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href, item.id)}
                className={`block py-1.5 text-sm border-l-2 pl-3 transition-colors ${
                  isActive
                    ? 'border-gray-700 text-gray-900 font-medium'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          {cvUrl && (
            <a
              href={cvUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-white bg-gray-700 px-3 py-1.5 rounded-sm"
            >
              <FileText className="w-3.5 h-3.5 text-gray-200" />
              Download CV
            </a>
          )}
        </nav>
      )}
    </header>
  );
}

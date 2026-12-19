import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export default function DropdownSelect({
  label,
  ariaLabel,
  options,
  selectedId,
  onSelect,
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (!options?.length) return null;

  const active = options.find((o) => o.id === selectedId) || options[0];

  return (
    <div className="mt-6 border-t border-gray-200 pt-5" ref={containerRef}>
      {label && (
        <span className="block text-xs font-mono uppercase tracking-wider text-gray-500 mb-2">
          {label}
        </span>
      )}

      <div className="relative">
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="w-full flex items-center justify-between gap-3 text-left bg-white hover:bg-gray-50 border border-gray-300 hover:border-gray-400 rounded-sm px-4 py-2 text-sm font-medium text-gray-900 transition-colors cursor-pointer"
        >
          <span className="truncate">
            {active.meta ? `${active.meta} — ${active.title}` : active.title}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-150 ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>

        {open && (
          <ul
            role="listbox"
            aria-label={ariaLabel || label || 'Options'}
            className="absolute left-0 right-0 z-20 mt-1.5 bg-gray-50 border border-gray-300 rounded-sm divide-y divide-gray-200 max-h-60 overflow-y-auto"
          >
            {options.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <li key={item.id} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      onSelect(item.id);
                    }}
                    className="w-full text-left px-3.5 py-2 flex items-center justify-between gap-3 bg-gray-50 hover:bg-gray-200 text-gray-900 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      {item.meta && (
                        <span className="block text-[11px] font-mono text-gray-500">
                          {item.meta}
                        </span>
                      )}
                      <span
                        className={`block text-[13.5px] whitespace-normal leading-snug ${
                          isSelected ? 'font-semibold text-gray-900' : 'font-medium text-gray-800'
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>
                    {isSelected && (
                      <Check className="w-4 h-4 text-gray-700 shrink-0" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}


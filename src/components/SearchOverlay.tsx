import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface SearchResultItem {
  id: string;
  group: 'Projects' | 'Business Divisions' | 'Journal' | 'Careers' | 'Pages';
  title: string;
  subtitle: string;
  href: string;
}

const GENERAL_PAGES: SearchResultItem[] = [
  {
    id: 'page-about',
    group: 'Pages',
    title: 'About JOOPMAN',
    subtitle: 'Family-enterprise heritage since 1979, 2018 brand relaunch, values, safety, and U.S., Nigeria & South Africa presence.',
    href: '/about',
  },
  {
    id: 'page-businesses',
    group: 'Pages',
    title: 'Businesses Overview',
    subtitle: 'Multidisciplinary capabilities across construction, architecture, BIM, drone surveying, and sustainability.',
    href: '/businesses',
  },
  {
    id: 'page-cei',
    group: 'Pages',
    title: 'Construction Engineering & Inspection (CEI)',
    subtitle: 'Structural, residential & commercial, bridge & roadway, and ITS inspection services.',
    href: '/services/construction-engineering-inspection',
  },
  {
    id: 'page-projects',
    group: 'Pages',
    title: 'Projects Portfolio',
    subtitle: 'Filterable hospitality, institutional, civic, residential, and public-realm works.',
    href: '/projects',
  },
  {
    id: 'page-products',
    group: 'Pages',
    title: 'Building Products',
    subtitle: 'Concrete blocks, interlocking paving stones, concrete kerbs, and procurement orders.',
    href: '/products',
  },
  {
    id: 'page-innovation',
    group: 'Pages',
    title: 'Innovation & Digital Construction',
    subtitle: 'BIM, Virtual Design and Construction, drone mapping, VR/AR visualization, and data-supported delivery.',
    href: '/innovation',
  },
  {
    id: 'page-sustainability',
    group: 'Pages',
    title: 'Sustainability & Green Building',
    subtitle: 'Climate-responsive design, LEED-related services, biophilic architecture, and lifecycle durability.',
    href: '/sustainability',
  },
  {
    id: 'page-careers',
    group: 'Pages',
    title: 'Careers at JOOPMAN',
    subtitle: 'Culture, safety values, professional development, and career opportunities.',
    href: '/careers',
  },
  {
    id: 'page-contact',
    group: 'Pages',
    title: 'Contact JOOPMAN',
    subtitle: 'Corporate, project, and regional enquiries for the United States, Nigeria and South Africa.',
    href: '/contact',
  },
];

const SEARCH_QUERY_STORAGE_KEY = 'joopman-search-query';

function getInitialSearchQuery(): string {
  try {
    return window.sessionStorage.getItem(SEARCH_QUERY_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const { cms } = useCms();
  const navigate = useNavigate();
  const [query, setQuery] = useState<string>(getInitialSearchQuery);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      if (query) {
        window.sessionStorage.setItem(SEARCH_QUERY_STORAGE_KEY, query);
      } else {
        window.sessionStorage.removeItem(SEARCH_QUERY_STORAGE_KEY);
      }
    } catch {
      // Ignore storage write errors
    }
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const allSearchItems = useMemo<SearchResultItem[]>(() => {
    const projectItems: SearchResultItem[] = cms.projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      title: p.title,
      subtitle: `${p.location} · ${p.sector} · ${p.businessDivision}`,
      href: `/projects/${p.slug}`,
    }));

    const businessItems: SearchResultItem[] = cms.businesses.map((b) => ({
      id: `biz-${b.id}`,
      group: 'Business Divisions',
      title: b.title,
      subtitle: b.summary,
      href: `/businesses/${b.slug}`,
    }));

    const journalItems: SearchResultItem[] = cms.journal.map((j) => ({
      id: `jour-${j.id}`,
      group: 'Journal',
      title: j.title,
      subtitle: `${j.category} · ${j.publicationDate} — ${j.summary}`,
      href: `/journal/${j.slug}`,
    }));

    const careerItems: SearchResultItem[] = cms.careers
      .filter((c) => !c.isDraft)
      .map((c) => ({
        id: `job-${c.id}`,
        group: 'Careers',
        title: c.title,
        subtitle: `${c.department} · ${c.location}`,
        href: `/careers/${c.slug}`,
      }));

    return [
      ...projectItems,
      ...businessItems,
      ...journalItems,
      ...careerItems,
      ...GENERAL_PAGES,
    ];
  }, [cms]);

  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    return allSearchItems.filter((item) => {
      const haystack = `${item.title} ${item.subtitle} ${item.group}`.toLowerCase();
      return tokens.every((token) => haystack.includes(token));
    });
  }, [allSearchItems, query]);

  const groupedResults = useMemo(() => {
    const groups: Record<string, SearchResultItem[]> = {};
    filteredResults.forEach((item) => {
      if (!groups[item.group]) groups[item.group] = [];
      groups[item.group].push(item);
    });
    return groups;
  }, [filteredResults]);

  if (!isOpen) return null;

  const quickQueries = [
    'CEI Inspection',
    'Building Products',
    'BIM',
    'Drone Surveying',
    'Sustainability',
    '1979 Heritage',
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search JOOPMAN website"
      data-lenis-prevent
      className="fixed inset-0 z-[70] flex flex-col bg-[#0B0B0C]/95 text-white backdrop-blur-md"
    >
      <div className="mx-auto flex w-full max-w-[1180px] items-center justify-between border-b border-neutral-800 px-6 py-5 lg:px-10">
        <span className="text-xs font-semibold tracking-[0.16em] text-[#FFC400]">
          JOOPMAN SITE SEARCH
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close search overlay"
          className="inline-flex min-h-[42px] items-center gap-2 border border-neutral-700 px-4 py-2 text-xs font-semibold tracking-[0.12em] text-neutral-200 transition-colors hover:border-white hover:text-white cursor-pointer"
        >
          <span>CLOSE (ESC)</span>
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div
        data-lenis-prevent
        className="mx-auto w-full max-w-[1180px] flex-1 overflow-y-auto px-6 py-8 lg:px-10 lg:py-12"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (filteredResults.length > 0) {
              navigate(filteredResults[0].href);
              onClose();
            }
          }}
          className="relative"
        >
          <label htmlFor="joopman-global-search" className="sr-only">
            Search projects, businesses, journal stories, careers, and pages
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-0 h-6 w-6 -translate-y-1/2 text-[#FFC400]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            id="joopman-global-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, capabilities, locations, or journal topics..."
            className="w-full border-b-2 border-neutral-700 bg-transparent py-4 pr-12 pl-10 font-display text-xl font-medium text-white placeholder:text-neutral-500 focus:border-[#FFC400] focus:outline-none sm:text-3xl"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="absolute top-1/2 right-0 -translate-y-1/2 p-2 text-xs font-semibold tracking-wider text-neutral-400 hover:text-white cursor-pointer"
            >
              CLEAR
            </button>
          )}
        </form>

        {!query.trim() ? (
          <div className="mt-10 space-y-8">
            <div>
              <p className="mb-4 text-xs font-semibold tracking-[0.14em] text-neutral-400">
                SUGGESTED SEARCHES
              </p>
              <div className="flex flex-wrap gap-2.5">
                {quickQueries.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="border border-neutral-800 bg-[#141416] px-4 py-2.5 text-xs font-medium tracking-wide text-neutral-200 transition-colors hover:border-[#FFC400] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-neutral-800 pt-8 sm:grid-cols-3">
              <div>
                <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-neutral-400">
                  FEATURED PORTFOLIO
                </p>
                {cms.projects.length === 0 ? (
                  <p className="text-sm text-neutral-400">Project case studies are coming soon.</p>
                ) : (
                <ul className="space-y-2.5 text-sm">
                  {cms.projects.slice(0, 4).map((p) => (
                    <li key={p.id}>
                      <Link
                        to={`/projects/${p.slug}`}
                        onClick={onClose}
                        className="text-neutral-300 transition-colors hover:text-[#FFC400]"
                      >
                        {p.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                )}
              </div>

              <div>
                <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-neutral-400">
                  BUSINESS DIVISIONS
                </p>
                <ul className="space-y-2.5 text-sm">
                  {cms.businesses.slice(0, 4).map((b) => (
                    <li key={b.id}>
                      <Link
                        to={`/businesses/${b.slug}`}
                        onClick={onClose}
                        className="text-neutral-300 transition-colors hover:text-[#FFC400]"
                      >
                        {b.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-neutral-400">
                  CORPORATE DIRECTORY
                </p>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link
                      to="/about"
                      onClick={onClose}
                      className="text-neutral-300 transition-colors hover:text-[#FFC400]"
                    >
                      About JOOPMAN
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/innovation"
                      onClick={onClose}
                      className="text-neutral-300 transition-colors hover:text-[#FFC400]"
                    >
                      Innovation &amp; VDC
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/sustainability"
                      onClick={onClose}
                      className="text-neutral-300 transition-colors hover:text-[#FFC400]"
                    >
                      Sustainability
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      onClick={onClose}
                      className="text-neutral-300 transition-colors hover:text-[#FFC400]"
                    >
                      Contact Us
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        ) : filteredResults.length === 0 ? (
          <div className="mt-12 border border-neutral-800 bg-[#141416] p-8 sm:p-10">
            <p className="text-lg font-medium text-white">
              No matching records found for “{query}”.
            </p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-400">
              Try searching by project location (Miami), business capability (Construction,
              Architecture, BIM, Drone Surveying), or visit our full portfolio directory.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/projects"
                onClick={onClose}
                className="inline-flex items-center gap-2 bg-[#E05206] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-white transition-colors hover:bg-[#C24504]"
              >
                <span>BROWSE ALL PROJECTS</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/businesses"
                onClick={onClose}
                className="inline-flex items-center gap-2 border border-neutral-700 px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-neutral-200 hover:border-white hover:text-white"
              >
                <span>VIEW BUSINESSES</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            <p className="text-xs font-mono tracking-wider text-neutral-400 tabular-nums">
              {filteredResults.length} {filteredResults.length === 1 ? 'RESULT' : 'RESULTS'} FOUND
            </p>

            {Object.entries(groupedResults).map(([groupName, items]) => (
              <div key={groupName}>
                <h3 className="mb-4 border-b border-neutral-800 pb-2 text-xs font-semibold tracking-[0.14em] text-[#FFC400]">
                  {groupName.toUpperCase()} ({items.length})
                </h3>
                <div className="divide-y divide-neutral-800/80">
                  {items.map((item) => (
                    <Link
                      key={item.id}
                      to={item.href}
                      onClick={onClose}
                      className="group flex items-start justify-between gap-4 py-4 transition-colors hover:bg-neutral-900/60 px-2"
                    >
                      <div>
                        <p className="font-display text-base font-medium text-white group-hover:text-[#FFC400] sm:text-lg">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-neutral-400 sm:text-sm">
                          {item.subtitle}
                        </p>
                      </div>
                      <ArrowRight
                        className="mt-1 h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#FFC400]"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

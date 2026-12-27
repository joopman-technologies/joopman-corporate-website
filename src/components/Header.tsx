import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Search, X, ArrowRight, ArrowUpRight, Building2, Compass, Layers, Newspaper, Cpu, Briefcase, Mail, Sun, Moon } from 'lucide-react';
import { JoopmanLogo } from './JoopmanLogo';
import { PlatformWordmark } from './PlatformWordmark';
import { SHOW_CEINSPECTOR, X_PROFILE_URL } from '../lib/siteConfig';
import { useCms } from '../context/CmsContext';
import { useTheme } from '../context/ThemeContext';

export interface NavDropdownItem {
  title: string;
  href: string;
  description?: string;
}

export interface NavMegaColumn {
  title: string;
  href: string;
  items: NavDropdownItem[];
}

export interface NavExternalPlatformItem {
  platformId: string;
  title: string;
  href: string;
}

export interface NavSection {
  id: string;
  label: string;
  href: string;
  badge?: string;
  icon?: any;
  items?: NavDropdownItem[];
  columns?: NavMegaColumn[];
  externalItems?: NavExternalPlatformItem[];
}

export const MAIN_NAV_ITEMS: NavSection[] = [
  {
    id: 'about',
    label: 'ABOUT',
    href: '/about',
    icon: Building2,
    items: [
      { title: 'Overview', href: '/about', description: 'Integrated built-environment group built on a 1979 family heritage.' },
      { title: 'Our Founding Ideology', href: '/vision', description: 'The four founding pillars behind everything we build.' },
      { title: 'Our Heritage', href: '/about#heritage', description: 'Family-enterprise roots since 1979; relaunched as JOOPMAN in 2018.' },
      { title: 'Global Presence', href: '/about#global', description: 'Active operations across the United States, Nigeria and South Africa.' },
      { title: 'Leadership & Governance', href: '/about#governance', description: 'Executive leadership uniting design, delivery and technology.' },
      { title: 'Careers at JOOPMAN', href: '/careers', description: 'Open roles across construction, architecture, management and field teams.' },
    ],
  },
  {
    id: 'what-we-do',
    label: 'WHAT WE DO',
    href: '/businesses',
    icon: Compass,
    columns: [
      {
        title: 'Core — Design & Delivery',
        href: '/businesses#core',
        items: [
          { title: 'Construction', href: '/businesses/construction' },
          { title: 'Architecture & Design', href: '/businesses/architecture-and-design' },
          { title: 'Project & Construction Management', href: '/businesses/project-and-construction-management' },
          { title: 'Engineering Support', href: '/businesses/engineering-support' },
          { title: 'Construction Engineering & Inspection (CEI)', href: '/businesses/construction-engineering-inspection' },
          { title: 'Sustainability & Green Building', href: '/businesses/sustainability-and-green-building', description: 'Cross-cutting practice' },
        ],
      },
      {
        title: 'Edge — Technology',
        href: '/technology',
        items: [
          { title: 'BIM & Virtual Design and Construction', href: '/businesses/bim-and-vdc' },
          { title: 'Drone Surveying & Mapping', href: '/businesses/drone-surveying-and-mapping' },
          ...(SHOW_CEINSPECTOR
            ? [{ title: 'CEinspector', href: '/technology#platforms', description: 'Inspection Management' }]
            : []),
          { title: 'JOOPR', href: '/technology#platforms', description: 'ERP & CRM' },
          { title: 'Robotics & AI', href: '/technology#robotics' },
        ],
      },
      {
        title: 'Ventures — Group Companies & Vision',
        href: '/businesses#ventures',
        items: [
          { title: 'Real Estate', href: '/vision#real-estate', description: 'South Africa brokerage & development sales' },
          { title: 'Building Products', href: '/businesses/building-products', description: 'Concrete block production in Nigeria' },
        ],
      },
    ],
  },
  {
    id: 'projects',
    label: 'PROJECTS',
    href: '/projects',
    icon: Layers,
    items: [
      { title: 'Commercial', href: '/projects?sector=Commercial', description: 'Hotels, corporate headquarters, and mixed-use buildings.' },
      { title: 'Residential', href: '/projects?sector=Residential', description: 'Custom homes and residential developments.' },
      { title: 'Infrastructure', href: '/projects?sector=Infrastructure', description: 'Road corridors, utility networks, and public civil works.' },
      { title: 'Institutional', href: '/projects?sector=Institutional', description: 'Higher education, healthcare, and public civic structures.' },
      { title: 'View All Projects', href: '/projects', description: 'Explore our complete international delivery portfolio.' },
    ],
  },
  {
    id: 'technology',
    label: 'TECHNOLOGY',
    href: '/technology',
    icon: Cpu,
    items: [
      { title: 'Overview', href: '/technology', description: 'Digital platforms and field technology developed by JOOPMAN.' },
      { title: 'Construction Robotics', href: '/technology#robotics', description: 'Quadruped site robots capturing jobsite progress and conditions.' },
      { title: 'Platforms We Build and Run', href: '/technology#platforms', description: 'Software built by JOOPMAN for factories, projects and inspections.' },
      { title: 'Connected Project Tracking', href: '/technology#tracking', description: 'Connecting field robotics, inspections and factory operations.' },
    ],
    externalItems: [
      { platformId: 'platform-joopr', title: 'JOOPR', href: 'https://joopr.io' },
      ...(SHOW_CEINSPECTOR
        ? [{ platformId: 'platform-ceinspector', title: 'CEinspector', href: 'https://ceinspector.app' }]
        : []),
    ],
  },
  {
    id: 'insights',
    label: 'INSIGHTS',
    href: '/journal',
    icon: Newspaper,
    items: [
      { title: 'Latest News', href: '/journal', description: 'Current project milestones, site progress, and company announcements.' },
      { title: 'Insights & Articles', href: '/journal', description: 'Technical perspectives on engineering, BIM, and sustainability.' },
      { title: 'Project Updates', href: '/journal', description: 'Dispatches from JOOPMAN operations across the U.S., Nigeria and South Africa.' },
    ],
  },
  {
    id: 'careers',
    label: 'CAREERS',
    href: '/careers',
    icon: Briefcase,
    items: [
      { title: 'Careers at JOOPMAN', href: '/careers', description: 'Explore open engineering, management, and field opportunities.' },
      { title: 'Our Culture & Values', href: '/careers', description: 'Safety stewardship, technical excellence, and professional growth.' },
    ],
  },
  {
    id: 'contact',
    label: 'CONTACT',
    href: '/contact',
    icon: Mail,
    items: [
      { title: 'Project Enquiries', href: '/contact', description: 'Initiate a project delivery consultation or RFP submission.' },
      { title: 'Global Offices', href: '/contact', description: 'Reach our teams in the United States, Nigeria and South Africa.' },
    ],
  },
];

interface HeaderProps {
  onOpenSearch: () => void;
}

const MOBILE_MENU_STORAGE_KEY = 'joopman-mobile-menu-open';
const MOBILE_EXPANDED_STORAGE_KEY = 'joopman-mobile-expanded';

function getInitialMobileMenuOpen(): boolean {
  try {
    return window.sessionStorage.getItem(MOBILE_MENU_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function getInitialMobileExpanded(): Record<string, boolean> {
  try {
    const raw = window.sessionStorage.getItem(MOBILE_EXPANDED_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return parsed;
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return {};
}

export function Header({ onOpenSearch }: HeaderProps) {
  const { cms } = useCms();
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(getInitialMobileMenuOpen);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>(
    getInitialMobileExpanded
  );
  const [isScrolled, setIsScrolled] = useState(false);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const prevRouteRef = useRef(`${location.pathname}${location.hash}`);

  useEffect(() => {
    try {
      if (mobileMenuOpen) {
        window.sessionStorage.setItem(MOBILE_MENU_STORAGE_KEY, 'true');
      } else {
        window.sessionStorage.removeItem(MOBILE_MENU_STORAGE_KEY);
      }
    } catch {
      // Ignore storage write errors
    }
  }, [mobileMenuOpen]);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(MOBILE_EXPANDED_STORAGE_KEY, JSON.stringify(mobileExpanded));
    } catch {
      // Ignore storage write errors
    }
  }, [mobileExpanded]);

  // Close menus on actual route or hash navigation (preserve open state on page refresh)
  useEffect(() => {
    const currentRoute = `${location.pathname}${location.hash}`;
    if (prevRouteRef.current !== currentRoute) {
      prevRouteRef.current = currentRoute;
      setMobileMenuOpen(false);
      setActiveDropdown(null);
    }
  }, [location.pathname, location.hash]);

  // Scroll detection for sticky header transition
  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 30);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Keyboard accessibility
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onOpenSearch]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleMouseEnter = (id: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    const item = MAIN_NAV_ITEMS.find((n) => n.id === id);
    if (
      item &&
      ((item.items && item.items.length > 0) || (item.columns && item.columns.length > 0))
    ) {
      setActiveDropdown(id);
    } else {
      setActiveDropdown(null);
    }
  };

  const handleMouseLeave = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const isNavActive = (item: NavSection) => {
    if (item.href === '/') {
      return location.pathname === '/';
    }
    if (item.id === 'what-we-do') {
      return (
        location.pathname === '/businesses' ||
        location.pathname.startsWith('/businesses/') ||
        location.pathname.startsWith('/services/') ||
        location.pathname === '/products' ||
        location.pathname === '/innovation' ||
        location.pathname === '/sustainability'
      );
    }
    return location.pathname === item.href || location.pathname.startsWith(`${item.href}/`);
  };

  const toggleMobileSubmenu = (id: string) => {
    setMobileExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Background styling:
  // On home page: transparent until scrolled, then dark translucent backdrop blur
  // On other pages: dark translucent backdrop blur always
  const headerBgClass = isHomePage
    ? isScrolled || activeDropdown
      ? 'bg-[#0B0B0C]/95 backdrop-blur-md border-b border-white/10 shadow-lg'
      : 'bg-transparent border-b border-white/10'
    : 'bg-[#0B0B0C]/98 backdrop-blur-md border-b border-white/10 shadow-lg';

  const activeDropdownItem = MAIN_NAV_ITEMS.find((n) => n.id === activeDropdown);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#FFC400] focus:px-4 focus:py-2.5 focus:text-xs focus:font-bold focus:tracking-wider focus:text-black"
      >
        Skip to main content
      </a>

      <header
        onMouseLeave={handleMouseLeave}
        className={`fixed top-0 right-0 left-0 transition-colors duration-250 ease-out ${
          mobileMenuOpen
            ? 'z-[60] bg-black border-b border-white/10 shadow-lg'
            : `z-50 ${headerBgClass}`
        }`}
      >
        <div className="mx-auto flex h-[70px] max-w-[1520px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[84px] lg:px-10">
          {/* LEFT: JOOPMAN LOGO */}
          <Link
            to="/"
            aria-label="JOOPMAN — Return to Home"
            className="flex items-center whitespace-nowrap shrink-0 py-1 transition-opacity duration-150 hover:opacity-90"
          >
            <JoopmanLogo variant="light" responsiveWidth={true} />
          </Link>

          {/* CENTER / RIGHT: ARCHITECTURAL NAVIGATION (1024px+ inline) */}
          <nav
            aria-label="Primary Architectural Navigation"
            className="hidden lg:flex min-w-0 items-center lg:ml-4 xl:ml-8 2xl:ml-10"
          >
            {MAIN_NAV_ITEMS.map((item, index) => {
              const active = isNavActive(item);
              const isHovered = activeDropdown === item.id;
              const hasDropdown = Boolean(
                (item.items && item.items.length > 0) || (item.columns && item.columns.length > 0)
              );

              return (
                <div
                  key={item.id}
                  className="relative flex items-center"
                  onMouseEnter={() => handleMouseEnter(item.id)}
                  onFocus={() => handleMouseEnter(item.id)}
                >
                  {/* Vertical divider line before nav items (except the first one) */}
                  {index > 0 && (
                    <span
                      className="mx-1.5 xl:mx-3 2xl:mx-4 h-3.5 w-[1px] bg-white/20 shrink-0"
                      aria-hidden="true"
                    />
                  )}

                  <Link
                    to={item.href}
                    aria-current={active ? 'page' : undefined}
                    aria-haspopup={hasDropdown ? 'true' : undefined}
                    aria-expanded={hasDropdown ? isHovered : undefined}
                    className={`group relative flex items-center gap-1 xl:gap-1.5 py-4 text-[11px] xl:text-[12px] 2xl:text-[13px] font-semibold tracking-[0.09em] xl:tracking-[0.12em] 2xl:tracking-[0.14em] uppercase whitespace-nowrap transition-colors duration-150 ${
                      active || isHovered
                        ? 'text-[#FFC400]'
                        : 'text-white hover:text-[#FFC400]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasDropdown && (
                      <ChevronDown
                        className={`h-3 w-3 opacity-60 transition-transform duration-200 group-hover:opacity-100 ${
                          isHovered ? 'rotate-180 text-[#FFC400] opacity-100' : ''
                        }`}
                        aria-hidden="true"
                      />
                    )}

                    {/* Active & Hover Yellow Underline */}
                    <span
                      aria-hidden="true"
                      className={`absolute right-0 bottom-2.5 left-0 h-[2px] bg-[#FFC400] transition-transform duration-200 ease-out origin-left ${
                        active || isHovered ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* FAR RIGHT: SEARCH ICON, THEME TOGGLE & MOBILE/TABLET MENU TOGGLE */}
          <div className="flex shrink-0 items-center gap-2 lg:gap-4 xl:gap-5">
            {/* Fine divider before utility icons on desktop */}
            <span
              className="hidden lg:block h-4 w-[1px] bg-white/25 shrink-0"
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search JOOPMAN website"
              className="flex h-10 w-10 shrink-0 items-center justify-center text-white/90 transition-colors duration-150 hover:text-[#FFC400] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFC400] cursor-pointer"
              title="Search website (⌘K / Ctrl+K)"
            >
              <Search className="h-4.5 w-4.5 stroke-[2]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to day mode' : 'Switch to night mode'}
              aria-pressed={isDark}
              title={isDark ? 'Switch to day mode' : 'Switch to night mode'}
              className="flex h-10 w-10 shrink-0 items-center justify-center text-white/90 transition-colors duration-150 hover:text-[#FFC400] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFC400] cursor-pointer"
            >
              {isDark ? (
                <Sun className="h-4.5 w-4.5 stroke-[2]" aria-hidden="true" />
              ) : (
                <Moon className="h-4.5 w-4.5 stroke-[2]" aria-hidden="true" />
              )}
            </button>

            {/* Mobile & Tablet Menu Button (<1024px) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close mobile navigation' : 'Open mobile navigation'}
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 shrink-0 items-center justify-center text-white lg:hidden focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFC400] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6 stroke-[2]" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6 stroke-[2]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* TURNER CONSTRUCTION STYLE MEGA-DROPDOWN PANEL */}
        {activeDropdownItem &&
          ((activeDropdownItem.items && activeDropdownItem.items.length > 0) ||
            (activeDropdownItem.columns && activeDropdownItem.columns.length > 0)) && (
          <div
            onMouseEnter={() => handleMouseEnter(activeDropdownItem.id)}
            onMouseLeave={handleMouseLeave}
            className="hidden lg:block absolute top-full left-0 right-0 border-t border-t-[#FFC400]/40 border-b border-white/10 bg-[#0B0B0C]/98 backdrop-blur-xl shadow-2xl transition-all duration-200 animate-in fade-in slide-in-from-top-2"
          >
            <div className="mx-auto max-w-[1520px] px-8 py-8 lg:px-12">
              <div className="grid grid-cols-12 gap-8 items-start">
                {/* Left Overview Column */}
                <div className="col-span-3 border-r border-white/10 pr-8">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#FFC400] uppercase">
                    {activeDropdownItem.icon && (
                      <activeDropdownItem.icon className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{activeDropdownItem.label}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-light leading-snug text-white tracking-tight break-words">
                    {activeDropdownItem.label === 'ABOUT' && 'Integrated Built-Environment Group'}
                    {activeDropdownItem.label === 'WHAT WE DO' && 'Design, Deliver & Digitise Infrastructure'}
                    {activeDropdownItem.label === 'PROJECTS' && 'Delivering Enduring Places'}
                    {activeDropdownItem.label === 'INSIGHTS' && 'Perspectives, Research & News'}
                    {activeDropdownItem.label === 'TECHNOLOGY' && 'Artificial Intelligence, Robotics, Software & Connected Tracking'}
                    {activeDropdownItem.label === 'CAREERS' && 'Build Your Career With Purpose'}
                    {activeDropdownItem.label === 'CONTACT' && 'Connect With Our Global Team'}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                    One group, the same capabilities in every market — leading with technology and delivery in the United States, construction and block production in Nigeria, and real estate in South Africa.
                  </p>
                  <Link
                    to={activeDropdownItem.href}
                    onClick={() => setActiveDropdown(null)}
                    className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#FFC400] transition-colors hover:text-white"
                  >
                    <span>EXPLORE ALL</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                {/* Right Links Area */}
                <div className="col-span-9">
                  {activeDropdownItem.columns && activeDropdownItem.columns.length > 0 ? (
                    <div className="grid grid-cols-3 gap-6">
                      {activeDropdownItem.columns.map((column) => (
                        <div key={column.title} className="space-y-3">
                          <Link
                            to={column.href}
                            onClick={() => setActiveDropdown(null)}
                            className="group flex items-center justify-between border-b border-white/15 pb-2.5 text-xs font-semibold tracking-[0.14em] text-[#FFC400] uppercase transition-colors hover:text-white"
                          >
                            <span>{column.title}</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </Link>
                          <ul className="space-y-1.5">
                            {column.items.map((subItem) => (
                              <li key={subItem.href + subItem.title}>
                                <Link
                                  to={subItem.href}
                                  onClick={() => setActiveDropdown(null)}
                                  className="group flex items-start justify-between gap-2 rounded-xs px-2.5 py-2 transition-colors hover:bg-white/[0.05]"
                                >
                                  <div className="min-w-0">
                                    <span className="block text-sm font-medium text-white transition-colors group-hover:text-[#FFC400]">
                                      {subItem.title}
                                    </span>
                                    {subItem.description && (
                                      <span className="mt-0.5 block text-[11px] leading-snug text-neutral-400">
                                        {subItem.description}
                                      </span>
                                    )}
                                  </div>
                                  <ArrowRight
                                    className="mt-1 h-3 w-3 shrink-0 text-neutral-500 opacity-0 -translate-x-1.5 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#FFC400]"
                                    aria-hidden="true"
                                  />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                      {activeDropdownItem.items?.map((subItem) => (
                        <Link
                          key={subItem.href + subItem.title}
                          to={subItem.href}
                          onClick={() => setActiveDropdown(null)}
                          className="group block rounded-xs border border-white/5 bg-white/[0.02] p-4 transition-all duration-150 hover:border-[#FFC400]/40 hover:bg-white/[0.05]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-white transition-colors duration-150 group-hover:text-[#FFC400]">
                              {subItem.title}
                            </span>
                            <ArrowRight
                              className="h-3.5 w-3.5 text-neutral-500 opacity-0 -translate-x-2 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#FFC400]"
                              aria-hidden="true"
                            />
                          </div>
                          {subItem.description && (
                            <p className="mt-1.5 text-xs leading-relaxed text-neutral-400 line-clamp-2">
                              {subItem.description}
                            </p>
                          )}
                        </Link>
                      ))}
                    </div>
                  )}

                  {activeDropdownItem.externalItems && activeDropdownItem.externalItems.length > 0 && (
                    <div className="mt-6 border-t border-white/10 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {activeDropdownItem.externalItems.map((ext) => {
                        const platform = cms.platforms.find((p) => p.id === ext.platformId);
                        const categoryLabel = platform?.category;
                        return (
                          <a
                            key={ext.platformId}
                            href={platform?.url || ext.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setActiveDropdown(null)}
                            aria-label={
                              categoryLabel
                                ? `${ext.title} — ${categoryLabel} (opens in a new tab)`
                                : `${ext.title} (opens in a new tab)`
                            }
                            className="group flex items-center justify-between gap-4 rounded-xs border border-white/10 bg-white/[0.03] px-5 py-3.5 transition-all duration-150 hover:border-[#FFC400]/50 hover:bg-white/[0.06]"
                          >
                            <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                              {platform ? (
                                <PlatformWordmark platform={platform} size="sm" variant="dark" />
                              ) : (
                                <span className="text-sm font-semibold text-white">{ext.title}</span>
                              )}
                              {categoryLabel && (
                                <span className="text-[11px] font-semibold tracking-[0.14em] text-neutral-400 uppercase whitespace-nowrap">
                                  <span aria-hidden="true">— </span>{categoryLabel}
                                </span>
                              )}
                            </div>
                            <ArrowUpRight
                              className="h-4 w-4 text-neutral-400 transition-colors duration-150 group-hover:text-[#FFC400] shrink-0"
                              aria-hidden="true"
                            />
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* FULL-SCREEN MOBILE & TABLET NAVIGATION PANEL — TRANSPARENT BLACK-GLASS OVERLAY */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          data-lenis-prevent
          className="fixed inset-0 z-40 flex flex-col bg-black/[0.82] backdrop-blur-[18px] backdrop-saturate-150 text-white pt-[76px] lg:hidden overflow-y-auto transition-all duration-300 ease-out animate-in fade-in"
        >
          <div className="flex-1 px-6 py-6 divide-y divide-white/10">
            {MAIN_NAV_ITEMS.map((item) => {
              const active = isNavActive(item);
              const hasSubmenu = Boolean(
                (item.items && item.items.length > 0) || (item.columns && item.columns.length > 0)
              );
              const isExpanded = mobileExpanded[item.id];

              return (
                <div key={item.id} className="py-3">
                  <div className="flex items-center justify-between">
                    <Link
                      to={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-base font-semibold tracking-[0.14em] uppercase transition-colors ${
                        active ? 'text-[#FFC400]' : 'text-white hover:text-[#FFC400]'
                      }`}
                    >
                      {item.label}
                    </Link>

                    {hasSubmenu && (
                      <button
                        type="button"
                        onClick={() => toggleMobileSubmenu(item.id)}
                        aria-expanded={isExpanded}
                        aria-label={`Toggle ${item.label} sub-links`}
                        className="p-2 text-neutral-400 hover:text-[#FFC400]"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-[#FFC400]' : ''
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {/* Expandable Submenu */}
                  {hasSubmenu && isExpanded && (
                    <div className="mt-3 pl-3 border-l border-[#FFC400]/40 space-y-2.5 pb-2">
                      {item.columns && item.columns.length > 0 ? (
                        <div className="space-y-4">
                          {item.columns.map((col) => (
                            <div key={col.title} className="space-y-2">
                              <Link
                                to={col.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block text-[11px] font-semibold tracking-[0.14em] text-[#FFC400] uppercase"
                              >
                                {col.title}
                              </Link>
                              <div className="space-y-2 pl-2">
                                {col.items.map((sub) => (
                                  <Link
                                    key={sub.href + sub.title}
                                    to={sub.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block text-xs font-medium text-neutral-300 hover:text-[#FFC400]"
                                  >
                                    {sub.title}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        item.items?.map((sub) => (
                          <Link
                            key={sub.href + sub.title}
                            to={sub.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block text-xs font-medium text-neutral-300 hover:text-[#FFC400]"
                          >
                            {sub.title}
                          </Link>
                        ))
                      )}

                      {item.externalItems && item.externalItems.length > 0 && (
                        <div className="mt-3 border-t border-white/10 pt-3 space-y-3">
                          {item.externalItems.map((ext) => {
                            const platform = cms.platforms.find((p) => p.id === ext.platformId);
                            const categoryLabel = platform?.category;
                            return (
                              <a
                                key={ext.platformId}
                                href={platform?.url || ext.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setMobileMenuOpen(false)}
                                aria-label={
                                  categoryLabel
                                    ? `${ext.title} — ${categoryLabel} (opens in a new tab)`
                                    : `${ext.title} (opens in a new tab)`
                                }
                                className="flex items-center justify-between gap-3 py-1 text-neutral-200 hover:text-[#FFC400]"
                              >
                                <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                                  {platform ? (
                                    <PlatformWordmark platform={platform} size="sm" variant="dark" />
                                  ) : (
                                    <span className="text-xs font-semibold">{ext.title}</span>
                                  )}
                                  {categoryLabel && (
                                    <span className="text-[11px] font-semibold tracking-[0.14em] text-neutral-400 uppercase whitespace-nowrap">
                                      <span aria-hidden="true">— </span>{categoryLabel}
                                    </span>
                                  )}
                                </div>
                                <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400 shrink-0" aria-hidden="true" />
                              </a>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile Footer Area — Black-Glass Overlay */}
          <div className="border-t border-white/10 p-6 bg-black/[0.5] backdrop-blur-[18px]">
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 bg-[#E05206] py-3.5 text-xs font-bold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#C24504]"
            >
              <span>WHAT DO YOU WANT TO BUILD?</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <div className="mt-5 flex items-center justify-center gap-6 text-xs font-semibold tracking-[0.14em] uppercase text-neutral-300">
              <a
                href="https://www.linkedin.com/company/joopman-africa/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="JOOPMAN on LinkedIn"
                className="transition-colors hover:text-[#FFC400]"
              >
                LINKEDIN
              </a>
              <a
                href={X_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#FFC400]"
              >
                X
              </a>
              <a
                href="https://www.instagram.com/joopman.co/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#FFC400]"
              >
                INSTAGRAM
              </a>
            </div>

            <p className="mt-4 text-center text-[11px] text-neutral-400 font-mono">
              JOOPMAN © 1979–{new Date().getFullYear()} · All Rights Reserved
            </p>
          </div>
        </div>
      )}
    </>
  );
}

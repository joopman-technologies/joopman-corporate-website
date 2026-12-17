import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Settings,
  FolderKanban,
  Building,
  BookOpen,
  Briefcase,
  Phone,
  Users,
  Download,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Eye,
  Save,
  Search,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { SeoHead } from '../components/SeoHead';
import { EvenHotelGalleryManager } from '../components/EvenHotelGalleryManager';
import { CmsData } from '../types/cms';

export function CmsManagerPage() {
  const {
    cms,
    updateCms,
    resetCms,
    subscribers,
    inquiries,
    applications,
  } = useCms();

  type CmsTab =
    | 'overview'
    | 'hero'
    | 'projects'
    | 'businesses'
    | 'journal'
    | 'careers'
    | 'contact'
    | 'submissions';
  const [searchParams, setSearchParams] = useSearchParams();
  const validTabs: CmsTab[] = [
    'overview',
    'hero',
    'projects',
    'businesses',
    'journal',
    'careers',
    'contact',
    'submissions',
  ];
  const tabParam = searchParams.get('tab') as CmsTab | null;
  const activeTab: CmsTab = tabParam && validTabs.includes(tabParam) ? tabParam : 'overview';
  const setActiveTab = (tab: CmsTab) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (tab === 'overview') next.delete('tab');
        else next.set('tab', tab);
        return next;
      },
      { replace: true }
    );
  };

  const [localCms, setLocalCms] = useState<CmsData>(cms);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  // Synchronize when cms updates externally
  const handleSaveAll = () => {
    const res = updateCms(localCms);
    if (res.ok) {
      setSaveStatus('Changes saved successfully to local storage.');
      setTimeout(() => setSaveStatus(null), 3000);
    } else {
      setSaveStatus(`Error saving changes: ${res.error}`);
    }
  };

  const handleReset = () => {
    resetCms();
    setResetConfirmOpen(false);
    setSaveStatus('CMS reset to initial verified corporate state.');
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  // Export functions
  const exportData = (type: 'json' | 'subscribers' | 'inquiries' | 'applications') => {
    let filename = `joopman-${type}-${new Date().toISOString().split('T')[0]}`;
    let content = '';
    let mime = 'text/plain';

    if (type === 'json') {
      filename += '.json';
      content = JSON.stringify(cms, null, 2);
      mime = 'application/json';
    } else if (type === 'subscribers') {
      filename += '.csv';
      content = 'ID,Email,FirstName,ConsentGiven,SubscribedAt\n' +
        subscribers.map((s) => `"${s.id}","${s.email}","${s.firstName}","${s.consentGiven}","${s.subscribedAt}"`).join('\n');
      mime = 'text/csv';
    } else if (type === 'inquiries') {
      filename += '.csv';
      content = 'ID,FullName,Email,Organization,Region,Subject,SubmittedAt\n' +
        inquiries.map((inq) => `"${inq.id}","${inq.fullName}","${inq.email}","${inq.organization}","${inq.region}","${inq.subject}","${inq.submittedAt}"`).join('\n');
      mime = 'text/csv';
    } else if (type === 'applications') {
      filename += '.csv';
      content = 'ID,Position,FullName,Email,Location,SubmittedAt\n' +
        applications.map((app) => `"${app.id}","${app.positionTitle}","${app.fullName}","${app.email}","${app.location}","${app.submittedAt}"`).join('\n');
      mime = 'text/csv';
    }

    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <SeoHead
        title="CMS & Content Governance | JOOPMAN"
        description="Internal corporate management panel for JOOPMAN content, projects, careers, and submissions."
      />

      <section className="bg-[#0B0B0C] py-10 text-white border-b border-neutral-800">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-xs font-semibold tracking-wider text-[#FFC400] uppercase">
                  LOCAL CMS MANAGER
                </span>
              </div>
              <h1 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                JOOPMAN Data Governance
              </h1>
              <p className="mt-1 text-xs text-neutral-400">
                100% Client-Side Local Storage Architecture • Zero External Server Overhead
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleSaveAll}
                className="inline-flex items-center gap-2 bg-[#E05206] px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#C24504] cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                <span>Save All Changes</span>
              </button>
              <button
                type="button"
                onClick={() => exportData('json')}
                className="inline-flex items-center gap-2 border border-neutral-700 bg-neutral-900 px-3.5 py-2 text-xs font-semibold tracking-wider text-neutral-200 uppercase hover:border-neutral-500"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Backup JSON</span>
              </button>
              <button
                type="button"
                onClick={() => setResetConfirmOpen(true)}
                className="inline-flex items-center gap-2 border border-red-900/60 bg-red-950/30 px-3.5 py-2 text-xs font-semibold tracking-wider text-red-300 uppercase hover:bg-red-900/50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset to Factory</span>
              </button>
            </div>
          </div>

          {saveStatus && (
            <div className="mt-4 border border-emerald-500/50 bg-emerald-950/40 p-3 text-xs text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>{saveStatus}</span>
            </div>
          )}
        </div>
      </section>

      {/* Navigation Tabs */}
      <div className="border-b border-neutral-200 bg-neutral-100">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <nav className="flex space-x-1 overflow-x-auto py-2">
            {[
              { id: 'overview', label: 'Dashboard & Submissions', icon: Users },
              { id: 'hero', label: 'Hero & Intro', icon: Eye },
              { id: 'projects', label: `Projects (${localCms.projects.length})`, icon: FolderKanban },
              { id: 'businesses', label: `Services & Divisions (${localCms.businesses.length})`, icon: Building },
              { id: 'journal', label: 'Journal Articles', icon: BookOpen },
              { id: 'careers', label: 'Careers & Status', icon: Briefcase },
              { id: 'contact', label: 'Offices & Regional', icon: Phone },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex shrink-0 items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'border-b-2 border-[#FFC400] bg-white text-neutral-900 shadow-sm'
                      : 'text-neutral-600 hover:bg-neutral-200/60 hover:text-neutral-900'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-[#FFC400]' : 'text-neutral-500'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="min-h-[600px] bg-neutral-50 py-10">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          {/* TAB 1: OVERVIEW & SUBMISSIONS */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Stat Cards */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div className="border border-neutral-200 bg-white p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                      Subscribers
                    </span>
                    <button
                      onClick={() => exportData('subscribers')}
                      className="text-xs text-[#FFC400] hover:underline flex items-center gap-1"
                    >
                      <Download className="h-3 w-3" /> CSV
                    </button>
                  </div>
                  <div className="mt-4 font-display text-4xl font-semibold text-neutral-900">
                    {subscribers.length}
                  </div>
                  <p className="mt-1 text-xs text-neutral-500">Stay Informed Newsletter recipients</p>
                </div>

                <div className="border border-neutral-200 bg-white p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                      Contact Enquiries
                    </span>
                    <button
                      onClick={() => exportData('inquiries')}
                      className="text-xs text-[#FFC400] hover:underline flex items-center gap-1"
                    >
                      <Download className="h-3 w-3" /> CSV
                    </button>
                  </div>
                  <div className="mt-4 font-display text-4xl font-semibold text-neutral-900">
                    {inquiries.length}
                  </div>
                  <p className="mt-1 text-xs text-neutral-500">Commercial & regional RFPs logged</p>
                </div>

                <div className="border border-neutral-200 bg-white p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                      Applications
                    </span>
                    <button
                      onClick={() => exportData('applications')}
                      className="text-xs text-[#FFC400] hover:underline flex items-center gap-1"
                    >
                      <Download className="h-3 w-3" /> CSV
                    </button>
                  </div>
                  <div className="mt-4 font-display text-4xl font-semibold text-neutral-900">
                    {applications.length}
                  </div>
                  <p className="mt-1 text-xs text-neutral-500">Candidate submissions in local pool</p>
                </div>
              </div>

              {/* Inquiries Table */}
              <div className="border border-neutral-200 bg-white p-6">
                <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-neutral-900">
                      Recent Contact Submissions
                    </h3>
                    <p className="text-xs text-neutral-500">
                      Enquiries received via the official JOOPMAN Contact form
                    </p>
                  </div>
                  <span className="font-mono text-xs text-neutral-500">
                    Total: {inquiries.length}
                  </span>
                </div>

                {inquiries.length === 0 ? (
                  <p className="py-8 text-center text-xs text-neutral-400">
                    No enquiries recorded yet. Submit a test message on /contact to see it appear here.
                  </p>
                ) : (
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-neutral-200 bg-neutral-50 text-neutral-600">
                        <tr>
                          <th className="py-2.5 px-3 font-semibold">Ref ID</th>
                          <th className="py-2.5 px-3 font-semibold">Date</th>
                          <th className="py-2.5 px-3 font-semibold">Sender</th>
                          <th className="py-2.5 px-3 font-semibold">Organization</th>
                          <th className="py-2.5 px-3 font-semibold">Region</th>
                          <th className="py-2.5 px-3 font-semibold">Subject</th>
                          <th className="py-2.5 px-3 font-semibold">Message</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-100">
                        {inquiries.map((inq) => (
                          <tr key={inq.id} className="hover:bg-neutral-50">
                            <td className="py-2 px-3 font-mono text-[#FFC400] font-semibold">{inq.id}</td>
                            <td className="py-2 px-3 text-neutral-500">
                              {new Date(inq.submittedAt).toLocaleDateString()}
                            </td>
                            <td className="py-2 px-3">
                              <div className="font-medium text-neutral-900">{inq.fullName}</div>
                              <div className="text-neutral-400">{inq.email}</div>
                            </td>
                            <td className="py-2 px-3 text-neutral-700">{inq.organization || '—'}</td>
                            <td className="py-2 px-3 text-neutral-700">{inq.region}</td>
                            <td className="py-2 px-3 font-medium text-neutral-900">{inq.subject}</td>
                            <td className="py-2 px-3 text-neutral-600 max-w-xs truncate" title={inq.message}>
                              {inq.message}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Subscribers Table */}
              <div className="border border-neutral-200 bg-white p-6">
                <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-neutral-900">
                      Stay Informed Newsletter Subscribers
                    </h3>
                    <p className="text-xs text-neutral-500">
                      Validated subscribers with positive consent verification
                    </p>
                  </div>
                  <span className="font-mono text-xs text-neutral-500">
                    Total: {subscribers.length}
                  </span>
                </div>

                {subscribers.length === 0 ? (
                  <p className="py-8 text-center text-xs text-neutral-400">
                    No subscribers logged yet. Test the footer or homepage subscription form.
                  </p>
                ) : (
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-neutral-200 bg-neutral-50 text-neutral-600">
                        <tr>
                          <th className="py-2 px-3 font-semibold">Subscriber ID</th>
                          <th className="py-2 px-3 font-semibold">Email</th>
                          <th className="py-2 px-3 font-semibold">First Name</th>
                          <th className="py-2 px-3 font-semibold">Consent</th>
                          <th className="py-2 px-3 font-semibold">Subscribed At</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-100">
                        {subscribers.map((sub) => (
                          <tr key={sub.id} className="hover:bg-neutral-50">
                            <td className="py-2 px-3 font-mono text-neutral-500">{sub.id}</td>
                            <td className="py-2 px-3 font-medium text-neutral-900">{sub.email}</td>
                            <td className="py-2 px-3 text-neutral-700">{sub.firstName || '—'}</td>
                            <td className="py-2 px-3">
                              <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 text-[10px] font-semibold">
                                Explicit Consent
                              </span>
                            </td>
                            <td className="py-2 px-3 text-neutral-500">
                              {new Date(sub.subscribedAt).toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: HERO */}
          {activeTab === 'hero' && (
            <div className="border border-neutral-200 bg-white p-8">
              <h2 className="font-display text-xl font-semibold text-neutral-900">Homepage Hero Settings</h2>
              <p className="mt-1 text-xs text-neutral-500">
                Update the primary statement displayed at the very top of JOOPMAN.
              </p>

              <div className="mt-6 space-y-6">
                <div>
                  <label className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                    Headline
                  </label>
                  <input
                    type="text"
                    value={localCms.hero.headline}
                    onChange={(e) =>
                      setLocalCms({
                        ...localCms,
                        hero: { ...localCms.hero, headline: e.target.value },
                      })
                    }
                    className="mt-2 w-full border border-neutral-300 p-2.5 text-sm text-neutral-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                    Introduction Statement
                  </label>
                  <textarea
                    rows={3}
                    value={localCms.hero.introduction}
                    onChange={(e) =>
                      setLocalCms({
                        ...localCms,
                        hero: { ...localCms.hero, introduction: e.target.value },
                      })
                    }
                    className="mt-2 w-full border border-neutral-300 p-2.5 text-sm text-neutral-900"
                  />
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                      Primary CTA Label
                    </label>
                    <input
                      type="text"
                      value={localCms.hero.primaryCtaLabel}
                      onChange={(e) =>
                        setLocalCms({
                          ...localCms,
                          hero: { ...localCms.hero, primaryCtaLabel: e.target.value },
                        })
                      }
                      className="mt-2 w-full border border-neutral-300 p-2.5 text-sm text-neutral-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                      Primary CTA Destination
                    </label>
                    <input
                      type="text"
                      value={localCms.hero.primaryCtaHref}
                      onChange={(e) =>
                        setLocalCms({
                          ...localCms,
                          hero: { ...localCms.hero, primaryCtaHref: e.target.value },
                        })
                      }
                      className="mt-2 w-full border border-neutral-300 p-2.5 text-sm text-neutral-900"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={handleSaveAll}
                    className="bg-[#E05206] px-6 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#C24504] cursor-pointer"
                  >
                    Save Hero Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
                <div>
                  <h2 className="font-display text-xl font-semibold text-neutral-900">
                    Confirmed JOOPMAN Projects ({localCms.projects.length})
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Verified portfolio entries with specifications, countries, and project scopes.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {localCms.projects.map((proj, idx) => (
                  <div key={proj.id} className="border border-neutral-200 bg-white p-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-100 pb-4">
                      <div>
                        <span className="font-mono text-xs text-neutral-400">#{proj.id}</span>
                        <h3 className="font-display text-lg font-semibold text-neutral-900">{proj.title}</h3>
                        <span className="text-xs text-[#FFC400] font-medium">{proj.location} • {proj.country}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <label className="flex items-center gap-1.5 text-xs font-medium text-neutral-700">
                          <input
                            type="checkbox"
                            checked={proj.isFeatured}
                            onChange={(e) => {
                              const next = [...localCms.projects];
                              next[idx] = { ...proj, isFeatured: e.target.checked };
                              setLocalCms({ ...localCms, projects: next });
                            }}
                            className="rounded border-neutral-300"
                          />
                          <span>Featured on Homepage</span>
                        </label>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-neutral-600 uppercase">Title</label>
                        <input
                          type="text"
                          value={proj.title}
                          onChange={(e) => {
                            const next = [...localCms.projects];
                            next[idx] = { ...proj, title: e.target.value };
                            setLocalCms({ ...localCms, projects: next });
                          }}
                          className="mt-1 w-full border border-neutral-300 p-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-neutral-600 uppercase">Sector</label>
                        <input
                          type="text"
                          value={proj.sector}
                          onChange={(e) => {
                            const next = [...localCms.projects];
                            next[idx] = { ...proj, sector: e.target.value };
                            setLocalCms({ ...localCms, projects: next });
                          }}
                          className="mt-1 w-full border border-neutral-300 p-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-neutral-600 uppercase">Role</label>
                        <input
                          type="text"
                          value={proj.joopmanRole}
                          onChange={(e) => {
                            const next = [...localCms.projects];
                            next[idx] = { ...proj, joopmanRole: e.target.value };
                            setLocalCms({ ...localCms, projects: next });
                          }}
                          className="mt-1 w-full border border-neutral-300 p-2 text-xs"
                        />
                      </div>
                    </div>

                    <div className="mt-3">
                      <label className="block text-[11px] font-semibold text-neutral-600 uppercase">Summary</label>
                      <input
                        type="text"
                        value={proj.shortDescription}
                        onChange={(e) => {
                          const next = [...localCms.projects];
                          next[idx] = { ...proj, shortDescription: e.target.value };
                          setLocalCms({ ...localCms, projects: next });
                        }}
                        className="mt-1 w-full border border-neutral-300 p-2 text-xs"
                      />
                    </div>

                    {proj.slug === 'even-hotel-miami-airport' && (
                      <EvenHotelGalleryManager
                        project={proj}
                        onUpdateGallery={(updatedGallery, newCoverKey, newCoverAlt) => {
                          const next = [...localCms.projects];
                          next[idx] = {
                            ...proj,
                            gallery: updatedGallery,
                            visualKey: newCoverKey || proj.visualKey,
                            visualAlt: newCoverAlt || proj.visualAlt,
                          };
                          setLocalCms({ ...localCms, projects: next });
                        }}
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleSaveAll}
                  className="bg-[#E05206] px-6 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#C24504] cursor-pointer"
                >
                  Save Projects
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: BUSINESSES */}
          {activeTab === 'businesses' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
                <div>
                  <h2 className="font-display text-xl font-semibold text-neutral-900">
                    Business Divisions ({localCms.businesses.length})
                  </h2>
                  <p className="text-xs text-neutral-500">
                    JOOPMAN operating divisions across Core, Edge, and Ventures.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {localCms.businesses.map((biz, idx) => (
                  <div key={biz.id} className="border border-neutral-200 bg-white p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#FFC400]">{biz.indexNumber}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-neutral-900">{biz.title}</h3>
                    <p className="mt-2 text-xs text-neutral-600 leading-relaxed">{biz.summary}</p>

                    <div className="mt-4 border-t border-neutral-100 pt-3 space-y-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-neutral-600 uppercase">
                          Division Summary
                        </label>
                        <textarea
                          rows={2}
                          value={biz.summary}
                          onChange={(e) => {
                            const next = [...localCms.businesses];
                            next[idx] = { ...biz, summary: e.target.value };
                            setLocalCms({ ...localCms, businesses: next });
                          }}
                          className="mt-1 w-full border border-neutral-300 p-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-neutral-600 uppercase">
                          Showcase Video URL (Optional)
                        </label>
                        <input
                          type="text"
                          value={biz.videoUrl || ''}
                          onChange={(e) => {
                            const next = [...localCms.businesses];
                            next[idx] = { ...biz, videoUrl: e.target.value };
                            setLocalCms({ ...localCms, businesses: next });
                          }}
                          placeholder="/assets/aistudio/..."
                          className="mt-1 w-full border border-neutral-300 p-2 text-xs font-mono"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleSaveAll}
                  className="bg-[#E05206] px-6 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#C24504] cursor-pointer"
                >
                  Save Business Divisions
                </button>
              </div>
            </div>
          )}

          {/* TAB 5: JOURNAL */}
          {activeTab === 'journal' && (
            <div className="space-y-6">
              <div className="border-b border-neutral-200 pb-4">
                <h2 className="font-display text-xl font-semibold text-neutral-900">
                  Journal Articles ({localCms.journal.length})
                </h2>
                <p className="text-xs text-neutral-500">
                  Editorial publications, project progress reports, and technical insights.
                </p>
              </div>

              <div className="space-y-4">
                {localCms.journal.map((art, idx) => (
                  <div key={art.id} className="border border-neutral-200 bg-white p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
                      <div>
                        <span className="text-xs font-semibold text-[#FFC400] uppercase">{art.category}</span>
                        <h3 className="font-display text-lg font-semibold text-neutral-900">{art.title}</h3>
                        <span className="text-xs text-neutral-400">Published: {art.publicationDate}</span>
                      </div>
                      {art.isTemporaryPlaceholder && (
                        <span className="border border-amber-300 bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-800">
                          TEMPORARY CMS PREVIEW
                        </span>
                      )}
                    </div>

                    <div className="mt-4">
                      <label className="block text-[11px] font-semibold text-neutral-600 uppercase">
                        Article Summary
                      </label>
                      <textarea
                        rows={2}
                        value={art.summary}
                        onChange={(e) => {
                          const next = [...localCms.journal];
                          next[idx] = { ...art, summary: e.target.value };
                          setLocalCms({ ...localCms, journal: next });
                        }}
                        className="mt-1 w-full border border-neutral-300 p-2 text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleSaveAll}
                  className="bg-[#E05206] px-6 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#C24504] cursor-pointer"
                >
                  Save Journal Articles
                </button>
              </div>
            </div>
          )}

          {/* TAB 6: CAREERS */}
          {activeTab === 'careers' && (
            <div className="space-y-6">
              <div className="border-b border-neutral-200 pb-4">
                <h2 className="font-display text-xl font-semibold text-neutral-900">
                  Career Positions & Draft Visibility
                </h2>
                <p className="text-xs text-neutral-500">
                  Toggle roles between Draft and Published. Draft positions are hidden from public job seekers.
                </p>
              </div>

              <div className="space-y-4">
                {localCms.careers.map((job, idx) => (
                  <div key={job.id} className="border border-neutral-200 bg-white p-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-100 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-lg font-semibold text-neutral-900">{job.title}</h3>
                          <span
                            className={`px-2 py-0.5 text-[10px] font-semibold uppercase ${
                              job.isDraft
                                ? 'bg-neutral-200 text-neutral-700'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {job.isDraft ? 'Draft (Hidden)' : 'Published (Public)'}
                          </span>
                        </div>
                        <span className="text-xs text-neutral-500">
                          {job.department} • {job.location} ({job.country})
                        </span>
                      </div>

                      <label className="flex items-center gap-2 text-xs font-medium text-neutral-700">
                        <input
                          type="checkbox"
                          checked={!job.isDraft}
                          onChange={(e) => {
                            const next = [...localCms.careers];
                            next[idx] = { ...job, isDraft: !e.target.checked };
                            setLocalCms({ ...localCms, careers: next });
                          }}
                          className="rounded border-neutral-300"
                        />
                        <span>Publish to Public</span>
                      </label>
                    </div>

                    <div className="mt-4">
                      <label className="block text-[11px] font-semibold text-neutral-600 uppercase">
                        Position Summary
                      </label>
                      <textarea
                        rows={2}
                        value={job.summary}
                        onChange={(e) => {
                          const next = [...localCms.careers];
                          next[idx] = { ...job, summary: e.target.value };
                          setLocalCms({ ...localCms, careers: next });
                        }}
                        className="mt-1 w-full border border-neutral-300 p-2 text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleSaveAll}
                  className="bg-[#E05206] px-6 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#C24504] cursor-pointer"
                >
                  Save Careers Status
                </button>
              </div>
            </div>
          )}

          {/* TAB 7: CONTACT & OFFICES */}
          {activeTab === 'contact' && (
            <div className="space-y-6">
              <div className="border-b border-neutral-200 pb-4">
                <h2 className="font-display text-xl font-semibold text-neutral-900">
                  Regional Operations & Presence Settings
                </h2>
                <p className="text-xs text-neutral-500">
                  Manage phone, address, and enquiry routing configurations for the United States, Nigeria, and South Africa.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {/* United States */}
                <div className="border border-neutral-200 bg-white p-6">
                  <h3 className="font-display text-lg font-semibold text-neutral-900">
                    United States
                  </h3>

                  <div className="mt-4 space-y-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-neutral-600 uppercase">
                        Address / Base Placeholder
                      </label>
                      <input
                        type="text"
                        value={localCms.contact.unitedStates.addressPlaceholder}
                        onChange={(e) =>
                          setLocalCms({
                            ...localCms,
                            contact: {
                              ...localCms.contact,
                              unitedStates: {
                                ...localCms.contact.unitedStates,
                                addressPlaceholder: e.target.value,
                              },
                            },
                          })
                        }
                        className="mt-1 w-full border border-neutral-300 p-2 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-neutral-600 uppercase">
                        Phone Placeholder
                      </label>
                      <input
                        type="text"
                        value={localCms.contact.unitedStates.phonePlaceholder}
                        onChange={(e) =>
                          setLocalCms({
                            ...localCms,
                            contact: {
                              ...localCms.contact,
                              unitedStates: {
                                ...localCms.contact.unitedStates,
                                phonePlaceholder: e.target.value,
                              },
                            },
                          })
                        }
                        className="mt-1 w-full border border-neutral-300 p-2 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-neutral-600 uppercase">
                        Regional Enquiry Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={localCms.contact.unitedStates.inquiryEmail}
                        placeholder="Leave blank to use contact@joopman.co"
                        onChange={(e) =>
                          setLocalCms({
                            ...localCms,
                            contact: {
                              ...localCms.contact,
                              unitedStates: {
                                ...localCms.contact.unitedStates,
                                inquiryEmail: e.target.value,
                              },
                            },
                          })
                        }
                        className="mt-1 w-full border border-neutral-300 p-2 text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Nigeria */}
                <div className="border border-neutral-200 bg-white p-6">
                  <h3 className="font-display text-lg font-semibold text-neutral-900">
                    Nigeria
                  </h3>

                  <div className="mt-4 space-y-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-neutral-600 uppercase">
                        Address / Base Placeholder
                      </label>
                      <input
                        type="text"
                        value={localCms.contact.nigeria.addressPlaceholder}
                        onChange={(e) =>
                          setLocalCms({
                            ...localCms,
                            contact: {
                              ...localCms.contact,
                              nigeria: {
                                ...localCms.contact.nigeria,
                                addressPlaceholder: e.target.value,
                              },
                            },
                          })
                        }
                        className="mt-1 w-full border border-neutral-300 p-2 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-neutral-600 uppercase">
                        Phone Placeholder
                      </label>
                      <input
                        type="text"
                        value={localCms.contact.nigeria.phonePlaceholder}
                        onChange={(e) =>
                          setLocalCms({
                            ...localCms,
                            contact: {
                              ...localCms.contact,
                              nigeria: {
                                ...localCms.contact.nigeria,
                                phonePlaceholder: e.target.value,
                              },
                            },
                          })
                        }
                        className="mt-1 w-full border border-neutral-300 p-2 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-neutral-600 uppercase">
                        Regional Enquiry Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={localCms.contact.nigeria.inquiryEmail}
                        placeholder="Leave blank to use contact@joopman.co"
                        onChange={(e) =>
                          setLocalCms({
                            ...localCms,
                            contact: {
                              ...localCms.contact,
                              nigeria: {
                                ...localCms.contact.nigeria,
                                inquiryEmail: e.target.value,
                              },
                            },
                          })
                        }
                        className="mt-1 w-full border border-neutral-300 p-2 text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* South Africa */}
                <div className="border border-neutral-200 bg-white p-6">
                  <h3 className="font-display text-lg font-semibold text-neutral-900">
                    South Africa
                  </h3>

                  <div className="mt-4 space-y-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-neutral-600 uppercase">
                        Address / Base Placeholder
                      </label>
                      <input
                        type="text"
                        value={localCms.contact.southAfrica.addressPlaceholder}
                        onChange={(e) =>
                          setLocalCms({
                            ...localCms,
                            contact: {
                              ...localCms.contact,
                              southAfrica: {
                                ...localCms.contact.southAfrica,
                                addressPlaceholder: e.target.value,
                              },
                            },
                          })
                        }
                        className="mt-1 w-full border border-neutral-300 p-2 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-neutral-600 uppercase">
                        Phone Placeholder
                      </label>
                      <input
                        type="text"
                        value={localCms.contact.southAfrica.phonePlaceholder}
                        onChange={(e) =>
                          setLocalCms({
                            ...localCms,
                            contact: {
                              ...localCms.contact,
                              southAfrica: {
                                ...localCms.contact.southAfrica,
                                phonePlaceholder: e.target.value,
                              },
                            },
                          })
                        }
                        className="mt-1 w-full border border-neutral-300 p-2 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-neutral-600 uppercase">
                        Regional Enquiry Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={localCms.contact.southAfrica.inquiryEmail}
                        placeholder="Leave blank to use contact@joopman.co"
                        onChange={(e) =>
                          setLocalCms({
                            ...localCms,
                            contact: {
                              ...localCms.contact,
                              southAfrica: {
                                ...localCms.contact.southAfrica,
                                inquiryEmail: e.target.value,
                              },
                            },
                          })
                        }
                        className="mt-1 w-full border border-neutral-300 p-2 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-neutral-600 uppercase">
                        PPRA Fidelity Fund Certificate number
                      </label>
                      <input
                        type="text"
                        value={localCms.contact.southAfrica.ppraFfcNumber || ''}
                        placeholder="Leave empty until issued"
                        onChange={(e) =>
                          setLocalCms({
                            ...localCms,
                            contact: {
                              ...localCms.contact,
                              southAfrica: {
                                ...localCms.contact.southAfrica,
                                ppraFfcNumber: e.target.value,
                              },
                            },
                          })
                        }
                        className="mt-1 w-full border border-neutral-300 p-2 text-xs"
                      />
                      <p className="mt-1 text-[11px] text-neutral-500">
                        Hidden publicly when empty. Displays &ldquo;Registered with the PPRA&rdquo; and &ldquo;FFC No.&rdquo; once entered.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleSaveAll}
                  className="bg-[#E05206] px-6 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#C24504] cursor-pointer"
                >
                  Save Regional Operations
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Reset Confirmation Modal */}
      {resetConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md border border-neutral-300 bg-white p-6 shadow-xl">
            <div className="flex items-center gap-3 text-red-600">
              <AlertTriangle className="h-6 w-6 shrink-0" />
              <h3 className="font-display text-lg font-semibold text-neutral-900">
                Confirm Factory Reset
              </h3>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-neutral-600">
              This action will reset all CMS overrides back to the original verified default data.
              Any custom edits you entered will be replaced.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setResetConfirmOpen(false)}
                className="border border-neutral-300 px-4 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="bg-red-600 px-4 py-2 text-xs font-semibold text-white uppercase hover:bg-red-700"
              >
                Reset Everything
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

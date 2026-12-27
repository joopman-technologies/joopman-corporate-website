import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, MapPin, Briefcase, CheckCircle2, Send, Building2 } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { SeoHead } from '../components/SeoHead';
import { ArchitecturalVisual } from '../components/ArchitecturalVisual';
import { TopoBackgroundLayer } from '../components/TopoBackgroundLayer';
import {
  ImageReveal,
  ParallaxFrame,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { JoopmanLoader } from '../components/JoopmanLoader';

export function CareersPage() {
  const { cms, submitApplication } = useCms();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCountry = searchParams.get('country') || 'All';
  const selectedDepartment = searchParams.get('department') || 'All';
  const setSelectedCountry = (country: string) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (!country || country === 'All') next.delete('country');
        else next.set('country', country);
        return next;
      },
      { replace: true }
    );
  };
  const setSelectedDepartment = (department: string) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (!department || department === 'All') next.delete('department');
        else next.set('department', department);
        return next;
      },
      { replace: true }
    );
  };
  const [bannerImgError, setBannerImgError] = useState(false);

  // General talent pool form state
  const [generalForm, setGeneralForm] = useState({
    fullName: '',
    email: '',
    location: '',
    portfolioOrLinkedin: '',
    coverNote: '',
  });
  const [generalFeedback, setGeneralFeedback] = useState<{
    type: 'idle' | 'submitting' | 'success' | 'error';
    message?: string;
  }>({ type: 'idle' });

  // Only public positions (hide draft positions from public view)
  const publicPositions = useMemo(() => {
    return cms.careers.filter((c) => !c.isDraft);
  }, [cms.careers]);

  const departments = useMemo(() => {
    const set = new Set<string>();
    publicPositions.forEach((p) => set.add(p.department));
    return ['All', ...Array.from(set)];
  }, [publicPositions]);

  const filteredPositions = useMemo(() => {
    return publicPositions.filter((pos) => {
      const countryMatch = selectedCountry === 'All' || pos.country === selectedCountry;
      const deptMatch = selectedDepartment === 'All' || pos.department === selectedDepartment;
      return countryMatch && deptMatch;
    });
  }, [publicPositions, selectedCountry, selectedDepartment]);

  const handleGeneralSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!generalForm.fullName.trim() || !generalForm.email.trim() || !generalForm.coverNote.trim()) {
      setGeneralFeedback({
        type: 'error',
        message: 'Please complete all required fields (Full Name, Email, and Cover Note).',
      });
      return;
    }

    setGeneralFeedback({ type: 'submitting' });

    const payload = {
      positionSlug: 'general-talent-enquiry',
      positionTitle: 'General Talent Application',
      fullName: generalForm.fullName.trim(),
      email: generalForm.email.trim(),
      location: generalForm.location.trim(),
      portfolioOrLinkedin: generalForm.portfolioOrLinkedin.trim(),
      coverNote: generalForm.coverNote.trim(),
    };

    try {
      const response = await fetch('/api/careers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.ok) {
        setGeneralFeedback({
          type: 'error',
          message:
            data.error ||
            'Unable to send your application right now. Please try again or email contact@joopman.co.',
        });
        return;
      }

      submitApplication(payload);
      setGeneralFeedback({
        type: 'success',
        message:
          data.message ||
          `Thank you, ${payload.fullName}. Your application (${data.referenceId}) has been sent to contact@joopman.co.`,
      });
      setGeneralForm({
        fullName: '',
        email: '',
        location: '',
        portfolioOrLinkedin: '',
        coverNote: '',
      });
    } catch {
      setGeneralFeedback({
        type: 'error',
        message:
          'Network error while submitting your application. Please try again or email contact@joopman.co.',
      });
    }
  };

  return (
    <>
      <SeoHead />

      {/* Hero */}
      <section className="bg-[#0B0B0C] text-white">
        <div className="mx-auto max-w-[1380px] px-6 py-16 lg:px-12 lg:py-24">
          <RevealBlock>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#FFC400]">CAREERS AT JOOPMAN</p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Build Projects That Endure. Build Your Career With Purpose.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              Join an international team of construction managers, architects, structural engineers, and
              digital modelers shaping critical hospitality, civic, and residential infrastructure.
            </p>
          </RevealBlock>
        </div>
        <div className="relative aspect-[16/9] sm:aspect-[21/9] max-h-[540px] w-full overflow-hidden bg-[#141416] select-none">
          <ImageReveal className="h-full w-full">
            <ParallaxFrame mode="hero" maxOffset={32} className="h-full w-full">
              {bannerImgError ? (
                <ArchitecturalVisual
                  visualKey="project_urban_park_pavilion"
                  alt="Two female construction engineers in hard hats, safety glasses and hi-vis vests on site"
                  aspectClassName="h-full w-full"
                  disableSlideshow
                />
              ) : (
                <img
                  src="https://images.pexels.com/photos/8486904/pexels-photo-8486904.jpeg?auto=compress&cs=tinysrgb&w=1920"
                  srcSet="https://images.pexels.com/photos/8486904/pexels-photo-8486904.jpeg?auto=compress&cs=tinysrgb&w=960 960w, https://images.pexels.com/photos/8486904/pexels-photo-8486904.jpeg?auto=compress&cs=tinysrgb&w=1920 1920w"
                  sizes="100vw"
                  alt="Two female construction engineers in hard hats, safety glasses and hi-vis vests on site"
                  decoding="async"
                  onError={() => setBannerImgError(true)}
                  className="h-full w-full object-cover object-[center_25%]"
                />
              )}
            </ParallaxFrame>
          </ImageReveal>
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-black/70 via-black/30 to-transparent sm:h-32"
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
            <div className="mx-auto max-w-[1380px] px-6 pb-4 sm:pb-6 lg:px-12">
              <p className="text-xs font-medium tracking-[0.08em] text-white/95 drop-shadow-xs sm:text-sm">
                Our people
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Join JOOPMAN */}
      <section className="relative isolate overflow-hidden border-b border-neutral-200 bg-white py-16 lg:py-24">
        <TopoBackgroundLayer surface="white" delaySeconds={8} />
        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-5">
              <span className="text-xs font-semibold tracking-[0.18em] text-neutral-500">OUR CULTURE</span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
                Technical Excellence, Zero Complacency, Human Respect
              </h2>
            </RevealBlock>
            <div className="space-y-6 text-base leading-relaxed text-neutral-700 lg:col-span-7">
              <RevealBlock delay={0.08}>
                <p>
                  From foundational earthworks to complex interior commissioning, JOOPMAN fosters an
                  environment where rigorous engineering discipline meets genuine creative freedom. We invest
                  heavily in continuing professional development, licensing support, and advanced software training.
                </p>
              </RevealBlock>
              <StaggerGrid className="grid grid-cols-1 gap-6 pt-4 sm:grid-cols-2">
                <StaggerItem>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FFC400]" />
                    <div>
                      <h4 className="text-sm font-semibold text-neutral-900">Cross-Regional Mobility</h4>
                      <p className="mt-1 text-xs text-neutral-600">
                        Connect with teams across our United States and Nigeria delivery divisions and our South Africa real estate brokerage and development sales operations.
                      </p>
                    </div>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FFC400]" />
                    <div>
                      <h4 className="text-sm font-semibold text-neutral-900">Cutting-Edge Tech Stack</h4>
                      <p className="mt-1 text-xs text-neutral-600">
                        Work daily with Revit, Navisworks, Leica laser scanners, and drone photogrammetry.
                      </p>
                    </div>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FFC400]" />
                    <div>
                      <h4 className="text-sm font-semibold text-neutral-900">Safety Above Schedule</h4>
                      <p className="mt-1 text-xs text-neutral-600">
                        Unwavering commitment to zero-incident job sites and thorough risk assessments.
                      </p>
                    </div>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FFC400]" />
                    <div>
                      <h4 className="text-sm font-semibold text-neutral-900">Merit-Based Growth</h4>
                      <p className="mt-1 text-xs text-neutral-600">
                        Transparent paths from field engineering and design to project executive leadership.
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              </StaggerGrid>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions List */}
      <section className="relative isolate overflow-hidden bg-neutral-50 py-16 lg:py-24">
        <TopoBackgroundLayer surface="beige" delaySeconds={35} />
        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold tracking-[0.18em] text-[#FFC400]">OPPORTUNITIES</span>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
                Open Career Positions
              </h2>
            </div>
            <p className="text-sm text-neutral-500">
              Showing {filteredPositions.length} of {publicPositions.length} open roles
            </p>
          </RevealBlock>

          {/* Filters */}
          <div className="mt-8 flex flex-wrap items-center gap-4 border-y border-neutral-200 py-4">
            <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
              <span>Country:</span>
              {(['All', 'United States', 'Nigeria', 'South Africa'] as const).map((country) => (
                <button
                  key={country}
                  type="button"
                  onClick={() => setSelectedCountry(country)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                    selectedCountry === country
                      ? 'bg-neutral-900 text-white'
                      : 'border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                  }`}
                >
                  {country}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
              <span>Department:</span>
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-800 focus:border-neutral-900 focus:outline-none"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Job Cards */}
          {filteredPositions.length === 0 ? (
            <div className="mt-8 border border-neutral-200 bg-white p-12 text-center">
              <p className="text-base text-neutral-600">
                No open positions found matching your criteria.
              </p>
              <p className="mt-2 text-xs text-neutral-400">
                Submit a general application below to be considered for upcoming roles.
              </p>
            </div>
          ) : (
            <StaggerGrid className="mt-8 space-y-4">
              {filteredPositions.map((position) => (
                <StaggerItem key={position.id}>
                  <div className="jm-card flex flex-col justify-between border border-neutral-200 bg-white p-6 transition-colors duration-200 hover:border-neutral-900 md:flex-row md:items-center">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-xs font-semibold tracking-wider text-[#FFC400] uppercase">
                          {position.department}
                        </span>
                        <span className="text-neutral-300">•</span>
                        <span className="flex items-center gap-1 text-xs text-neutral-600">
                          <MapPin className="h-3 w-3 text-neutral-400" />
                          {position.location} ({position.country})
                        </span>
                        <span className="text-neutral-300">•</span>
                        <span className="flex items-center gap-1 text-xs text-neutral-600">
                          <Briefcase className="h-3 w-3 text-neutral-400" />
                          {position.employmentType}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-semibold text-neutral-900">
                        {position.title}
                      </h3>
                      <p className="max-w-3xl text-sm leading-relaxed text-neutral-600">
                        {position.summary}
                      </p>
                    </div>

                    <div className="mt-6 shrink-0 md:mt-0 md:pl-6">
                      <Link
                        to={`/careers/${position.slug}`}
                        className="jm-btn inline-flex items-center gap-2 bg-neutral-900 px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#E05206]"
                      >
                        <span>View Role</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}
        </div>
      </section>

      {/* General Talent Enquiry Application */}
      <section className="relative isolate overflow-hidden bg-white py-16 lg:py-24">
        <TopoBackgroundLayer surface="white" delaySeconds={64} />
        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-5">
              <span className="text-xs font-semibold tracking-[0.18em] text-[#FFC400]">GENERAL ENQUIRY</span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
                Don't See Your Role Listed? Join Our Talent Community.
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-neutral-600">
                We are continually expanding our engineering, project controls, safety supervision, and BIM
                divisions in the United States and Nigeria, alongside real estate brokerage and development sales in South Africa. Submit your credentials for future opportunities.
              </p>

              <div className="mt-8 border-t border-neutral-200 pt-6">
                <div className="flex items-center gap-3 text-xs text-neutral-600">
                  <Building2 className="h-4 w-4 text-[#FFC400]" />
                  <span>JOOPMAN Talent Acquisition • applications are sent to our team by email</span>
                </div>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.1} className="jm-card border border-neutral-200 bg-neutral-50 p-8 lg:col-span-7">
              <form onSubmit={handleGeneralSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={generalForm.fullName}
                      onChange={(e) => setGeneralForm({ ...generalForm, fullName: e.target.value })}
                      placeholder="e.g. Samuel Adekunle or Sarah Jenkins"
                      className="mt-2 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:border-neutral-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={generalForm.email}
                      onChange={(e) => setGeneralForm({ ...generalForm, email: e.target.value })}
                      placeholder="name@organization.com"
                      className="mt-2 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:border-neutral-900 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                      Current Location & Preferred Base
                    </label>
                    <input
                      type="text"
                      value={generalForm.location}
                      onChange={(e) => setGeneralForm({ ...generalForm, location: e.target.value })}
                      placeholder="e.g. Miami, FL or Abuja, Nigeria"
                      className="mt-2 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:border-neutral-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                      Portfolio or LinkedIn URL
                    </label>
                    <input
                      type="url"
                      value={generalForm.portfolioOrLinkedin}
                      onChange={(e) => setGeneralForm({ ...generalForm, portfolioOrLinkedin: e.target.value })}
                      placeholder="https://linkedin.com/in/username"
                      className="mt-2 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:border-neutral-900 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                    Cover Note & Areas of Expertise *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={generalForm.coverNote}
                    onChange={(e) => setGeneralForm({ ...generalForm, coverNote: e.target.value })}
                    placeholder="Briefly describe your background, disciplines (e.g., BIM coordination, MEP supervision, project management), and why you want to build with JOOPMAN."
                    className="mt-2 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:border-neutral-900 focus:outline-none"
                  />
                </div>

                {generalFeedback.type === 'error' && (
                  <div className="border border-red-200 bg-red-50 p-4 text-xs text-red-700">
                    {generalFeedback.message}
                  </div>
                )}

                {generalFeedback.type === 'success' && (
                  <div className="border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-800">
                    {generalFeedback.message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={generalFeedback.type === 'submitting'}
                  className="jm-btn inline-flex items-center gap-2 bg-[#E05206] px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#C24504] disabled:opacity-75 cursor-pointer"
                >
                  {generalFeedback.type === 'submitting' ? (
                    <JoopmanLoader size={24} label="Submitting application" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  <span>
                    {generalFeedback.type === 'submitting'
                      ? 'Submitting Application...'
                      : 'Submit General Application'}
                  </span>
                </button>
              </form>
            </RevealBlock>
          </div>
        </div>
      </section>
    </>
  );
}

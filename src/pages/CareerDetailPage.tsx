import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Briefcase, CheckCircle2, Send, Building2 } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { SeoHead } from '../components/SeoHead';
import { TopoBackgroundLayer } from '../components/TopoBackgroundLayer';
import { RevealBlock } from '../components/MotionPrimitives';
import { JoopmanLoader } from '../components/JoopmanLoader';

export function CareerDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { cms, submitApplication } = useCms();

  const position = useMemo(() => {
    return cms.careers.find((p) => p.slug === slug && !p.isDraft);
  }, [cms.careers, slug]);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    location: '',
    portfolioOrLinkedin: '',
    coverNote: '',
  });

  const [feedback, setFeedback] = useState<{
    type: 'idle' | 'submitting' | 'success' | 'error';
    message?: string;
  }>({ type: 'idle' });

  if (!position) {
    return (
      <>
      <SeoHead title="Position Not Found | JOOPMAN" noindex />
      <div className="mx-auto max-w-[1380px] px-6 py-24 text-center lg:px-12">
        <h1 className="font-display text-3xl font-semibold text-neutral-900">Position Not Found</h1>
        <p className="mt-4 text-sm text-neutral-600">
          The career opportunity you are seeking may have been filled or updated.
        </p>
        <Link
          to="/careers"
          className="jm-btn mt-6 inline-flex items-center gap-2 bg-[#E05206] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#C24504]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All Careers</span>
        </Link>
      </div>
      </>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.coverNote.trim()) {
      setFeedback({
        type: 'error',
        message: 'Please provide your Full Name, Email, and Cover Note.',
      });
      return;
    }

    setFeedback({ type: 'submitting' });

    const payload = {
      positionSlug: position.slug,
      positionTitle: position.title,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      location: form.location.trim(),
      portfolioOrLinkedin: form.portfolioOrLinkedin.trim(),
      coverNote: form.coverNote.trim(),
    };

    try {
      const response = await fetch('/api/careers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.ok) {
        setFeedback({
          type: 'error',
          message:
            data.error ||
            'Unable to send your application right now. Please try again or email contact@joopman.co.',
        });
        return;
      }

      submitApplication(payload);
      setFeedback({
        type: 'success',
        message:
          data.message ||
          `Thank you, ${payload.fullName}. Your application (${data.referenceId}) has been sent to contact@joopman.co.`,
      });
      setForm({
        fullName: '',
        email: '',
        location: '',
        portfolioOrLinkedin: '',
        coverNote: '',
      });
    } catch {
      setFeedback({
        type: 'error',
        message:
          'Network error while submitting your application. Please try again or email contact@joopman.co.',
      });
    }
  };

  return (
    <>
      <SeoHead
        title={`${position.title} | Careers | JOOPMAN`}
        description={position.summary}
      />

      {/* Header */}
      <section className="border-b border-neutral-200 bg-[#0B0B0C] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock>
            <Link
              to="/careers"
              className="jm-link-underline inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-neutral-400 uppercase transition-colors hover:text-[#FFC400]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Open Positions</span>
            </Link>

            <div className="mt-8">
              <span className="text-xs font-semibold tracking-[0.18em] text-[#FFC400] uppercase">
                {position.department}
              </span>
              <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                {position.title}
              </h1>

              <div className="mt-6 flex flex-wrap items-center gap-6 text-xs text-neutral-300">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#FFC400]" />
                  {position.location} ({position.country})
                </span>
                <span className="flex items-center gap-1.5">
                  <Briefcase className="h-4 w-4 text-[#FFC400]" />
                  {position.employmentType}
                </span>
                <span className="flex items-center gap-1.5">
                  <Building2 className="h-4 w-4 text-[#FFC400]" />
                  JOOPMAN Corporate Infrastructure
                </span>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Content & Form */}
      <section className="relative isolate overflow-clip bg-white py-16 lg:py-24">
        <TopoBackgroundLayer surface="white" delaySeconds={22} />
        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Position Details */}
            <div className="lg:col-span-7">
              <RevealBlock className="space-y-10">
              <div>
                <h2 className="font-display text-xl font-semibold text-neutral-900">Role Overview</h2>
                <p className="mt-4 text-base leading-relaxed text-neutral-700">{position.summary}</p>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-neutral-900">
                  Key Responsibilities
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-700">
                  {position.responsibilities.map((resp, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC400]" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-neutral-900">
                  Qualifications & Experience
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-700">
                  {position.qualifications.map((qual, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-neutral-900" />
                      <span>{qual}</span>
                    </li>
                  ))}
                </ul>
              </div>
              </RevealBlock>
            </div>

            {/* Application Form Column */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 border border-neutral-200 bg-neutral-50 p-6 sm:p-8 jm-card">
                <RevealBlock delay={0.08}>
                <h3 className="font-display text-xl font-semibold text-neutral-900">
                  Apply for this Role
                </h3>
                <p className="mt-2 text-xs text-neutral-500">
                  Direct submission to the JOOPMAN recruitment panel. Applications are securely archived
                  in local state.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Jane Doe"
                      className="mt-1.5 w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-neutral-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jane@example.com"
                      className="mt-1.5 w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-neutral-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                      Current Location
                    </label>
                    <input
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="e.g. Miami, FL or Abuja, Nigeria"
                      className="mt-1.5 w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-neutral-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                      Portfolio / LinkedIn Link
                    </label>
                    <input
                      type="url"
                      value={form.portfolioOrLinkedin}
                      onChange={(e) => setForm({ ...form, portfolioOrLinkedin: e.target.value })}
                      placeholder="https://linkedin.com/in/username"
                      className="mt-1.5 w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-neutral-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                      Cover Note *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={form.coverNote}
                      onChange={(e) => setForm({ ...form, coverNote: e.target.value })}
                      placeholder="Tell us about your relevant projects, technical credentials, and why this role matches your background."
                      className="mt-1.5 w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-neutral-900 focus:outline-none"
                    />
                  </div>

                  {feedback.type === 'error' && (
                    <div className="border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                      {feedback.message}
                    </div>
                  )}

                  {feedback.type === 'success' && (
                    <div className="border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
                      {feedback.message}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={feedback.type === 'submitting'}
                    className="jm-btn inline-flex w-full items-center justify-center gap-2 bg-[#E05206] py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#C24504] disabled:opacity-75 cursor-pointer"
                  >
                    {feedback.type === 'submitting' ? (
                      <JoopmanLoader size={24} label="Submitting application" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    <span>
                      {feedback.type === 'submitting' ? 'Submitting...' : 'Submit Application'}
                    </span>
                  </button>
                </form>
                </RevealBlock>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { useState } from 'react';
import { SHOW_CEINSPECTOR, X_PROFILE_URL } from '../lib/siteConfig';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Send, Check, ShieldCheck, Globe } from 'lucide-react';
import { useCms, isVerifiedCmsValue, isSeparateRegionalEmail } from '../context/CmsContext';
import { SeoHead } from '../components/SeoHead';
import { TopoBackgroundLayer } from '../components/TopoBackgroundLayer';
import { RevealBlock } from '../components/MotionPrimitives';

const SUBJECT_GROUPS = [
  {
    label: 'Services',
    options: [
      'Construction',
      'Architecture & Design',
      'Project & Construction Management',
      'Engineering Support',
      'Building Products',
      'Sustainability & Green Building',
      'BIM & Virtual Design and Construction',
      'Drone Surveying & Mapping',
      'Construction Engineering & Inspection (CEI)',
    ],
  },
  {
    label: 'South Africa',
    options: ['Real Estate Brokerage', 'Development Sales'],
  },
  {
    label: 'Technology',
    options: ['AI & Robotics', 'JOOPR (ERP / CRM)', ...(SHOW_CEINSPECTOR ? ['CEinspector'] : [])],
  },
  {
    label: 'General',
    options: [
      'Partnerships & Suppliers',
      'Vision & Partnerships',
      'Careers',
      'Media & Press',
      'Other',
    ],
  },
] as const;

function createUnlockedAudioContext(): AudioContext | null {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
    return ctx;
  } catch {
    return null;
  }
}

function playSuccessChime(ctx: AudioContext | null) {
  if (!ctx) return;
  try {
    const playNotes = () => {
      try {
        const now = ctx.currentTime;
        const notes = [
          { freq: 880, start: now, duration: 0.18 },
          { freq: 1318, start: now + 0.14, duration: 0.18 },
        ];

        notes.forEach(({ freq, start, duration }) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, start);

          gain.gain.setValueAtTime(0.0001, start);
          gain.gain.linearRampToValueAtTime(0.15, start + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(start);
          osc.stop(start + duration + 0.02);
        });

        window.setTimeout(() => {
          try {
            if (ctx.state !== 'closed') {
              void ctx.close().catch(() => {});
            }
          } catch {
            // Ignore cleanup errors
          }
        }, 650);
      } catch {
        // Ignore audio scheduling errors
      }
    };

    if (ctx.state === 'suspended') {
      ctx
        .resume()
        .then(playNotes)
        .catch(() => {});
    } else {
      playNotes();
    }
  } catch {
    // Ignore audio errors
  }
}

export function ContactPage() {
  const { cms, submitContact } = useCms();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    organization: '',
    region: '',
    enquiryType: '',
    subject: '',
    otherSubject: '',
    message: '',
    consentGiven: false,
  });

  const [feedback, setFeedback] = useState<{
    type: 'idle' | 'submitting' | 'success' | 'error';
    message?: string;
    referenceId?: string;
  }>({ type: 'idle' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const submittedSubject =
      form.subject === 'Other' ? form.otherSubject.trim() : form.subject.trim();

    if (!form.fullName.trim() || !form.email.trim() || !form.subject || !form.message.trim()) {
      setFeedback({
        type: 'error',
        message: 'Please complete all required fields (Full Name, Email, Subject, and Message).',
      });
      return;
    }

    if (form.subject === 'Other' && !submittedSubject) {
      setFeedback({
        type: 'error',
        message: 'Please specify your subject or project scope.',
      });
      return;
    }

    if (!form.region) {
      setFeedback({
        type: 'error',
        message: 'Please select a Project Jurisdiction / Region.',
      });
      return;
    }

    if (!form.consentGiven) {
      setFeedback({
        type: 'error',
        message: 'Please confirm your consent to our Privacy Policy before submitting your enquiry.',
      });
      return;
    }

    const audioCtx = createUnlockedAudioContext();
    setFeedback({ type: 'submitting' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          organization: form.organization.trim(),
          region: form.region,
          ...(form.region === 'South Africa' && form.enquiryType
            ? { enquiryType: form.enquiryType }
            : {}),
          subject: submittedSubject,
          message: form.message.trim(),
          consentGiven: form.consentGiven,
          pageUrl: typeof window !== 'undefined' ? window.location.href : '',
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.ok) {
        try {
          if (audioCtx && audioCtx.state !== 'closed') {
            void audioCtx.close().catch(() => {});
          }
        } catch {
          // Ignore audio cleanup errors
        }
        setFeedback({
          type: 'error',
          message:
            data.error ||
            'Unable to send your enquiry right now. Please try again or email contact@joopman.co directly.',
        });
        return;
      }

      submitContact({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        organization: form.organization.trim(),
        region: form.region,
        ...(form.region === 'South Africa' && form.enquiryType
          ? { enquiryType: form.enquiryType }
          : {}),
        subject: submittedSubject,
        message: form.message.trim(),
      });

      playSuccessChime(audioCtx);

      setFeedback({
        type: 'success',
        referenceId: data.referenceId,
        message:
          data.message ||
          `Thank you, ${form.fullName.trim()}. Your enquiry has been sent to contact@joopman.co under reference ${data.referenceId}.`,
      });
      setForm({
        fullName: '',
        email: '',
        organization: '',
        region: '',
        enquiryType: '',
        subject: '',
        otherSubject: '',
        message: '',
        consentGiven: false,
      });
    } catch {
      try {
        if (audioCtx && audioCtx.state !== 'closed') {
          void audioCtx.close().catch(() => {});
        }
      } catch {
        // Ignore audio cleanup errors
      }
      setFeedback({
        type: 'error',
        message:
          'Network error while sending your enquiry. Please try again or email contact@joopman.co directly.',
      });
    }
  };

  return (
    <>
      <SeoHead />

      {/* Hero */}
      <section className="bg-[#0B0B0C] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#FFC400]">CONNECT WITH JOOPMAN</p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Let’s Discuss Your Next Construction or Architecture Milestone.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              Whether enquiring about technology platforms and digital delivery in the United States,
              custom homes, design-and-build construction and concrete blocks in Nigeria, or real estate
              brokerage and development sales in South Africa, our team is ready to assist.
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* Main Grid: Info + Form */}
      <section className="relative isolate overflow-hidden bg-white py-16 lg:py-24">
        <TopoBackgroundLayer surface="white" delaySeconds={31} />
        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Regional Operations & Details */}
            <div className="lg:col-span-5">
              <RevealBlock className="space-y-12">
              <div>
                <span className="text-xs font-semibold tracking-[0.18em] text-neutral-500">OPERATIONAL BASES</span>
                <h2 className="mt-2 font-display text-2xl font-semibold text-neutral-900 sm:text-3xl">
                  International Coordination
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                  One group, the same capabilities in every market. In each country we lead with what
                  that market needs today.
                </p>
              </div>

              {/* Shared Corporate Enquiries Line */}
              <div className="border-t border-neutral-200 pt-6">
                <div className="flex items-center gap-2.5 text-sm text-neutral-900">
                  <Mail className="h-4 w-4 shrink-0 text-[#FFC400]" aria-hidden="true" />
                  <span>
                    All enquiries:{' '}
                    <a
                      href={`mailto:${cms.contact.primaryEmail || 'contact@joopman.co'}`}
                      className="jm-link-underline font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-[#E05206]"
                    >
                      {cms.contact.primaryEmail || 'contact@joopman.co'}
                    </a>
                  </span>
                </div>
                <p className="mt-1.5 pl-[26px] text-xs leading-relaxed text-neutral-500">
                  Select your region in the form and we will route your enquiry to the right team.
                </p>
                {/* Hidden until WHATSAPP_NUMBER is set in src/lib/siteConfig.ts */}
                <WhatsAppButton className="mt-4" />
              </div>

              {/* United States Operations */}
              <div className="border-t border-neutral-200 pt-6">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-[#FFC400]" />
                  <h3 className="font-display text-lg font-semibold text-neutral-900">
                    {cms.contact.unitedStates.regionName}
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                  {cms.contact.unitedStates.summary}
                </p>
                {(isVerifiedCmsValue(cms.contact.unitedStates.addressPlaceholder) ||
                  isVerifiedCmsValue(cms.contact.unitedStates.phonePlaceholder) ||
                  isSeparateRegionalEmail(cms.contact.unitedStates.inquiryEmail, cms.contact.primaryEmail)) && (
                  <div className="mt-4 space-y-2 text-sm text-neutral-700">
                    {isVerifiedCmsValue(cms.contact.unitedStates.addressPlaceholder) && (
                      <div className="flex items-start gap-3">
                        <MapPin className="mt-1 h-4 w-4 shrink-0 text-neutral-400" />
                        <span>{cms.contact.unitedStates.addressPlaceholder}</span>
                      </div>
                    )}
                    {isVerifiedCmsValue(cms.contact.unitedStates.phonePlaceholder) && (
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 shrink-0 text-neutral-400" />
                        <span>{cms.contact.unitedStates.phonePlaceholder}</span>
                      </div>
                    )}
                    {isSeparateRegionalEmail(cms.contact.unitedStates.inquiryEmail, cms.contact.primaryEmail) && (
                      <div className="flex items-center gap-3">
                        <Mail className="h-4 w-4 shrink-0 text-neutral-400" />
                        <a
                          href={`mailto:${cms.contact.unitedStates.inquiryEmail.trim()}`}
                          className="text-neutral-900 hover:text-[#E05206]"
                        >
                          {cms.contact.unitedStates.inquiryEmail.trim()}
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Nigeria Operations */}
              <div className="border-t border-neutral-200 pt-6">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-[#FFC400]" />
                  <h3 className="font-display text-lg font-semibold text-neutral-900">
                    {cms.contact.nigeria.regionName}
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                  {cms.contact.nigeria.summary}
                </p>
                {(isVerifiedCmsValue(cms.contact.nigeria.addressPlaceholder) ||
                  isVerifiedCmsValue(cms.contact.nigeria.phonePlaceholder) ||
                  isSeparateRegionalEmail(cms.contact.nigeria.inquiryEmail, cms.contact.primaryEmail)) && (
                  <div className="mt-4 space-y-2 text-sm text-neutral-700">
                    {isVerifiedCmsValue(cms.contact.nigeria.addressPlaceholder) && (
                      <div className="flex items-start gap-3">
                        <MapPin className="mt-1 h-4 w-4 shrink-0 text-neutral-400" />
                        <span>{cms.contact.nigeria.addressPlaceholder}</span>
                      </div>
                    )}
                    {isVerifiedCmsValue(cms.contact.nigeria.phonePlaceholder) && (
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 shrink-0 text-neutral-400" />
                        <span>{cms.contact.nigeria.phonePlaceholder}</span>
                      </div>
                    )}
                    {isSeparateRegionalEmail(cms.contact.nigeria.inquiryEmail, cms.contact.primaryEmail) && (
                      <div className="flex items-center gap-3">
                        <Mail className="h-4 w-4 shrink-0 text-neutral-400" />
                        <a
                          href={`mailto:${cms.contact.nigeria.inquiryEmail.trim()}`}
                          className="text-neutral-900 hover:text-[#E05206]"
                        >
                          {cms.contact.nigeria.inquiryEmail.trim()}
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* South Africa Operations */}
              <div className="border-t border-neutral-200 pt-6">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-[#FFC400]" />
                  <h3 className="font-display text-lg font-semibold text-neutral-900">
                    {cms.contact.southAfrica.regionName}
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                  {cms.contact.southAfrica.summary}
                </p>
                {(isVerifiedCmsValue(cms.contact.southAfrica.addressPlaceholder) ||
                  isVerifiedCmsValue(cms.contact.southAfrica.phonePlaceholder) ||
                  isSeparateRegionalEmail(cms.contact.southAfrica.inquiryEmail, cms.contact.primaryEmail)) && (
                  <div className="mt-4 space-y-2 text-sm text-neutral-700">
                    {isVerifiedCmsValue(cms.contact.southAfrica.addressPlaceholder) && (
                      <div className="flex items-start gap-3">
                        <MapPin className="mt-1 h-4 w-4 shrink-0 text-neutral-400" />
                        <span>{cms.contact.southAfrica.addressPlaceholder}</span>
                      </div>
                    )}
                    {isVerifiedCmsValue(cms.contact.southAfrica.phonePlaceholder) && (
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 shrink-0 text-neutral-400" />
                        <span>{cms.contact.southAfrica.phonePlaceholder}</span>
                      </div>
                    )}
                    {isSeparateRegionalEmail(cms.contact.southAfrica.inquiryEmail, cms.contact.primaryEmail) && (
                      <div className="flex items-center gap-3">
                        <Mail className="h-4 w-4 shrink-0 text-neutral-400" />
                        <a
                          href={`mailto:${cms.contact.southAfrica.inquiryEmail.trim()}`}
                          className="text-neutral-900 hover:text-[#E05206]"
                        >
                          {cms.contact.southAfrica.inquiryEmail.trim()}
                        </a>
                      </div>
                    )}
                  </div>
                )}
                {isVerifiedCmsValue(cms.contact.southAfrica.ppraFfcNumber) && (
                  <div className="mt-4 border-t border-neutral-100 pt-3 text-xs leading-relaxed text-neutral-600">
                    <p className="font-medium text-neutral-800">Registered with the PPRA</p>
                    <p>FFC No. {cms.contact.southAfrica.ppraFfcNumber?.trim()}</p>
                  </div>
                )}
              </div>

              {/* Official Social Media Channels */}
              <div className="border-t border-neutral-200 pt-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-neutral-500 uppercase">
                  OFFICIAL CHANNELS
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-6 text-xs font-semibold tracking-[0.14em] uppercase">
                  <a
                    href="https://www.linkedin.com/company/joopman-africa/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="JOOPMAN on LinkedIn"
                    className="jm-link-underline text-neutral-800 transition-colors hover:text-[#E05206]"
                  >
                    LINKEDIN
                  </a>
                  <a
                    href={X_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="jm-link-underline text-neutral-800 transition-colors hover:text-[#E05206]"
                  >
                    X
                  </a>
                  <a
                    href="https://www.instagram.com/joopman.co/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="jm-link-underline text-neutral-800 transition-colors hover:text-[#E05206]"
                  >
                    INSTAGRAM
                  </a>
                </div>
              </div>

              {/* Verification & Quality Guarantee Note */}
              <div className="jm-card border border-neutral-200 bg-neutral-50 p-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#FFC400]" />
                  <div>
                    <h4 className="text-xs font-semibold tracking-wider text-neutral-900 uppercase">
                      Client Confidentiality & Procurement
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                      All RFP documents, project drawings, and procurement enquiries are treated with strict
                      commercial confidentiality under standard bilateral non-disclosure agreements.
                    </p>
                  </div>
                </div>
              </div>
              </RevealBlock>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <RevealBlock delay={0.08} className="jm-card relative border border-neutral-200 bg-neutral-50 p-8 lg:p-12">

              <span className="text-xs font-semibold tracking-[0.18em] text-[#FFC400]">TRANSMISSION</span>
              <h2 className="mt-2 font-display text-2xl font-semibold text-neutral-900 sm:text-3xl">
                Submit an Official Enquiry
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                Please complete the form below. Your message will be routed directly to the appropriate regional
                operations director.
              </p>

              <form onSubmit={handleSubmit} className="mt-8">
                <fieldset disabled={feedback.type === 'submitting'} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Your full name"
                      className="mt-2 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:border-neutral-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                      Official Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="mt-2 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:border-neutral-900 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                      Organization / Firm
                    </label>
                    <input
                      type="text"
                      value={form.organization}
                      onChange={(e) => setForm({ ...form, organization: e.target.value })}
                      placeholder="Development Group or Architectural Practice"
                      className="mt-2 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:border-neutral-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                      Project Jurisdiction / Region *
                    </label>
                    <select
                      required
                      value={form.region}
                      onChange={(e) => {
                        const nextRegion = e.target.value;
                        setForm({
                          ...form,
                          region: nextRegion,
                          enquiryType: nextRegion === 'South Africa' ? form.enquiryType : '',
                        });
                      }}
                      className="mt-2 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-neutral-900 focus:outline-none"
                    >
                      <option value="">Select region</option>
                      <option value="United States">United States</option>
                      <option value="Nigeria">Nigeria</option>
                      <option value="South Africa">South Africa</option>
                      <option value="International">International / Other</option>
                    </select>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-neutral-500">
                      {form.region === 'United States'
                        ? cms.contact.unitedStates.summary
                        : form.region === 'Nigeria'
                        ? cms.contact.nigeria.summary
                        : form.region === 'South Africa'
                        ? cms.contact.southAfrica.summary
                        : 'US: technology & digital delivery · Nigeria: construction & block factory · South Africa: real estate.'}
                    </p>
                  </div>
                </div>

                {form.region === 'South Africa' && (
                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                      Enquiry type
                    </label>
                    <select
                      value={form.enquiryType}
                      onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}
                      className="mt-2 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-neutral-900 focus:outline-none"
                    >
                      <option value="">Select enquiry type (optional)</option>
                      <option value="Buying property">Buying property</option>
                      <option value="Selling property">Selling property</option>
                      <option value="Development sales / off-plan">Development sales / off-plan</option>
                      <option value="Investment enquiry">Investment enquiry</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase"
                  >
                    Subject / Project Scope *
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    required
                    value={form.subject}
                    onChange={(e) => {
                      const nextSubject = e.target.value;
                      setForm({
                        ...form,
                        subject: nextSubject,
                        otherSubject: nextSubject === 'Other' ? form.otherSubject : '',
                      });
                    }}
                    className="mt-2 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-neutral-900 focus:outline-none"
                  >
                    <option value="">Select a subject or project scope</option>
                    {SUBJECT_GROUPS.map((group) => (
                      <optgroup key={group.label} label={group.label}>
                        {group.options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>

                  {form.subject === 'Other' && (
                    <div className="mt-4">
                      <label
                        htmlFor="contact-subject-other"
                        className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase"
                      >
                        Please specify <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-subject-other"
                        name="otherSubject"
                        type="text"
                        required
                        maxLength={120}
                        value={form.otherSubject}
                        onChange={(e) => setForm({ ...form, otherSubject: e.target.value })}
                        placeholder="Describe your subject or project scope"
                        className="mt-2 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:border-neutral-900 focus:outline-none"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                    Message & Timeline *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Provide details regarding project location, estimated square footage, design status, and desired commencement date."
                    className="mt-2 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:border-neutral-900 focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs leading-relaxed text-neutral-600 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={form.consentGiven}
                    onChange={(e) => setForm({ ...form, consentGiven: e.target.checked })}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#E05206] cursor-pointer"
                  />
                  <span>
                    I consent to JOOPMAN processing my enquiry details to respond to my message in accordance with the{' '}
                    <Link
                      to="/privacy-policy"
                      className="jm-link-underline underline transition-colors hover:text-[#E05206]"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                {feedback.type === 'error' && (
                  <div className="border border-red-200 bg-red-50 p-4 text-xs text-red-700">
                    {feedback.message}
                  </div>
                )}

                {feedback.type === 'success' && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-800"
                  >
                    <div className="flex items-center gap-3 font-semibold">
                      <span className="joopman-success-scale-in flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#16a34a] text-white">
                        <Check className="h-3.5 w-3.5 stroke-[2.75]" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-semibold">
                        Email sent. Thank you, we&apos;ll be in touch shortly.
                      </span>
                    </div>
                    {feedback.message && (
                      <p className="mt-2 pl-9 text-xs leading-relaxed opacity-90">
                        {feedback.message}
                      </p>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={feedback.type === 'submitting'}
                  className="jm-btn inline-flex items-center gap-2 bg-[#E05206] px-8 py-4 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#C24504] disabled:opacity-50 cursor-pointer"
                >
                  {feedback.type === 'submitting' ? (
                    <>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        aria-hidden="true"
                        className="jm-btn-spinner shrink-0 motion-reduce:hidden"
                      >
                        <circle
                          cx="7"
                          cy="7"
                          r="5.5"
                          stroke="currentColor"
                          strokeOpacity="0.25"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M12.5 7a5.5 5.5 0 0 0-5.5-5.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span>Sending…</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Enquiry</span>
                    </>
                  )}
                </button>
                </fieldset>
              </form>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

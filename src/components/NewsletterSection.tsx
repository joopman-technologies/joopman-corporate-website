import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { TopoBackgroundLayer } from './TopoBackgroundLayer';
import { RevealBlock } from './MotionPrimitives';
import { JoopmanLoader } from './JoopmanLoader';

interface NewsletterSectionProps {
  compact?: boolean;
}

export function NewsletterSection({ compact = false }: NewsletterSectionProps) {
  const { subscribeNewsletter } = useCms();

  const accentText = 'text-[#E05206]';
  const accentBorder = 'focus:border-[#E05206]';
  const accentCheckbox = 'accent-[#E05206]';
  const buttonStyle = 'bg-[#E05206] text-white hover:bg-[#C24504]';
  const linkHover = 'hover:text-[#E05206]';

  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [consentGiven, setConsentGiven] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanedEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!cleanedEmail || !emailRegex.test(cleanedEmail)) {
      setStatus('error');
      setFeedbackMessage('Please enter a valid email address.');
      return;
    }
    if (!consentGiven) {
      setStatus('error');
      setFeedbackMessage('Please confirm your consent to receive JOOPMAN updates before subscribing.');
      return;
    }

    setStatus('submitting');
    setFeedbackMessage('');

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: cleanedEmail,
          firstName: firstName.trim(),
          consentGiven: true,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.ok) {
        setStatus('error');
        setFeedbackMessage(
          data.error ||
            'Unable to complete your subscription right now. Please try again or email contact@joopman.co.'
        );
        return;
      }

      subscribeNewsletter(cleanedEmail, firstName.trim(), true);
      setStatus('success');
      setFeedbackMessage(
        data.message ||
          `Thank you for subscribing. A welcome email has been sent to ${cleanedEmail} from contact@joopman.co.`
      );
      setEmail('');
      setFirstName('');
      setConsentGiven(false);
    } catch {
      setStatus('error');
      setFeedbackMessage(
        'Network error while registering your subscription. Please try again or email contact@joopman.co.'
      );
    }
  }

  if (compact) {
    return (
      <form onSubmit={handleSubmit} noValidate aria-label="Footer newsletter subscription" className="space-y-3">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div>
            <label htmlFor="footer-newsletter-fname" className="sr-only">
              First name (optional)
            </label>
            <input
              id="footer-newsletter-fname"
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First name (optional)"
              autoComplete="given-name"
              className={`w-full border border-neutral-700 bg-[#141416] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 ${accentBorder} focus:outline-none`}
            />
          </div>
          <div>
            <label htmlFor="footer-newsletter-email" className="sr-only">
              Email address (required)
            </label>
            <input
              id="footer-newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === 'error') setStatus('idle');
              }}
              placeholder="Email address *"
              autoComplete="email"
              className={`w-full border border-neutral-700 bg-[#141416] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 ${accentBorder} focus:outline-none`}
            />
          </div>
        </div>

        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-neutral-400 cursor-pointer">
          <input
            type="checkbox"
            checked={consentGiven}
            onChange={(e) => {
              setConsentGiven(e.target.checked);
              if (status === 'error') setStatus('idle');
            }}
            className={`mt-0.5 h-4 w-4 shrink-0 ${accentCheckbox}`}
          />
          <span>
            I agree to receive project updates and news from JOOPMAN in accordance with the{' '}
            <Link to="/privacy-policy" className={`text-white underline ${linkHover}`}>
              Privacy Policy
            </Link>
            .
          </span>
        </label>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className={`jm-btn inline-flex min-h-[42px] items-center justify-center gap-2 ${buttonStyle} px-5 py-2.5 text-xs font-semibold tracking-[0.12em] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-75`}
        >
          {status === 'submitting' ? (
            <>
              <JoopmanLoader size={24} label="Subscribing" />
              <span>SUBSCRIBING...</span>
            </>
          ) : (
            <>
              <span>SUBSCRIBE</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </>
          )}
        </button>

        {status === 'success' && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-start gap-2 border border-emerald-800/70 bg-emerald-950/40 p-3 text-xs text-emerald-200"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
            <span>{feedbackMessage}</span>
          </div>
        )}

        {status === 'error' && (
          <div
            role="alert"
            className="flex items-start gap-2 border border-amber-700/70 bg-amber-950/40 p-3 text-xs text-amber-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
            <span>{feedbackMessage}</span>
          </div>
        )}
      </form>
    );
  }

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="relative isolate overflow-hidden border-t border-[#E5E5E2] bg-[#F6F6F4] py-20 lg:py-24"
    >
      <TopoBackgroundLayer surface="beige" delaySeconds={63} />
      <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <RevealBlock className="lg:col-span-5">
            <p className={`mb-3 text-xs font-semibold tracking-[0.16em] ${accentText}`}>
              JOOPMAN DISPATCH
            </p>
            <h2
              id="newsletter-heading"
              className="text-3xl font-semibold tracking-tight text-[#0B0B0C] sm:text-4xl"
            >
              STAY INFORMED
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#4A4A4E]">
              Receive the latest JOOPMAN project updates, company news, industry insights and
              announcements.
            </p>
          </RevealBlock>

          <RevealBlock delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="jm-card border border-[#E5E5E2] bg-white p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="main-newsletter-fname"
                    className="mb-2 block text-xs font-semibold tracking-[0.08em] text-[#1A1A1C]"
                  >
                    First Name <span className="font-normal text-[#5C5C60]">(Optional)</span>
                  </label>
                  <input
                    id="main-newsletter-fname"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Enter your first name"
                    autoComplete="given-name"
                    className="min-h-[46px] w-full border border-[#D4D4D0] bg-white px-4 py-2.5 text-sm text-[#0B0B0C] placeholder:text-[#78787E] focus:border-[#0B0B0C] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="main-newsletter-email"
                    className="mb-2 block text-xs font-semibold tracking-[0.08em] text-[#1A1A1C]"
                  >
                    Email Address <span className={accentText}>*</span>
                  </label>
                  <input
                    id="main-newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder="name@organization.com"
                    autoComplete="email"
                    className="min-h-[46px] w-full border border-[#D4D4D0] bg-white px-4 py-2.5 text-sm text-[#0B0B0C] placeholder:text-[#78787E] focus:border-[#0B0B0C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <label className="flex max-w-lg items-start gap-3 text-xs leading-relaxed text-[#4A4A4E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentGiven}
                    onChange={(e) => {
                      setConsentGiven(e.target.checked);
                      if (status === 'error') setStatus('idle');
                    }}
                    className={`mt-0.5 h-4 w-4 shrink-0 ${accentCheckbox}`}
                  />
                  <span>
                    I consent to receive corporate communications and project updates from JOOPMAN.
                    You may unsubscribe at any time. View our{' '}
                    <Link
                      to="/privacy-policy"
                      className={`font-medium text-[#0B0B0C] underline ${linkHover}`}
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className={`jm-btn inline-flex min-h-[46px] items-center justify-center gap-2.5 ${buttonStyle} px-7 py-3 text-xs font-semibold tracking-[0.14em] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-75`}
                >
                  {status === 'submitting' ? (
                    <>
                      <JoopmanLoader size={24} label="Subscribing" />
                      <span>SUBSCRIBING...</span>
                    </>
                  ) : (
                    <>
                      <span>SUBSCRIBE</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 flex items-start gap-2.5 border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-950"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <span>{feedbackMessage}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 border border-red-300 bg-red-50 p-4 text-sm text-red-950"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                  <span>{feedbackMessage}</span>
                </div>
              )}
            </form>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
